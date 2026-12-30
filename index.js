/**
 * Host half of Bloub Alive.
 *
 * The pet itself is a Web Client overlay. This half listens to real Host and
 * Session events, folds them into one presentation snapshot, and streams that
 * snapshot to the pet over an authenticated exact Fetch route. It never sends
 * prompts, assistant text, tool arguments, or tool results to the browser.
 */

export const EVENTS_PATH = '/api/awa-bloub-alive/events';
export const SNAPSHOT_VERSION = 1;

const HEARTBEAT_MS = 15_000;
// Speech activity is a normalized 0..1 stream-rate signal, sampled while text
// is being produced. It drives the official `speak` behavior's voice input.
const LEVEL_TICK_MS = 90;
const LEVEL_DECAY_MS = 240;
const LEVEL_ATTACK = 0.18;
const LEVEL_MAX = 0.96;

const ACTIVE_PHASES = new Set(['listening', 'thinking', 'tool']);
const VALID_PHASES = new Set(['idle', 'listening', 'thinking', 'tool', 'waiting', 'success', 'error']);

const DEFAULT_HOLDS = {
  success: 3600,
  error: 4200,
  toolError: 1800,
};

function defaultSetTimeout(fn, ms) {
  return globalThis.setTimeout(fn, ms);
}

function defaultClearTimeout(id) {
  globalThis.clearTimeout(id);
}

/** Keep only a safe, bounded tool identifier for display and diagnostics. */
export function sanitizeToolName(value) {
  const name = String(value ?? '').replace(/[^A-Za-z0-9_.:-]/g, '').slice(0, 48);
  return name || 'tool';
}

/** Keep only a safe, bounded error code. Error messages never leave the Host. */
export function sanitizeErrorCode(value) {
  const code = String(value ?? '').replace(/[^A-Za-z0-9_.:-]/g, '').slice(0, 48);
  return code || 'UNKNOWN';
}

function clampLevel(value) {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
}

/**
 * Map a real tool name to one of the small animation families the pet draws.
 * The mapping is intentionally broad: unknown tools remain visible as "other".
 */
export function categorizeTool(value) {
  const name = String(value ?? '').toLowerCase();
  if (/web|browse|url|fetch_http|http_get|http_fetch|web_search|search_web/.test(name)) return 'web';
  if (/image|video|audio|media|screenshot|ocr|photo/.test(name)) return 'media';
  if (/subagent|spawn_agent|agent_team|team_|delegate|send_message/.test(name)) return 'agent';
  if (/^(cua_|computer|desktop_|screen_|window_|mouse_|keyboard_)/.test(name)) return 'other';
  if (/bash|shell|exec|command|terminal|run_code|run_command/.test(name)) return 'shell';
  if (/glob|grep|search|find|query/.test(name)) return 'search';
  if (/read|view|open|cat|show|inspect|list|tree|stat|diff/.test(name)) return 'read';
  if (/edit|write|patch|replace|create|delete|remove|move|rename|format/.test(name)) return 'edit';
  return 'other';
}

function sessionIdOf(value) {
  const id = value?.session?.id ?? value?.id;
  return id === undefined || id === null ? 'unknown' : String(id);
}

function errorCodeOf(error) {
  if (error && typeof error === 'object') {
    if (typeof error.code === 'string') return sanitizeErrorCode(error.code);
    if (error.info && typeof error.info === 'object' && typeof error.info.code === 'string') {
      return sanitizeErrorCode(error.info.code);
    }
    if (error.failure && typeof error.failure === 'object' && typeof error.failure.code === 'string') {
      return sanitizeErrorCode(error.failure.code);
    }
  }
  return 'UNKNOWN';
}

function latestFirst(a, b) {
  return (b.updatedAt - a.updatedAt) || (b.stateSince - a.stateSince);
}

/**
 * Create the process-local activity store.
 *
 * State is derived only from current Host events. Nothing is persisted: a
 * restarted Host starts idle, and the first Client stream receives the latest
 * snapshot. The store never appends Session events or asks the model anything.
 */
