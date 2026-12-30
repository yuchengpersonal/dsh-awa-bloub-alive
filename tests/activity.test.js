import test from 'node:test';
import assert from 'node:assert/strict';
import {
  categorizeTool,
  createActivityStreamResponse,
  createActivityTracker,
  sanitizeErrorCode,
  sanitizeToolName,
} from '../index.js';

function createClock() {
  let time = 0;
  let id = 0;
  const timers = new Map();
  return {
    now: () => time,
    setTimeout(fn, ms) {
      const handle = ++id;
      timers.set(handle, { fn, at: time + Math.max(0, ms) });
      return handle;
    },
    clearTimeout(handle) {
      timers.delete(handle);
    },
    advance(ms) {
      const end = time + ms;
      for (;;) {
        let next = null;
        for (const [handle, timer] of timers) {
          if (timer.at <= end && (next === null || timer.at < next.timer.at)) {
            next = { handle, timer };
          }
        }
        if (next === null) break;
        timers.delete(next.handle);
        time = next.timer.at;
        next.timer.fn();
      }
      time = end;
    },
  };
}

function createTracker(options = {}) {
  const clock = createClock();
  const tracker = createActivityTracker({
    now: clock.now,
    setTimeout: clock.setTimeout,
    clearTimeout: clock.clearTimeout,
    ...options,
  });
  return { clock, tracker };
}

function agent(id = 'session-1') {
  return { session: { id } };
}

function toolCall(tracker, session, callId, name) {
  tracker.handleSessionEvent(session, {
    type: 'tool/call',
    data: { turn: 1, step: 1, callId, name, arguments: '{}' },
  });
}

function toolResult(tracker, session, callId, isError = false, code) {
  tracker.handleSessionEvent(session, {
    type: 'tool/result',
    data: {
      turn: 1,
      step: 1,
      message: { role: 'tool', toolCallId: callId, isError, content: [] },
      ...(isError ? { error: { name: 'ToolError', code } } : {}),
    },
  });
}

function turnEnd(tracker, session, kind, code) {
  tracker.handleSessionEvent(session, {
    type: 'turn/end',
    data: {
      turn: 1,
      reason: kind === 'error'
        ? { kind, error: { code: code || 'E_TURN' } }
        : { kind },
    },
  });
}

test('idle snapshot is content-free and versioned', () => {
  const { tracker } = createTracker();
  const snapshot = tracker.snapshot();
  assert.equal(snapshot.v, 1);
  assert.equal(snapshot.state, 'idle');
  assert.equal(snapshot.activeCount, 0);
  assert.equal(snapshot.level, null);
  assert.equal(snapshot.tool, null);
  assert.equal(snapshot.error, null);
  tracker.dispose();
});

test('a completed turn runs listen -> think -> write/speak -> tool -> success -> idle', () => {
  const { tracker, clock } = createTracker({ successHoldMs: 1000 });
  const a = agent();
  const phases = [];
  tracker.subscribe((snapshot) => phases.push(snapshot.state));

  tracker.handleAgentStatus(a, 'running');
  assert.equal(tracker.snapshot().state, 'listening');

  tracker.handleInboxClaimed(a);
  tracker.handleSessionEvent(a, { type: 'turn/start', data: { turn: 1 } });
  assert.equal(tracker.snapshot().state, 'listening');

  tracker.handleSessionEvent(a, { type: 'step/start', data: { turn: 1, step: 1 } });
  assert.equal(tracker.snapshot().state, 'thinking');
  assert.equal(tracker.snapshot().thought, 'reasoning');

  tracker.handleAssistantStream(a, {
    type: 'start',
    attemptId: 'a1',
    revision: 1,
    turn: 1,
    step: 1,
  });
  tracker.handleAssistantStream(a, {
    type: 'chunk',
    attemptId: 'a1',
    revision: 1,
    index: 0,
    time: 1,
    chunk: { type: 'text-delta', index: 0, text: 'Hello world' },
  });
  const writing = tracker.snapshot();
  assert.equal(writing.state, 'thinking');
  assert.equal(writing.thought, 'writing');
  assert.ok(writing.level > 0.15 && writing.level <= 0.96);
  const firstLevel = writing.level;

  clock.advance(90);
  assert.ok(tracker.snapshot().level < firstLevel, 'stream level decays while no chunks arrive');

  tracker.handleAssistantStream(a, {
    type: 'end',
    attemptId: 'a1',
    revision: 1,
    index: 1,
    outcome: { kind: 'committed', eventType: 'assistant/message', seq: 1 },
  });
  assert.equal(tracker.snapshot().thought, 'reasoning');
  assert.equal(tracker.snapshot().level, null);

  toolCall(tracker, a, 'call-1', 'bash');
  assert.equal(tracker.snapshot().state, 'tool');
  assert.deepEqual(tracker.snapshot().tool, { name: 'bash', category: 'shell' });

  toolResult(tracker, a, 'call-1');
  assert.equal(tracker.snapshot().state, 'thinking');

  turnEnd(tracker, a, 'completed');
  assert.equal(tracker.snapshot().state, 'thinking', 'the turn is not finished until the agent is idle');

  tracker.handleAgentStatus(a, 'idle');
  assert.equal(tracker.snapshot().state, 'success');
  clock.advance(1000);
  assert.equal(tracker.snapshot().state, 'idle');
  assert.ok(phases.includes('listening'));
  assert.ok(phases.includes('thinking'));
  assert.ok(phases.includes('tool'));
  assert.ok(phases.includes('success'));
  tracker.dispose();
});