export function createActivityTracker(options = {}) {
  const now = options.now ?? (() => Date.now());
  const schedule = options.setTimeout ?? defaultSetTimeout;
  const cancel = options.clearTimeout ?? defaultClearTimeout;
  const holds = {
    success: options.successHoldMs ?? DEFAULT_HOLDS.success,
    error: options.errorHoldMs ?? DEFAULT_HOLDS.error,
    toolError: options.toolErrorHoldMs ?? DEFAULT_HOLDS.toolError,
  };

  const sessions = new Map();
  const listeners = new Set();
  const disposeListeners = new Set();
  let seq = 0;
  let disposed = false;
  let publishedSignature = null;

  function getSession(key) {
    let session = sessions.get(key);
    if (!session) {
      const time = now();
      session = {
        id: key,
        running: false,
        paused: new Set(),
        calls: new Map(),
        currentCallId: null,
        streamActive: false,
        phase: 'idle',
        thought: null,
        errorKind: null,
        errorCode: null,
        stateSince: time,
        updatedAt: time,
        lastTurn: null,
        timer: null,
        holdToken: 0,
        levelTimer: null,
        streamLevel: 0,
        levelAt: time,
      };
      sessions.set(key, session);
    }
    return session;
  }

  function clearHold(session) {
    if (session.timer !== null) {
      cancel(session.timer);
      session.timer = null;
    }
    session.holdToken += 1;
  }

  function stopLevelTimer(session) {
    if (session.levelTimer !== null) {
      cancel(session.levelTimer);
      session.levelTimer = null;
    }
  }

  function decayLevel(session, time) {
    const elapsed = Math.max(0, time - session.levelAt);
    session.streamLevel *= Math.exp(-elapsed / LEVEL_DECAY_MS);
    session.levelAt = time;
    if (session.streamLevel < 0.02) session.streamLevel = 0;
    return session.streamLevel;
  }

  function ensureLevelTimer(session) {
    if (disposed || session.levelTimer !== null) return;
    if (session.phase !== 'thinking' || session.thought !== 'writing' || session.streamLevel <= 0) return;
    session.levelTimer = schedule(() => {
      session.levelTimer = null;
      if (disposed || session.phase !== 'thinking' || session.thought !== 'writing') return;
      decayLevel(session, now());
      publish();
      if (session.streamLevel > 0) ensureLevelTimer(session);
    }, LEVEL_TICK_MS);
  }

  function currentTool(session) {
    if (session.calls.size === 0) return null;
    const call = session.calls.get(session.currentCallId) ?? [...session.calls.values()].at(-1);
    return call ?? null;
  }

  function setPhase(session, phase, options = {}) {
    if (!VALID_PHASES.has(phase)) return;
    clearHold(session);
    const thought = options.thought !== undefined
      ? options.thought
      : phase === 'thinking'
        ? session.thought || 'reasoning'
        : null;
    const errorKind = options.errorKind ?? null;
    const errorCode = options.errorCode ?? null;
    const tool = phase === 'tool' ? currentTool(session) : null;
    const toolName = tool ? tool.name : null;
    const changed =
      session.phase !== phase ||
      session.thought !== thought ||
      session.errorKind !== errorKind ||
      session.errorCode !== errorCode ||
      (phase === 'tool' && session.visibleToolName !== toolName);
    session.phase = phase;
    session.thought = thought;
    session.errorKind = errorKind;
    session.errorCode = errorCode;
    session.visibleToolName = toolName;
    if (phase !== 'thinking' || thought !== 'writing') {
      stopLevelTimer(session);
      session.streamLevel = 0;
      session.levelAt = now();
    }
    if (changed) {
      const time = now();
      session.stateSince = time;
      session.updatedAt = time;
    }

    if (options.holdMs !== undefined && options.holdMs !== null) {
      const token = session.holdToken;
      const heldPhase = phase;
      session.timer = schedule(() => {
        if (disposed || session.holdToken !== token || session.phase !== heldPhase) return;
        session.timer = null;
        const time = now();
        if (heldPhase === 'success') {
          session.phase = 'idle';
          session.thought = null;
          session.errorKind = null;
          session.errorCode = null;
          session.visibleToolName = null;
        } else {
          if (session.paused.size > 0) {
            session.phase = 'waiting';
            session.thought = session.resumeThought || 'reasoning';
            session.errorKind = null;
            session.errorCode = null;
          } else if (session.calls.size > 0 && session.running) {
            session.phase = 'tool';
            session.thought = null;
            session.errorKind = null;
            session.errorCode = null;
            session.visibleToolName = currentTool(session)?.name ?? null;
          } else if (session.running) {
            session.phase = 'thinking';
            session.thought = 'reasoning';
            session.errorKind = null;
            session.errorCode = null;
            session.visibleToolName = null;
          } else {
            session.phase = 'idle';
            session.thought = null;
            session.errorKind = null;
            session.errorCode = null;
            session.visibleToolName = null;
          }
        }
        session.stateSince = time;
        session.updatedAt = time;
        publish();
      }, Math.max(0, options.holdMs));
    }
    publish();
  }

  function activeCount() {
    let count = 0;
    for (const session of sessions.values()) {
      if (
        session.running ||
        session.paused.size > 0 ||
        session.calls.size > 0 ||
        ACTIVE_PHASES.has(session.phase) ||
        session.phase === 'waiting'
      ) {
        count += 1;
      }
    }
    return count;
  }

  function chooseSession() {
    const all = [...sessions.values()];
    const waiting = all.filter((session) => session.phase === 'waiting').sort(latestFirst);
    if (waiting.length > 0) return waiting[0];

    const activeError = all.filter((session) => session.phase === 'error' && session.running).sort(latestFirst);
    if (activeError.length > 0) return activeError[0];

    const active = all
      .filter((session) => ACTIVE_PHASES.has(session.phase))
      .sort((a, b) => {
        const byTime = latestFirst(a, b);
        if (byTime !== 0) return byTime;
        const order = { tool: 3, thinking: 2, listening: 1 };
        return (order[b.phase] ?? 0) - (order[a.phase] ?? 0);
      });
    if (active.length > 0) return active[0];

    const idleError = all.filter((session) => session.phase === 'error').sort(latestFirst);
    if (idleError.length > 0) return idleError[0];

    const success = all.filter((session) => session.phase === 'success').sort(latestFirst);
    if (success.length > 0) return success[0];
    return null;
  }

  function computeView() {
    const chosen = chooseSession();
    const time = now();
    if (!chosen) {
      return {
        state: 'idle',
        thought: null,
        tool: null,
        error: null,
        activeCount: activeCount(),
        level: null,
        stateSince: time,
      };
    }
    const tool = chosen.phase === 'tool' ? currentTool(chosen) : null;
    return {
      state: chosen.phase,
      thought: chosen.phase === 'thinking' ? chosen.thought || 'reasoning' : null,
      tool: tool ? { name: tool.name, category: tool.category } : null,
      error: chosen.phase === 'error'
        ? { scope: chosen.errorKind || 'agent', code: sanitizeErrorCode(chosen.errorCode) }
        : null,
      activeCount: activeCount(),
      level: chosen.phase === 'thinking' && chosen.thought === 'writing'
        ? Math.round(clampLevel(chosen.streamLevel) * 20) / 20
        : null,
      stateSince: chosen.stateSince,
    };
  }

  function viewSignature(view) {
    return JSON.stringify([
      view.state,
      view.thought,
      view.tool?.name ?? null,
      view.tool?.category ?? null,
      view.error?.scope ?? null,
      view.error?.code ?? null,
      view.level,
      view.activeCount,
    ]);
  }

  function materialize(view, revision) {
    const time = now();
    return {
      v: SNAPSHOT_VERSION,
      seq: revision,
      at: time,
      state: view.state,
      thought: view.thought,
      tool: view.tool,
      error: view.error,
      activeCount: view.activeCount,
      level: view.level,
      stateSince: view.stateSince,
      stateAgeMs: Math.max(0, time - view.stateSince),
    };
  }

  function publish() {
    if (disposed) return;
    const view = computeView();
    const signature = viewSignature(view);
    if (signature === publishedSignature) return;
    publishedSignature = signature;
    seq += 1;
    for (const listener of [...listeners]) {
      try {
        listener(materialize(view, seq));
      } catch {
        listeners.delete(listener);
      }
    }
  }

  function snapshot() {
    return materialize(computeView(), seq);
  }

  function subscribe(listener) {
    if (disposed || typeof listener !== 'function') return () => {};
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function onDispose(listener) {
    if (typeof listener !== 'function') return () => {};
    if (disposed) {
      listener();
      return () => {};
    }
    disposeListeners.add(listener);
    return () => disposeListeners.delete(listener);
  }

  function removeSession(sessionId) {
    const session = sessions.get(sessionId);
    if (!session) return;
    clearHold(session);
    stopLevelTimer(session);
    sessions.delete(sessionId);
    publish();
  }

  function handleAgentStatus(agent, status) {
    if (disposed) return;
    const session = getSession(sessionIdOf(agent));
    if (status === 'running') {
      session.running = true;
      session.streamActive = false;
      session.lastTurn = null;
      session.calls.clear();
      session.currentCallId = null;
      session.errorKind = null;
      session.errorCode = null;
      session.thought = null;
      if (session.paused.size > 0) {
        setPhase(session, 'waiting', { thought: 'reasoning' });
      } else {
        setPhase(session, 'listening', { thought: null });
      }
      return;
    }

    session.running = false;
    session.streamActive = false;
    session.calls.clear();
    session.currentCallId = null;
    session.paused.clear();
    const turn = session.lastTurn;
    session.lastTurn = null;
    if (turn?.outcome === 'success') {
      setPhase(session, 'success', { thought: null, holdMs: holds.success });
    } else if (turn?.outcome === 'error') {
      setPhase(session, 'error', {
        thought: null,
        errorKind: 'turn',
        errorCode: turn.code,
        holdMs: holds.error,
      });
    } else if (session.phase === 'error') {
      setPhase(session, 'error', {
        thought: null,
        errorKind: session.errorKind || 'agent',
        errorCode: session.errorCode || 'UNKNOWN',
        holdMs: holds.error,
      });
    } else {
      setPhase(session, 'idle', { thought: null });
    }
  }

  function handleAgentPaused(agent, id) {
    if (disposed) return;
    const session = getSession(sessionIdOf(agent));
    session.running = true;
    session.resumeThought = session.phase === 'thinking' ? session.thought || 'reasoning' : 'reasoning';
    session.paused.add(String(id));
    setPhase(session, 'waiting', { thought: session.resumeThought });
  }

  function handleAgentResumed(agent, id) {
    if (disposed) return;
    const session = getSession(sessionIdOf(agent));
    session.paused.delete(String(id));
    if (session.paused.size > 0) return;
    if (!session.running) {
      setPhase(session, 'idle', { thought: null });
      return;
    }
    if (session.calls.size > 0) {
      setPhase(session, 'tool', { thought: null });
    } else {
      setPhase(session, 'thinking', { thought: session.resumeThought || session.thought || 'reasoning' });
    }
  }

  function handleInboxClaimed(agent) {
    if (disposed) return;
    const session = getSession(sessionIdOf(agent));
    session.running = true;
    session.streamActive = false;
    if (session.paused.size > 0) return;
    setPhase(session, 'listening', { thought: null });
  }

  function handleAssistantStream(agent, frame) {
    if (disposed || !frame) return;
    const session = getSession(sessionIdOf(agent));
    if (frame.type === 'start') {
      session.running = true;
      session.streamActive = true;
      if (session.paused.size === 0) {
        setPhase(session, 'thinking', { thought: session.thought || 'reasoning' });
      }
      return;
    }
    if (frame.type === 'end') {
      session.streamActive = false;
      if (session.paused.size === 0 && session.running && session.phase === 'thinking') {
        setPhase(session, 'thinking', { thought: 'reasoning' });
      }
      return;
    }
    if (frame.type !== 'chunk' || session.paused.size > 0 || !session.running) return;
    const chunkType = frame.chunk?.type;
    const wasWriting = session.phase === 'thinking' && session.thought === 'writing';
    const hadLevelTimer = session.levelTimer !== null;
    if (chunkType === 'text-delta') {
      const time = now();
      const decayed = decayLevel(session, time);
      const textLength = typeof frame.chunk.text === 'string' ? frame.chunk.text.length : 0;
      session.streamLevel = Math.min(
        LEVEL_MAX,
        decayed + LEVEL_ATTACK + Math.min(0.08, textLength * 0.001),
      );
      session.levelAt = time;
    }
    let thought = session.thought || 'reasoning';
    if (chunkType === 'text-delta') thought = 'writing';
    else if (chunkType === 'reasoning-delta') thought = 'reasoning';
    else if (chunkType === 'tool-call-delta') thought = 'planning';
    if (session.phase !== 'thinking' || session.thought !== thought) {
      setPhase(session, 'thinking', { thought });
    }
    if (chunkType === 'text-delta') {
      ensureLevelTimer(session);
      if (wasWriting && !hadLevelTimer) publish();
    }
  }

  function handleSessionEvent(sessionTarget, event) {
    if (disposed || !event || !event.data) return;
    const session = getSession(sessionIdOf(sessionTarget));
    const data = event.data;
    switch (event.type) {
      case 'turn/start': {
        if (!session.running) break;
        session.lastTurn = null;
        if (session.paused.size === 0) setPhase(session, 'listening', { thought: null });
        break;
      }
      case 'step/start': {
        session.running = true;
        session.streamActive = false;
        if (session.paused.size === 0) setPhase(session, 'thinking', { thought: 'reasoning' });
        break;
      }
      case 'tool/call': {
        const name = sanitizeToolName(data.name);
        const callId = String(data.callId ?? `call-${session.calls.size + 1}`);
        session.calls.set(callId, { name, category: categorizeTool(name) });
        session.currentCallId = callId;
        session.running = true;
        session.streamActive = false;
        if (session.paused.size === 0) setPhase(session, 'tool', { thought: null });
        break;
      }
      case 'tool/result': {
        const callId = String(data.message?.toolCallId ?? '');
        session.calls.delete(callId);
        if (session.currentCallId === callId) {
          session.currentCallId = [...session.calls.keys()].at(-1) ?? null;
        }
        if (session.paused.size > 0) break;
        if (data.message?.isError === true) {
          setPhase(session, 'error', {
            thought: null,
            errorKind: 'tool',
            errorCode: sanitizeErrorCode(data.error?.code || 'TOOL_ERROR'),
            holdMs: holds.toolError,
          });
        } else if (session.running) {
          if (session.calls.size > 0) {
            setPhase(session, 'tool', { thought: null });
          } else {
            setPhase(session, 'thinking', { thought: 'reasoning' });
          }
        }
        break;
      }
      case 'turn/end': {
        const kind = data.reason?.kind;
        if (kind === 'completed') {
          session.lastTurn = { outcome: 'success' };
          if (!session.running) {
            session.lastTurn = null;
            setPhase(session, 'success', { thought: null, holdMs: holds.success });
          }
        } else if (kind === 'error' || kind === 'max-tokens') {
          const code = sanitizeErrorCode(kind === 'error' ? data.reason?.error?.code : 'MAX_TOKENS');
          session.lastTurn = { outcome: 'error', code };
          if (session.running && session.paused.size === 0) {
            setPhase(session, 'error', {
              thought: null,
              errorKind: 'turn',
              errorCode: code,
              holdMs: holds.error,
            });
          } else if (!session.running) {
            session.lastTurn = null;
            setPhase(session, 'error', {
              thought: null,
              errorKind: 'turn',
              errorCode: code,
              holdMs: holds.error,
            });
          }
        } else {
          session.lastTurn = { outcome: 'idle' };
          if (!session.running) {
            session.lastTurn = null;
            setPhase(session, 'idle', { thought: null });
          }
        }
        break;
      }
      default:
        break;
    }
  }

  function handleAgentError(agent, error) {
    if (disposed) return;
    const session = getSession(sessionIdOf(agent));
    if (session.paused.size > 0) return;
    setPhase(session, 'error', {
      thought: null,
      errorKind: 'agent',
      errorCode: errorCodeOf(error),
      holdMs: holds.error,
    });
  }

  function handleAgentDisposed(agent) {
    if (disposed) return;
    removeSession(sessionIdOf(agent));
  }

  function handleSessionDisposed(sessionTarget) {
    if (disposed) return;
    removeSession(sessionIdOf(sessionTarget));
  }

  function seedAgents(agents) {
    if (disposed || !agents) return;
    let changed = false;
    for (const agent of agents) {
      if (agent?.status !== 'running') continue;
      const session = getSession(sessionIdOf(agent));
      if (!session.running) {
        session.running = true;
        session.phase = 'listening';
        session.thought = null;
        session.errorKind = null;
        session.errorCode = null;
        session.visibleToolName = null;
        const time = now();
        session.stateSince = time;
        session.updatedAt = time;
        changed = true;
      }
    }
    if (changed) publish();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const session of sessions.values()) {
      clearHold(session);
      stopLevelTimer(session);
    }
    for (const listener of [...disposeListeners]) {
      try {
        listener();
      } catch {
        // One closing stream must not prevent the others from cleaning up.
      }
    }
    disposeListeners.clear();
    sessions.clear();
    listeners.clear();
  }

  return {
    snapshot,
    subscribe,
    onDispose,
    seedAgents,
    handleAgentStatus,
    handleAgentPaused,
    handleAgentResumed,
    handleInboxClaimed,
    handleAssistantStream,
    handleSessionEvent,
    handleAgentError,
    handleAgentDisposed,
    handleSessionDisposed,
    dispose,
  };
}

function sseFrame(snapshot) {
  return `event: activity\ndata: ${JSON.stringify(snapshot)}\n\n`;
}

/**
 * Answer one owner-authenticated event-stream request. The returned Response
 * keeps its body open until the request aborts or the reader cancels.
 */
export function createActivityStreamResponse(tracker, request) {
  const encoder = new TextEncoder();
  let controller = null;
  let unsubscribe = null;
  let stopTrackerClose = null;
  let heartbeat = null;
  let closed = false;

  function cleanup() {
    if (closed) return;
    closed = true;
    if (heartbeat !== null) {
      globalThis.clearInterval(heartbeat);
      heartbeat = null;
    }
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
    if (stopTrackerClose) {
      stopTrackerClose();
      stopTrackerClose = null;
    }
    if (request?.signal) request.signal.removeEventListener('abort', onAbort);
    try {
      controller?.close();
    } catch {
      // The reader may already have cancelled or the transport may be gone.
    }
  }

  function onAbort() {
    cleanup();
  }

  function send(snapshot) {
    if (closed) return;
    try {
      controller.enqueue(encoder.encode(sseFrame(snapshot)));
    } catch {
      cleanup();
    }
  }

  const stream = new ReadableStream({
    start(next) {
      controller = next;
      send(tracker.snapshot());
      unsubscribe = tracker.subscribe(send);
      stopTrackerClose = typeof tracker.onDispose === 'function' ? tracker.onDispose(cleanup) : null;
      if (closed) return;
      heartbeat = globalThis.setInterval(() => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(': keepalive\n\n'));
        } catch {
          cleanup();
        }
      }, HEARTBEAT_MS);
      if (request?.signal) {
        if (request.signal.aborted) cleanup();
        else request.signal.addEventListener('abort', onAbort, { once: true });
      }
    },
    cancel() {
      cleanup();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-store, no-transform',
      connection: 'keep-alive',
      'x-accel-buffering': 'no',
    },
  });
}