test('waiting for the human outranks another active session and restores on resume', () => {
  const { tracker } = createTracker();
  const first = agent('first');
  const second = agent('second');

  tracker.handleAgentStatus(first, 'running');
  tracker.handleAgentStatus(second, 'running');
  toolCall(tracker, second, 'call-2', 'read');
  assert.equal(tracker.snapshot().state, 'tool');
  assert.equal(tracker.snapshot().activeCount, 2);

  tracker.handleAgentPaused(first, 'pause-1');
  assert.equal(tracker.snapshot().state, 'waiting');
  assert.equal(tracker.snapshot().activeCount, 2);

  tracker.handleAgentPaused(first, 'pause-2');
  tracker.handleAgentResumed(first, 'pause-1');
  assert.equal(tracker.snapshot().state, 'waiting', 'a second wait still blocks the session');

  tracker.handleAgentResumed(first, 'pause-2');
  assert.equal(tracker.snapshot().state, 'tool', 'the other active session is now the most important view');

  tracker.handleAgentStatus(first, 'idle');
  tracker.handleAgentStatus(second, 'idle');
  assert.equal(tracker.snapshot().state, 'idle');
  tracker.dispose();
});

test('tool failures surface as a short tool error, then return to thinking', () => {
  const { tracker, clock } = createTracker({ toolErrorHoldMs: 500 });
  const a = agent();
  tracker.handleAgentStatus(a, 'running');
  tracker.handleSessionEvent(a, { type: 'step/start', data: { turn: 1, step: 1 } });
  toolCall(tracker, a, 'call-1', 'edit');
  toolResult(tracker, a, 'call-1', true, 'EACCES');
  const snapshot = tracker.snapshot();
  assert.equal(snapshot.state, 'error');
  assert.deepEqual(snapshot.error, { scope: 'tool', code: 'EACCES' });
  assert.equal(snapshot.tool, null);

  clock.advance(499);
  assert.equal(tracker.snapshot().state, 'error');
  clock.advance(1);
  assert.equal(tracker.snapshot().state, 'thinking');
  assert.equal(tracker.snapshot().error, null);
  tracker.dispose();
});

test('a turn error is held after idle and then clears', () => {
  const { tracker, clock } = createTracker({ errorHoldMs: 800 });
  const a = agent();
  tracker.handleAgentStatus(a, 'running');
  tracker.handleSessionEvent(a, { type: 'step/start', data: { turn: 1, step: 1 } });
  tracker.handleAgentError(a, { code: 'E_NETWORK' });
  assert.deepEqual(tracker.snapshot().error, { scope: 'agent', code: 'E_NETWORK' });

  turnEnd(tracker, a, 'error', 'E_NETWORK');
  tracker.handleAgentStatus(a, 'idle');
  assert.equal(tracker.snapshot().state, 'error');
  assert.deepEqual(tracker.snapshot().error, { scope: 'turn', code: 'E_NETWORK' });

  clock.advance(800);
  assert.equal(tracker.snapshot().state, 'idle');
  tracker.dispose();
});

test('only safe tool names and error codes cross the stream', () => {
  assert.equal(sanitizeToolName(' mcp/evil tool name '), 'mcpeviltoolname');
  assert.equal(sanitizeToolName(''), 'tool');
  assert.equal(sanitizeErrorCode('<script>alert(1)</script>'), 'scriptalert1script');
  assert.equal(categorizeTool('web_search'), 'web');
  assert.equal(categorizeTool('grep'), 'search');
  assert.equal(categorizeTool('bash'), 'shell');
  assert.equal(categorizeTool('cua_run_code'), 'other');
  assert.equal(categorizeTool('apply_patch'), 'edit');
  assert.equal(categorizeTool('read_file'), 'read');
  assert.equal(categorizeTool('mystery'), 'other');

  const { tracker } = createTracker();
  const a = agent();
  tracker.handleAgentStatus(a, 'running');
  toolCall(tracker, a, 'call-1', 'tool with spaces/and:slashes');
  assert.equal(tracker.snapshot().tool.name, 'toolwithspacesand:slashes');
  tracker.dispose();
});

test('disposal clears pending hold timers and leaves the snapshot idle', () => {
  const { tracker, clock } = createTracker();
  const a = agent();
  let updates = 0;
  tracker.subscribe(() => { updates += 1; });
  tracker.handleAgentStatus(a, 'running');
  tracker.handleAgentStatus(a, 'idle');
  tracker.handleAgentStatus(a, 'running');
  tracker.handleAgentStatus(a, 'idle');
  const before = updates;
  tracker.dispose();
  clock.advance(10_000);
  assert.equal(updates, before);
  assert.equal(tracker.snapshot().state, 'idle');
});

test('the authenticated stream sends an opening snapshot and live state changes', async () => {
  const { tracker } = createTracker();
  const abort = new AbortController();
  const request = new Request('http://127.0.0.1/api/awa-bloub-alive/events', { signal: abort.signal });
  const response = createActivityStreamResponse(tracker, request);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/event-stream/);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const readEvent = async () => {
    let text = '';
    while (!text.includes('\n\n')) {
      const { value, done } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
    }
    const line = text.split('\n').find((part) => part.startsWith('data: '));
    return line ? JSON.parse(line.slice(6)) : null;
  };

  const opening = await readEvent();
  assert.equal(opening.state, 'idle');
  const a = agent();
  tracker.handleAgentStatus(a, 'running');
  const live = await readEvent();
  assert.equal(live.state, 'listening');
  assert.ok(live.seq > opening.seq);
  tracker.dispose();
  const closed = await reader.read();
  assert.equal(closed.done, true, 'disposing the tracker closes active streams');
  abort.abort();
  await reader.cancel();
});