function agentFromStatus(sessionTarget) {
  return sessionTarget;
}

/**
 * Host plugin entry. Event listeners and the stream route are effects of this
 * plugin's Context, so disabling or removing the bundle closes every stream.
 */
export function apply(ctx) {
  const tracker = createActivityTracker();
  ctx.effect(() => () => tracker.dispose(), 'awa-bloub-alive: activity tracker');

  ctx.on('agent/status', (payload) => tracker.handleAgentStatus(agentFromStatus(payload.agent), payload.status));
  ctx.on('agent/paused', (payload) => tracker.handleAgentPaused(agentFromStatus(payload.agent), payload.id));
  ctx.on('agent/resumed', (payload) => tracker.handleAgentResumed(agentFromStatus(payload.agent), payload.id));
  ctx.on('agent/error', (payload) => tracker.handleAgentError(agentFromStatus(payload.agent), payload.error));
  ctx.on('agent/inbox/claimed', (payload) => tracker.handleInboxClaimed(agentFromStatus(payload.agent)));
  ctx.on('agent/assistant-stream', (payload) => tracker.handleAssistantStream(payload.agent, payload.frame));
  ctx.on('agent/created', (payload) => tracker.seedAgents([payload.agent]));
  ctx.on('agent/disposed', (payload) => tracker.handleAgentDisposed(payload.agent));
  ctx.on('session/event', (session, event) => tracker.handleSessionEvent(session, event));
  ctx.on('session/disposed', (session) => tracker.handleSessionDisposed(session));

  ctx.inject(['agents'], (scope) => {
    tracker.seedAgents(scope.agents.list());
  });

  ctx.inject(['connection'], (scope) => {
    scope.effect(
      () => scope.connection.fetch.register({
        path: EVENTS_PATH,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: (request) => Promise.resolve(createActivityStreamResponse(tracker, request)),
      }),
      'awa-bloub-alive: authenticated activity event stream',
    );
  });
}
