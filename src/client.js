/**
 * dsh-awa-bloub-alive — Web Client source.
 *
 * The avatar is rendered by the official @meowsora/bloub-core WebGL 2 player.
 * The Host streams a small, content-free activity snapshot derived from real
 * DSH Agent and Session events; this file maps that snapshot to Bloub's
 * official states, expressions, and one-shot gestures.
 *
 * Build with `npm run build:client`. The generated client.js is the DSH Client
 * module and embeds the official core so the installed plugin needs no network
 * or runtime package resolution.
 */

import {
  Fragment,
  createElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { COLORS, SHAPES } from '@meowsora/bloub-core';
import { mountAvatar } from '@meowsora/bloub-core/player';
import fallbackDark from './assets/official-fallback-dark.png';
import fallbackLight from './assets/official-fallback-light.png';
import {
  ACTION_SPEECH,
  DRAG_SPEECH,
  dragSpeechGroup,
  rotateSpeech,
} from './interaction-speech.js';
import {
  nextAutoColorAppearance,
  nextManualColorAppearance,
  nextShapeAppearance,
  normalizeAppearance,
} from './appearance.js';
import { computeMenuPlacement } from './menu-placement.js';

const h = createElement;

const NS = 'awaBloubAlive';
const STORAGE_PREFIX = 'dsh-awa-bloub-alive:v1';
const LEGACY_PREFIX = 'dsh-awa-bloub-pet:v1';
const KEY_APPEARANCE = `${STORAGE_PREFIX}:appearance`;
const KEY_POSITION = `${STORAGE_PREFIX}:position`;
const KEY_WELCOME = `${STORAGE_PREFIX}:welcome-seen`;
const LEGACY_KEYS = {
  appearance: `${LEGACY_PREFIX}:appearance`,
  position: `${LEGACY_PREFIX}:position`,
  timer: `${LEGACY_PREFIX}:timer`,
  welcome: `${LEGACY_PREFIX}:welcome-seen`,
};
const EVENTS_ROUTE = 'api/awa-bloub-alive/events';

const SIZE = 192;
const EDGE = 6;
const MIN_TOP = 92;
const MENU_WIDTH = 276;
const MENU_HEIGHT_ESTIMATE = 540;
const BUBBLE_MAX_WIDTH = 236;
const BUBBLE_TOP_OFFSET = 28;
const WELCOME_MS = 6500;
const GESTURE_BUBBLE_MS = 3200;
const STATUS_BUBBLE_MS = 3000;

const SHAPE_KEYS = SHAPES.map((shape) => shape.id);
const COLOR_KEYS = COLORS.map((color) => color.id);
const MATERIAL_KEYS = ['flat', 'plush', 'sticker', 'matrix'];
const SHAPE_COLOR = new Map(SHAPES.map((shape) => [shape.id, shape.color]));
const SWATCHES = new Map(COLORS.map((color) => [color.id, { light: color.light, dark: color.dark }]));
const DEFAULT_APPEARANCE = {
  shape: 'cloud',
  material: 'sticker',
  color: 'purple',
  colorTouched: false,
};

const STATUS_STATES = new Set(['idle', 'listening', 'thinking', 'tool', 'waiting', 'success', 'error']);
const TOOL_CATEGORIES = new Set(['read', 'edit', 'search', 'shell', 'web', 'media', 'agent', 'other']);
const ERROR_SCOPES = new Set(['agent', 'tool', 'turn']);
const THOUGHTS = new Set(['reasoning', 'writing', 'planning']);

const CLICK_ACTIONS = ['hop', 'laugh', 'wink', 'nod', 'tilt', 'glance', 'peek', 'startle', 'stretch'];
const STATUS_GESTURES = {
  listening: 'nod',
  waiting: 'tilt',
  success: 'laugh',
  error: 'startle',
};
const TOOL_GESTURES = {
  read: 'glance',
  search: 'glance',
  web: 'glance',
  agent: 'nod',
};

// ---------------------------------------------------------------------------
// Copy (registered with the DSH Client locale service)
// ---------------------------------------------------------------------------

const ZH = {
  'aria.pet': 'Bloub 桌宠。拖动可以移动，点击会做动作，右键打开小衣橱；它的神态跟随 Agent 的真实工作状态变化。',
  'aria.status': 'Bloub 状态',
  'aria.close': '关闭 Bloub 小衣橱',
  'menu.title': 'Bloub 小衣橱',
  'section.shape': '造型',
  'section.material': '材质',
  'section.color': '配色',
  'hint.plush': '按住 Alt 在表面拖动可以梳毛。',
  'hint.autoColor': '自动配色会随造型使用它的默认颜色。',
  'shape.circle': '圆形',
  'shape.triangle': '三角形',
  'shape.diamond': '菱形',
  'shape.squircle': '圆角方',
  'shape.capsule': '胶囊',
  'shape.hexagon': '六边形',
  'shape.pebble': '鹅卵石',
  'shape.cloud': '云朵',
  'shape.droplet': '水滴',
  'shape.ghost': '幽灵',
  'shape.spark': '火花',
  'shape.pentagon': '五边形',
  'shape.octopus': '章鱼',
  'shape.flower': '花朵',
  'material.flat': '扁平',
  'material.plush': '毛绒',
  'material.sticker': '全息贴纸',
  'material.matrix': 'LED 点阵',
  'color.ink': '墨色',
  'color.auto': '自动配色',
  'color.brown': '棕色',
  'color.red': '红色',
  'color.orange': '橙色',
  'color.amber': '琥珀',
  'color.green': '绿色',
  'color.turquoise': '青绿',
  'color.blue': '蓝色',
  'color.purple': '紫色',
  'color.pink': '粉色',
  'color.gray': '灰色',
  'button.resetPosition': '重置位置',
  'status.idle': '待命中',
  'status.listening': '在听',
  'status.thinking': '思考中',
  'status.writing': '输出回答',
  'status.planning': '构思行动',
  'status.waiting': '等你确认',
  'status.success': '完成啦',
  'status.error': '遇到问题',
  'status.connecting': '连接中…',
  'status.offline': '暂时离线',
  'status.agents': '个任务',
  'status.tool.read': '查看文件',
  'status.tool.edit': '修改文件',
  'status.tool.search': '检索文件',
  'status.tool.shell': '运行命令',
  'status.tool.web': '查阅网页',
  'status.tool.media': '处理图像',
  'status.tool.agent': '协作中',
  'status.tool.other': '使用工具',
  'speech.welcome': '嗨，我是 Bloub！我会跟着 Agent 的真实工作状态呼吸、思考、忙碌和庆祝。点我互动，右键我可以换造型。',
  'speech.hop.1': '蹦一下，把好心情弹起来！',
  'speech.hop.2': '嘿咻！我又充满电啦。',
  'speech.hop.3': '跳一跳，陪你一起元气满满。',
  'speech.laugh.1': '哈哈，被你逗开心啦！',
  'speech.laugh.2': '嘿嘿，今天的快乐又多了一点。',
  'speech.laugh.3': '笑一笑，灵感说不定就来了。',
  'speech.wink.1': '收到你的信号啦，眨个眼回应你。',
  'speech.wink.2': '偷偷告诉你：我一直都在。',
  'speech.wink.3': '眨眼确认，今天也请多指教。',
  'speech.nod.1': '嗯嗯，我在听，你继续说。',
  'speech.nod.2': '点头表示同意，这个想法不错。',
  'speech.nod.3': '收到啦，我记在心里了。',
  'speech.tilt.1': '咦，这道题有点意思，让我歪头想想。',
  'speech.tilt.2': '歪一下脑袋，换个角度看看你。',
  'speech.tilt.3': '嗯？好像发现了什么好玩的。',
  'speech.glance.1': '我去那边看一眼，马上回来。',
  'speech.glance.2': '先瞄一眼旁边，确认没有漏掉什么。',
  'speech.glance.3': '视线扫过去——嗯，那里一切正常。',
  'speech.peek.1': '偷偷看一眼，你在忙什么呀？',
  'speech.peek.2': '探个小脑袋，我就看看不说话。',
  'speech.peek.3': '被我看到了吧，你在认真工作呢。',
  'speech.startle.1': '哇！吓我一跳，发生什么啦？',
  'speech.startle.2': '咦！这个转折有点突然。',
  'speech.startle.3': '哎呀，我的眼睛都瞪大了！',
  'speech.stretch.1': '伸个大懒腰，把肩膀放松一下。',
  'speech.stretch.2': '呼——舒展一下，感觉真好。',
  'speech.stretch.3': '来个长长的伸展，再陪你继续。',
  'speech.drag.short.1': '轻轻挪一点，位置刚刚好。',
  'speech.drag.short.2': '小步调整一下，这样更顺手。',
  'speech.drag.short.3': '就挪一点点，我找到舒服的位置啦。',
  'speech.drag.long.1': '大搬家完成！新位置已经记住啦。',
  'speech.drag.long.2': '一口气挪了这么远，这里视野真不错！',
  'speech.drag.long.3': '跨了一大步，这个新据点我喜欢。',
  'speech.drag.left.1': '往左挪一点，陪你换个角度看屏幕。',
  'speech.drag.left.2': '左边这个位置不错，我看得更清楚啦。',
  'speech.drag.left.3': '向左靠靠，离你的思路近一点。',
  'speech.drag.right.1': '往右一点，我在这儿安静陪你。',
  'speech.drag.right.2': '右边视野很好，就待这儿啦。',
  'speech.drag.right.3': '挪到右侧，继续给你加油。',
  'speech.drag.up.1': '往上挪一点，离你的文字近一些。',
  'speech.drag.up.2': '高处视野好，我在这里看着你。',
  'speech.drag.up.3': '升到新位置，继续陪你专注。',
  'speech.drag.down.1': '往下挪一点，给你留出更多空间。',
  'speech.drag.down.2': '下面这个位置很舒服，就这儿吧。',
  'speech.drag.down.3': '往下歇歇脚，我继续守在角落。',
  'speech.positionReset': '已经回到右下角啦。',
  'speech.agent.waiting': '我停在这儿，等你确认一下。',
  'speech.agent.done': '搞定啦！',
  'speech.agent.error': '咦，出了点问题。我看看怎么处理。',
};

const EN = {
  'aria.pet': 'Bloub pet. Drag to move, click for a gesture, or right-click to open the palette; watch its expression follow real Agent activity.',
  'aria.status': 'Bloub status',
  'aria.close': 'Close Bloub palette',
  'menu.title': 'Bloub palette',
  'section.shape': 'Shape',
  'section.material': 'Finish',
  'section.color': 'Color',
  'hint.plush': 'Hold Alt and drag across the coat to brush.',
  'hint.autoColor': 'Auto color follows the selected shape default.',
  'shape.circle': 'Circle',
  'shape.triangle': 'Triangle',
  'shape.diamond': 'Diamond',
  'shape.squircle': 'Squircle',
  'shape.capsule': 'Capsule',
  'shape.hexagon': 'Hexagon',
  'shape.pebble': 'Pebble',
  'shape.cloud': 'Cloud',
  'shape.droplet': 'Droplet',
  'shape.ghost': 'Ghost',
  'shape.spark': 'Spark',
  'shape.pentagon': 'Pentagon',
  'shape.octopus': 'Octopus',
  'shape.flower': 'Flower',
  'material.flat': 'Flat',
  'material.plush': 'Plush',
  'material.sticker': 'Holo sticker',
  'material.matrix': 'LED matrix',
  'color.ink': 'Ink',
  'color.auto': 'Auto color',
  'color.brown': 'Brown',
  'color.red': 'Red',
  'color.orange': 'Orange',
  'color.amber': 'Amber',
  'color.green': 'Green',
  'color.turquoise': 'Turquoise',
  'color.blue': 'Blue',
  'color.purple': 'Purple',
  'color.pink': 'Pink',
  'color.gray': 'Gray',
  'button.resetPosition': 'Reset position',
  'status.idle': 'Ready',
  'status.listening': 'Listening',
  'status.thinking': 'Thinking',
  'status.writing': 'Writing',
  'status.planning': 'Planning',
  'status.waiting': 'Needs you',
  'status.success': 'Done',
  'status.error': 'Hit a snag',
  'status.connecting': 'Connecting…',
  'status.offline': 'Reconnecting…',
  'status.agents': 'active',
  'status.tool.read': 'Reading files',
  'status.tool.edit': 'Editing files',
  'status.tool.search': 'Searching files',
  'status.tool.shell': 'Running a command',
  'status.tool.web': 'Browsing the web',
  'status.tool.media': 'Working with media',
  'status.tool.agent': 'Coordinating',
  'status.tool.other': 'Using a tool',
  'speech.welcome': "Hi, I'm Bloub! I breathe, think, busy myself, and celebrate along with real Agent activity. Click me to play, or right-click me to change my look.",
  'speech.hop.1': 'Boing! Bouncing my good mood back up.',
  'speech.hop.2': 'Heave-ho! Fully recharged again.',
  'speech.hop.3': 'A little hop to keep you company.',
  'speech.laugh.1': 'Haha, you made my day!',
  'speech.laugh.2': 'Hee hee, a little more joy today.',
  'speech.laugh.3': 'A good laugh might just bring the next idea.',
  'speech.wink.1': "Signal received—here's a wink back.",
  'speech.wink.2': "A tiny wink: I'm always here.",
  'speech.wink.3': "Wink confirmed. Let's have a good day.",
  'speech.nod.1': "Mm-hm, I'm listening—go on.",
  'speech.nod.2': 'Nodding along; that sounds like a good idea.',
  'speech.nod.3': "Got it, I'll keep that in mind.",
  'speech.tilt.1': "Ooh, that's interesting—let me tilt my head and think.",
  'speech.tilt.2': 'A little head tilt to see things from your angle.',
  'speech.tilt.3': 'Hm? I think I just noticed something fun.',
  'speech.glance.1': 'Let me glance over there—back in a moment.',
  'speech.glance.2': 'A quick peek to make sure nothing was missed.',
  'speech.glance.3': 'Scanning the side—yep, all clear over there.',
  'speech.peek.1': 'Just a little peek—what are you working on?',
  'speech.peek.2': "Popping my head out; I'll just watch quietly.",
  'speech.peek.3': 'Caught you! You are concentrating so nicely.',
  'speech.startle.1': 'Whoa! You startled me—what happened?',
  'speech.startle.2': 'Oh! That took a sudden turn.',
  'speech.startle.3': 'Eek, my eyes went wide!',
  'speech.stretch.1': 'Big stretch—time to loosen those shoulders.',
  'speech.stretch.2': 'Phew, a good stretch feels wonderful.',
  'speech.stretch.3': 'A long little stretch before we carry on.',
  'speech.drag.short.1': 'Just a tiny nudge—this spot feels just right.',
  'speech.drag.short.2': 'A small adjustment makes it handier.',
  'speech.drag.short.3': "A tiny move and I'm comfy again.",
  'speech.drag.long.1': "Big move complete! I've saved the new spot.",
  'speech.drag.long.2': 'That was quite a journey—the view is great here!',
  'speech.drag.long.3': 'One giant leap, and I love this new base.',
  'speech.drag.left.1': 'Nudging left to give us a fresh angle.',
  'speech.drag.left.2': 'This left-hand spot is nice—I can see better.',
  'speech.drag.left.3': 'Leaning left to stay close to your ideas.',
  'speech.drag.right.1': 'A little to the right, quietly keeping you company.',
  'speech.drag.right.2': "The right side has a lovely view—I'll stay here.",
  'speech.drag.right.3': 'Moving right to cheer you on from here.',
  'speech.drag.up.1': 'Moving up to be closer to your words.',
  'speech.drag.up.2': "A higher view—I'll watch over you from here.",
  'speech.drag.up.3': "Up to a new spot; let's stay focused together.",
  'speech.drag.down.1': 'Moving down to give you a little more room.',
  'speech.drag.down.2': "This lower spot is comfy—I'll settle here.",
  'speech.drag.down.3': "Down here I'll rest my feet and keep watch.",
  'speech.positionReset': 'Back in the bottom-right corner.',
  'speech.agent.waiting': "I'll wait right here until you confirm.",
  'speech.agent.done': 'All done!',
  'speech.agent.error': 'Hm, something went wrong. Let me look into it.',
};

// ---------------------------------------------------------------------------
// Browser-local persistence
// ---------------------------------------------------------------------------

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Restricted windows keep the pet alive without persistence.
  }
}

function readJson(key) {
  const raw = readStorage(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeJson(key, value) {
  return writeStorage(key, JSON.stringify(value));
}

function loadAppearance() {
  const saved = readJson(KEY_APPEARANCE) ?? readJson(LEGACY_KEYS.appearance);
  return normalizeAppearance(saved, {
    shapeKeys: SHAPE_KEYS,
    materialKeys: MATERIAL_KEYS,
    colorKeys: COLOR_KEYS,
    shapeColors: SHAPE_COLOR,
    defaults: DEFAULT_APPEARANCE,
  });
}

function loadPosition() {
  const saved = readJson(KEY_POSITION) ?? readJson(LEGACY_KEYS.position);
  if (!saved || typeof saved !== 'object') return null;
  if (Number.isFinite(saved.fx) && Number.isFinite(saved.fy)) {
    return {
      fx: clamp(saved.fx, 0, 1),
      fy: clamp(saved.fy, 0, 1),
    };
  }
  if (Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
    return positionToAnchor(clampPosition(saved.x, saved.y));
  }
  return null;
}

function clamp(value, low, high) {
  return value < low ? low : value > high ? high : value;
}

function viewportMaxX() {
  return Math.max(EDGE, window.innerWidth - SIZE - EDGE);
}

function viewportMaxY() {
  return Math.max(EDGE, window.innerHeight - SIZE - 10);
}

function viewportRange() {
  const maxX = viewportMaxX();
  const maxY = viewportMaxY();
  return {
    minX: EDGE,
    maxX,
    minY: Math.min(MIN_TOP, maxY),
    maxY,
  };
}

function defaultPosition() {
  const maxX = viewportMaxX();
  const maxY = viewportMaxY();
  return {
    x: Math.round(clamp(window.innerWidth - SIZE - 20, EDGE, maxX)),
    y: Math.round(clamp(window.innerHeight - SIZE - 20, Math.min(MIN_TOP, maxY), maxY)),
  };
}

function clampPosition(x, y) {
  const { minX, maxX, minY, maxY } = viewportRange();
  return {
    x: Math.round(clamp(x, minX, maxX)),
    y: Math.round(clamp(y, minY, maxY)),
  };
}

function positionToAnchor(position, previous) {
  const { minX, maxX, minY, maxY } = viewportRange();
  return {
    fx: maxX > minX
      ? clamp((position.x - minX) / (maxX - minX), 0, 1)
      : clamp(previous ? previous.fx : 0.5, 0, 1),
    fy: maxY > minY
      ? clamp((position.y - minY) / (maxY - minY), 0, 1)
      : clamp(previous ? previous.fy : 0.5, 0, 1),
  };
}

function positionFromAnchor(anchor) {
  const { minX, maxX, minY, maxY } = viewportRange();
  return clampPosition(
    minX + (maxX - minX) * anchor.fx,
    minY + (maxY - minY) * anchor.fy,
  );
}

function menuPlacement(petPosition, width, contentHeight) {
  return computeMenuPlacement({
    petX: petPosition.x,
    petY: petPosition.y,
    petSize: SIZE,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    width,
    contentHeight,
  });
}

// ---------------------------------------------------------------------------
// Real Agent activity stream
// ---------------------------------------------------------------------------

function normalizeSnapshot(raw) {
  if (!raw || typeof raw !== 'object' || !STATUS_STATES.has(raw.state)) return null;
  const thought = THOUGHTS.has(raw.thought) ? raw.thought : null;
  let tool = null;
  if (raw.tool && typeof raw.tool === 'object' && typeof raw.tool.name === 'string') {
    tool = {
      name: raw.tool.name.replace(/[^A-Za-z0-9_.:-]/g, '').slice(0, 48) || 'tool',
      category: TOOL_CATEGORIES.has(raw.tool.category) ? raw.tool.category : 'other',
    };
  }
  let error = null;
  if (raw.error && typeof raw.error === 'object') {
    error = {
      scope: ERROR_SCOPES.has(raw.error.scope) ? raw.error.scope : 'agent',
      code: typeof raw.error.code === 'string' ? raw.error.code.slice(0, 48) : 'UNKNOWN',
    };
  }
  const state = raw.state;
  const level = Number.isFinite(raw.level) ? clamp(raw.level, 0, 1) : null;
  return {
    v: 1,
    seq: Number.isFinite(raw.seq) ? raw.seq : 0,
    at: Number.isFinite(raw.at) ? raw.at : Date.now(),
    state,
    thought: state === 'thinking' ? thought : null,
    tool: state === 'tool' ? tool : null,
    error: state === 'error' ? error : null,
    activeCount: Number.isFinite(raw.activeCount) ? Math.max(0, Math.floor(raw.activeCount)) : 1,
    stateSince: Number.isFinite(raw.stateSince) ? raw.stateSince : Date.now(),
    stateAgeMs: Number.isFinite(raw.stateAgeMs) ? Math.max(0, raw.stateAgeMs) : 0,
    level: state === 'thinking' && thought === 'writing' && level !== null ? level : null,
  };
}

function useAgentActivity() {
  const [snapshot, setSnapshot] = useState(null);
  const [connection, setConnection] = useState('connecting');

  useEffect(() => {
    let disposed = false;
    let retry = null;
    let controller = null;
    let attempt = 0;

    function scheduleRetry() {
      if (disposed) return;
      const delay = Math.min(10_000, 1000 * 2 ** Math.min(attempt, 4));
      attempt += 1;
      retry = setTimeout(connect, delay);
    }

    async function connect() {
      if (disposed) return;
      retry = null;
      controller = new AbortController();
      try {
        const response = await fetch(EVENTS_ROUTE, {
          method: 'GET',
          headers: { Accept: 'text/event-stream' },
          credentials: 'same-origin',
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok || !response.body) throw new Error('activity-stream-unavailable');
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let firstFrame = true;
        while (!disposed) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer = (buffer + decoder.decode(value, { stream: true })).replace(/\r\n/g, '\n');
          let boundary;
          while ((boundary = buffer.indexOf('\n\n')) !== -1) {
            const block = buffer.slice(0, boundary);
            buffer = buffer.slice(boundary + 2);
            let data = '';
            for (const line of block.split('\n')) {
              if (line.startsWith('data:')) data += line.slice(5).trimStart();
            }
            if (!data) continue;
            let parsed;
            try {
              parsed = JSON.parse(data);
            } catch {
              continue;
            }
            const next = normalizeSnapshot(parsed);
            if (!next) continue;
            if (firstFrame) {
              firstFrame = false;
              attempt = 0;
            }
            setSnapshot(next);
            setConnection('live');
          }
          if (buffer.length > 131_072) buffer = '';
        }
        if (!disposed) throw new Error('activity-stream-ended');
      } catch (error) {
        if (disposed || (error && error.name === 'AbortError')) return;
        setSnapshot(null);
        setConnection('offline');
      } finally {
        controller = null;
      }
      scheduleRetry();
    }

    connect();
    return () => {
      disposed = true;
      if (controller) controller.abort();
      if (retry) clearTimeout(retry);
    };
  }, []);

  return { snapshot, connection };
}

// ---------------------------------------------------------------------------
// Mapping real Agent activity to official Bloub vocabulary
// ---------------------------------------------------------------------------

function avatarPresentation(snapshot, connection) {
  if (connection !== 'live' || !snapshot) {
    return { state: 'idle', expression: 'natural', level: undefined };
  }
  switch (snapshot.state) {
    case 'listening':
      return { state: 'listen', expression: 'natural', level: undefined };
    case 'thinking':
      if (snapshot.thought === 'writing') {
        return { state: 'speak', expression: 'natural', level: snapshot.level ?? 0 };
      }
      if (snapshot.thought === 'planning') {
        return { state: 'think', expression: 'firm', level: undefined };
      }
      return { state: 'think', expression: 'natural', level: undefined };
    case 'tool':
      return { state: 'work', expression: 'focus', level: undefined };
    case 'waiting':
      return { state: 'listen', expression: 'curious', level: undefined };
    case 'success':
      return { state: 'idle', expression: 'smile', level: undefined };
    case 'error':
      return { state: 'idle', expression: 'concern', level: undefined };
    default:
      return { state: 'idle', expression: 'natural', level: undefined };
  }
}

function statusInfo(t, snapshot, connection) {
  if (connection === 'connecting') {
    return { label: t('status.connecting'), tone: 'connecting', toolName: '' };
  }
  if (connection !== 'live' || !snapshot) {
    return { label: t('status.offline'), tone: 'offline', toolName: '' };
  }
  let label;
  let tone = snapshot.state;
  let toolName = '';
  switch (snapshot.state) {
    case 'listening':
      label = t('status.listening');
      break;
    case 'thinking':
      tone = 'thinking';
      label = snapshot.thought === 'writing'
        ? t('status.writing')
        : snapshot.thought === 'planning'
          ? t('status.planning')
          : t('status.thinking');
      break;
    case 'tool':
      toolName = snapshot.tool?.name || '';
      label = t(`status.tool.${snapshot.tool?.category || 'other'}`);
      break;
    case 'waiting':
      label = t('status.waiting');
      break;
    case 'success':
      label = t('status.success');
      break;
    case 'error':
      label = t('status.error');
      break;
    default:
      tone = 'idle';
      label = t('status.idle');
  }
  if (snapshot.activeCount > 1) {
    label = `${label} · ${snapshot.activeCount} ${t('status.agents')}`;
  }
  return { label, tone, toolName };
}

// ---------------------------------------------------------------------------
// Icons and styles
// ---------------------------------------------------------------------------

const CSS = `
  .awa-bloub-root {
    position: fixed;
    width: ${SIZE}px;
    height: ${SIZE}px;
    pointer-events: none;
    font-family: inherit;
    color: var(--dsw-alias-label-primary);
    -webkit-tap-highlight-color: transparent;
  }
  .awa-bloub-root *,
  .awa-bloub-root *::before,
  .awa-bloub-root *::after { box-sizing: border-box; }
  .awa-bloub-root button {
    font: inherit;
    -webkit-appearance: none;
    appearance: none;
  }
  .awa-bloub-canvas {
    position: absolute;
    inset: 0;
    display: block;
    width: ${SIZE}px;
    height: ${SIZE}px;
    pointer-events: auto;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    border-radius: 50%;
    outline: none;
  }
  .awa-bloub-canvas.is-dragging { cursor: grabbing; }
  .awa-bloub-canvas:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 3px;
  }
  .awa-bloub-fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
    touch-action: none;
    border-radius: 50%;
    outline: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .awa-bloub-fallback.is-interactive {
    pointer-events: auto;
    cursor: grab;
  }
  .awa-bloub-fallback.is-interactive.is-dragging { cursor: grabbing; }
  .awa-bloub-fallback.is-interactive:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 3px;
  }
  .awa-bloub-status {
    position: absolute;
    left: 50%;
    bottom: -4px;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: calc(100vw - 16px);
    height: 26px;
    padding: 0 11px;
    border-radius: 999px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    font-size: 11.5px;
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  }
  .awa-bloub-status-dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--dsw-alias-state-idle-primary);
  }
  .awa-bloub-status-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .awa-bloub-status.is-listening .awa-bloub-status-dot,
  .awa-bloub-status.is-thinking .awa-bloub-status-dot,
  .awa-bloub-status.is-tool .awa-bloub-status-dot {
    background: var(--dsw-alias-brand-primary);
    animation: awa-bloub-status-pulse 1.6s ease-in-out infinite;
  }
  .awa-bloub-status.is-waiting .awa-bloub-status-dot {
    background: var(--dsw-alias-state-warn-primary);
  }
  .awa-bloub-status.is-success .awa-bloub-status-dot {
    background: var(--dsw-alias-state-success-primary);
  }
  .awa-bloub-status.is-error .awa-bloub-status-dot {
    background: var(--dsw-alias-state-error-primary);
  }
  .awa-bloub-status.is-offline .awa-bloub-status-dot,
  .awa-bloub-status.is-connecting .awa-bloub-status-dot {
    background: transparent;
    box-shadow: inset 0 0 0 1.5px var(--dsw-alias-label-secondary);
  }
  .awa-bloub-status.is-connecting .awa-bloub-status-dot {
    animation: awa-bloub-status-pulse 1.2s ease-in-out infinite;
  }
  @keyframes awa-bloub-status-pulse {
    0%, 100% { opacity: 0.45; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
  }

  .awa-bloub-bubble {
    position: fixed;
    width: max-content;
    padding: 8px 11px;
    border-radius: 14px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    font-size: 12px;
    line-height: 1.45;
    text-align: center;
    overflow-wrap: anywhere;
    pointer-events: none;
    transform: translate(-50%, -100%);
    animation: awa-bloub-bubble-in 0.18s ease-out;
  }
  .awa-bloub-bubble::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -5px;
    width: 8px;
    height: 8px;
    transform: translateX(-50%) rotate(45deg);
    background: var(--dsw-alias-bg-layer-2);
    border-right: 1px solid var(--dsw-alias-border-l1);
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  @keyframes awa-bloub-bubble-in {
    from { opacity: 0; transform: translate(-50%, calc(-100% + 4px)); }
    to { opacity: 1; transform: translate(-50%, -100%); }
  }

  .awa-bloub-menu {
    position: fixed;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 12px;
    border-radius: 16px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    box-shadow: 0 10px 30px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
    pointer-events: auto;
    outline: none;
  }
  .awa-bloub-menu button:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 2px;
  }
  .awa-bloub-menu-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .awa-bloub-menu-title {
    font-size: 13px;
    font-weight: 650;
    letter-spacing: 0.01em;
  }
  .awa-bloub-icon-btn {
    position: relative;
    width: 24px;
    height: 24px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    cursor: pointer;
  }
  .awa-bloub-icon-btn:hover {
    background: var(--dsw-alias-bg-overlay);
    color: var(--dsw-alias-label-primary);
  }
  .awa-bloub-icon-btn::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
  .awa-bloub-icon-btn svg { display: block; width: 14px; height: 14px; }
  .awa-bloub-section { margin-bottom: 10px; }
  .awa-bloub-section-title {
    margin: 0 0 5px;
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-secondary);
  }
  .awa-bloub-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }
  .awa-bloub-grid.is-shapes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .awa-bloub-hint {
    margin: 6px 0 0;
    font-size: 11px;
    line-height: 1.4;
    color: var(--dsw-alias-label-secondary);
  }
  .awa-bloub-option {
    min-width: 0;
    min-height: 30px;
    padding: 4px 6px;
    border: 1px solid var(--dsw-alias-border-l1);
    border-radius: 8px;
    background: transparent;
    color: var(--dsw-alias-label-primary);
    font-size: 11.5px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .awa-bloub-option:hover { background: var(--dsw-alias-bg-overlay); }
  .awa-bloub-option[aria-pressed="true"] {
    border-color: var(--dsw-alias-brand-primary);
    background: var(--dsw-alias-bg-overlay);
    box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
    font-weight: 650;
  }
  .awa-bloub-swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 2px 0;
  }
  .awa-bloub-swatch {
    width: 28px;
    height: 28px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid transparent;
    background-clip: padding-box;
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
    cursor: pointer;
  }
  .awa-bloub-swatch.is-auto {
    display: grid;
    place-items: center;
    border-radius: 8px;
    background-color: transparent;
  }
  .awa-bloub-auto-mark {
    display: grid;
    place-items: center;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
  }
  .awa-bloub-auto-mark svg { display: block; width: 12px; height: 12px; }
  .awa-bloub-swatch:hover {
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent), 0 0 0 2px var(--dsw-alias-bg-overlay);
  }
  .awa-bloub-swatch[aria-pressed="true"] {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 2px;
  }
  .awa-bloub-swatch[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--dsw-alias-label-primary);
    outline-offset: 4px;
  }
  .awa-bloub-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
  }
  .awa-bloub-ghost-btn {
    min-height: 30px;
    padding: 4px 12px;
    border: 1px solid var(--dsw-alias-border-l1);
    border-radius: 8px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font-size: 12px;
    white-space: nowrap;
    cursor: pointer;
  }
  .awa-bloub-ghost-btn:hover:not(:disabled) {
    background: var(--dsw-alias-bg-overlay);
    color: var(--dsw-alias-label-primary);
  }
  .awa-bloub-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .awa-bloub-bubble { animation: none; }
    .awa-bloub-status-dot { animation: none !important; }
  }
`;

function CloseIcon() {
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      'aria-hidden': true,
      focusable: false,
    },
    h('path', { d: 'M6 6l12 12M18 6l-12 12' }),
  );
}

function AutoColorIcon() {
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      'aria-hidden': true,
      focusable: false,
    },
    h('path', { d: 'M12 2.5 14.2 9.8 21.5 12 14.2 14.2 12 21.5 9.8 14.2 2.5 12 9.8 9.8Z' }),
    h('path', { d: 'M19.2 15.2 20 17.5 22.3 18.3 20 19.1 19.2 21.4 18.4 19.1 16.1 18.3 18.4 17.5Z' }),
  );
}

// ---------------------------------------------------------------------------
// React component
// ---------------------------------------------------------------------------

function BloubPet({ t, theme }) {
  const { snapshot, connection } = useAgentActivity();
  const live = connection === 'live' && snapshot !== null;
  const [appearance, setAppearance] = useState(loadAppearance);
  const [menu, setMenu] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [brushMode, setBrushMode] = useState(false);
  const [bubble, setBubble] = useState(null);
  const [renderStatus, setRenderStatus] = useState(undefined);

  const initialPositionRef = useRef(null);
  if (initialPositionRef.current === null) {
    const saved = loadPosition();
    initialPositionRef.current = saved
      ? { value: positionFromAnchor(saved), anchor: saved }
      : { value: defaultPosition(), anchor: null };
  }
  const [position, setPosition] = useState(initialPositionRef.current.value);

  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const playerRef = useRef(null);
  const posRef = useRef(position);
  const anchorRef = useRef(initialPositionRef.current.anchor);
  const dragRef = useRef(null);
  const bubbleTimerRef = useRef(null);
  const menuWasOpenRef = useRef(false);
  const clickIndexRef = useRef(0);
  const actionSpeechCursorsRef = useRef({});
  const dragSpeechCursorsRef = useRef({});
  const previousStatusRef = useRef(null);
  const warnedRef = useRef(false);

  posRef.current = position;

  const hideBubble = useCallback(() => {
    if (bubbleTimerRef.current) {
      clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = null;
    }
    setBubble(null);
  }, []);

  const showBubble = useCallback((key, duration) => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    setBubble({ key });
    bubbleTimerRef.current = setTimeout(() => {
      bubbleTimerRef.current = null;
      setBubble(null);
    }, duration);
  }, []);

  const markWelcomeSeen = useCallback(() => {
    if (readStorage(KEY_WELCOME)) return;
    writeStorage(KEY_WELCOME, '1');
  }, []);

  const playGesture = useCallback((action, direction) => {
    if (!action) return;
    playerRef.current?.play(action, direction);
  }, []);

  function triggerInteraction() {
    markWelcomeSeen();
    const action = CLICK_ACTIONS[clickIndexRef.current % CLICK_ACTIONS.length];
    clickIndexRef.current += 1;
    playGesture(action);
    const speechKey = rotateSpeech(actionSpeechCursorsRef.current, action, ACTION_SPEECH[action]);
    showBubble(speechKey, GESTURE_BUBBLE_MS);
  }

  const presentation = avatarPresentation(snapshot, connection);
  const status = statusInfo(t, snapshot, connection);
  const themeValue = theme === 'dark' ? 'dark' : 'light';
  const materialValue = appearance.material === 'plush'
    ? { type: 'plush', brush: brushMode }
    : appearance.material;

  function makePlayerOptions() {
    const onRenderStatus = (next, cause) => {
      setRenderStatus(next);
      if ((next === 'error' || next === 'unavailable') && !warnedRef.current) {
        warnedRef.current = true;
        console.warn('dsh-awa-bloub-alive: Bloub WebGL renderer unavailable', cause);
      }
    };
    const onMaterialError = (error) => {
      if (!warnedRef.current) {
        warnedRef.current = true;
        console.warn('dsh-awa-bloub-alive: Bloub material fell back to flat', error?.phase);
      }
    };
    return {
      shape: appearance.shape,
      color: appearance.color,
      material: materialValue,
      expression: presentation.expression,
      state: presentation.state,
      level: presentation.level,
      size: SIZE,
      theme: themeValue,
      view: 'auto',
      follow: true,
      paused: false,
      onRenderStatus,
      onMaterialError,
    };
  }

  // Mount the official player once. Source/theme/activity changes flow through
  // update() so playback and material transitions keep their clocks.
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    playerRef.current = mountAvatar(canvas, makePlayerOptions());
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    playerRef.current?.update(makePlayerOptions());
  });

  // Official plush brushing shares the pointer with dragging. Reserve brushing
  // for the Alt/Option modifier so a plain press stays a click and a plain drag
  // moves the pet.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Alt') setBrushMode(true);
    }
    function onKeyUp(event) {
      if (event.key === 'Alt') setBrushMode(false);
    }
    function onBlur() {
      setBrushMode(false);
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  // First-run greeting.
  useEffect(() => {
    if (readStorage(KEY_WELCOME)) return;
    showBubble('speech.welcome', WELCOME_MS);
  }, [showBubble]);

  useEffect(() => {
    writeJson(KEY_APPEARANCE, appearance);
  }, [appearance]);

  // Persist the normalized anchor once the viewport is known. Older builds
  // stored raw pixels; loadPosition converts them before this first write.
  useEffect(() => {
    if (anchorRef.current) writeJson(KEY_POSITION, anchorRef.current);
  }, []);

  // Migrate the previous pet's look and position into the new key space, then
  // drop the old pomodoro state and welcome marker so no timer survives.
  useEffect(() => {
    if (readStorage(KEY_APPEARANCE) !== null) removeStorage(LEGACY_KEYS.appearance);
    if (readStorage(KEY_POSITION) !== null) removeStorage(LEGACY_KEYS.position);
    removeStorage(LEGACY_KEYS.timer);
    removeStorage(LEGACY_KEYS.welcome);
  }, []);

  useEffect(
    () => () => {
      if (bubbleTimerRef.current) {
        clearTimeout(bubbleTimerRef.current);
        bubbleTimerRef.current = null;
      }
    },
    [],
  );

  // Real state transitions trigger one official gesture and, for the states
  // that need a human, a short localized bubble. Reconnect/reload baselines do
  // not replay a gesture.
  useEffect(() => {
    if (!live) {
      previousStatusRef.current = null;
      return;
    }
    const previous = previousStatusRef.current;
    const current = snapshot.state;
    previousStatusRef.current = current;
    if (previous === null || previous === current) return;
    const gesture = STATUS_GESTURES[current]
      || (current === 'tool' ? TOOL_GESTURES[snapshot.tool?.category] : undefined);
    playGesture(gesture);
    if (current === 'success') {
      showBubble('speech.agent.done', STATUS_BUBBLE_MS);
    } else if (current === 'error') {
      showBubble('speech.agent.error', STATUS_BUBBLE_MS);
    } else if (current === 'waiting') {
      showBubble('speech.agent.waiting', STATUS_BUBBLE_MS + 400);
    }
  }, [live, snapshot, playGesture, showBubble]);

  // Keep the pet inside the viewport and anchored across resize/fullscreen.
  useEffect(() => {
    function onResize() {
      setMenu(null);
      if (dragRef.current) return;
      const next = anchorRef.current ? positionFromAnchor(anchorRef.current) : defaultPosition();
      posRef.current = next;
      setPosition(next);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const isOpen = menu !== null;
    if (isOpen && !menuWasOpenRef.current) {
      requestAnimationFrame(() => {
        if (menuRef.current) menuRef.current.focus({ preventScroll: true });
      });
    }
    menuWasOpenRef.current = isOpen;
  }, [menu]);

  // The estimate only gets the first layout close. Measure the real panel
  // before paint and move it above, below, or beside the pet accordingly.
  useLayoutEffect(() => {
    if (!menu || !menuRef.current) return;
    const measured = menuRef.current.scrollHeight;
    const next = menuPlacement(posRef.current, menu.width, measured);
    if (
      next.left !== menu.left ||
      next.top !== menu.top ||
      next.width !== menu.width ||
      next.maxHeight !== menu.maxHeight
    ) {
      setMenu(next);
    }
  });

  useEffect(() => {
    if (!menu) return undefined;
    function onPointerDown(event) {
      const root = rootRef.current;
      if (root && event.target && root.contains(event.target)) return;
      closeMenu(false);
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }
    }
    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menu]);

  function openMenu() {
    markWelcomeSeen();
    hideBubble();
    const width = Math.min(MENU_WIDTH, Math.max(200, window.innerWidth - 16));
    setMenu(menuPlacement(posRef.current, width, MENU_HEIGHT_ESTIMATE));
  }

  function focusPet() {
    const target = fallbackUnavailable ? fallbackRef.current : canvasRef.current;
    if (!target) return;
    try {
      target.focus({ preventScroll: true });
    } catch {
      // Older engines may not accept focus options.
    }
  }

  function closeMenu(restoreFocus) {
    setMenu(null);
    if (restoreFocus) requestAnimationFrame(focusPet);
  }

  function chooseShape(shape) {
    if (!SHAPE_KEYS.includes(shape)) return;
    setAppearance((previous) => nextShapeAppearance(previous, shape, SHAPE_COLOR));
  }

  function chooseMaterial(material) {
    if (!MATERIAL_KEYS.includes(material)) return;
    setAppearance((previous) => ({ ...previous, material }));
  }

  function chooseColor(color) {
    if (!COLOR_KEYS.includes(color)) return;
    setAppearance((previous) => nextManualColorAppearance(previous, color));
  }

  function chooseAutoColor() {
    setAppearance((previous) => nextAutoColorAppearance(previous, SHAPE_COLOR));
  }

  function savePosition() {
    const current = posRef.current;
    const anchor = positionToAnchor(current, anchorRef.current);
    anchorRef.current = anchor;
    writeJson(KEY_POSITION, anchor);
  }

  function resetPosition() {
    removeStorage(KEY_POSITION);
    removeStorage(LEGACY_KEYS.position);
    anchorRef.current = null;
    const next = defaultPosition();
    posRef.current = next;
    setPosition(next);
    closeMenu(false);
    showBubble('speech.positionReset', 2200);
  }

  function onPointerDown(event) {
    if (event.altKey) {
      setBrushMode(true);
      return;
    }
    if (event.button !== undefined && event.button !== 0) return;
    markWelcomeSeen();
    if (menu) closeMenu(false);
    hideBubble();
    const target = event.currentTarget;
    try {
      target.focus({ preventScroll: true });
    } catch {
      // Older engines may not accept focus options.
    }
    try {
      target.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a nicety; dragging still works inside the target.
    }
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: posRef.current.x,
      originY: posRef.current.y,
      moved: false,
    };
    setDragging(true);
    event.preventDefault();
  }

  function onPointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 4) drag.moved = true;
    if (!drag.moved) return;
    const next = clampPosition(drag.originX + dx, drag.originY + dy);
    posRef.current = next;
    setPosition(next);
    event.preventDefault();
  }

  function onPointerUp(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Capture may already have been released.
    }
    setDragging(false);
    if (drag.moved) {
      savePosition();
      const current = posRef.current;
      const dx = current.x - drag.originX;
      const dy = current.y - drag.originY;
      if (Math.hypot(dx, dy) > 14) {
        const group = dragSpeechGroup(dx, dy);
        const speechKey = rotateSpeech(dragSpeechCursorsRef.current, group, DRAG_SPEECH[group]);
        showBubble(speechKey, GESTURE_BUBBLE_MS + 400);
      }
    } else {
      triggerInteraction();
    }
    event.preventDefault();
  }

  function onPointerCancel(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (drag.moved) savePosition();
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Capture may already have been released.
    }
  }

  function onLostPointerCapture(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (drag.moved) savePosition();
  }

  function onKeyDown(event) {
    if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
      event.preventDefault();
      openMenu();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      if (event.repeat) return;
      event.preventDefault();
      triggerInteraction();
    }
  }

  function onContextMenu(event) {
    event.preventDefault();
    openMenu();
  }

  function renderLookPanel() {
    return h(
      'div',
      { className: 'awa-bloub-section' },
      h('div', { className: 'awa-bloub-section-title' }, t('section.shape')),
      h(
        'div',
        { className: 'awa-bloub-grid is-shapes', role: 'group', 'aria-label': t('section.shape') },
        SHAPE_KEYS.map((key) =>
          h(
            'button',
            {
              key,
              type: 'button',
              className: 'awa-bloub-option',
              'aria-pressed': appearance.shape === key,
              onClick: () => chooseShape(key),
            },
            t(`shape.${key}`),
          ),
        ),
      ),
    );
  }

  function renderMaterialPanel() {
    return h(
      'div',
      { className: 'awa-bloub-section' },
      h('div', { className: 'awa-bloub-section-title' }, t('section.material')),
      h(
        'div',
        { className: 'awa-bloub-grid', role: 'group', 'aria-label': t('section.material') },
        MATERIAL_KEYS.map((key) =>
          h(
            'button',
            {
              key,
              type: 'button',
              className: 'awa-bloub-option',
              'aria-pressed': appearance.material === key,
              onClick: () => chooseMaterial(key),
            },
            t(`material.${key}`),
          ),
        ),
      ),
      appearance.material === 'plush'
        ? h('p', { className: 'awa-bloub-hint' }, t('hint.plush'))
        : null,
    );
  }

  function renderColorPanel() {
    const autoGradient = COLOR_KEYS
      .map((key) => SWATCHES.get(key)?.[themeValue])
      .filter(Boolean)
      .join(', ');
    return h(
      'div',
      { className: 'awa-bloub-section' },
      h('div', { className: 'awa-bloub-section-title' }, t('section.color')),
      h(
        'div',
        { className: 'awa-bloub-swatches', role: 'group', 'aria-label': t('section.color') },
        h(
          'button',
          {
            type: 'button',
            className: 'awa-bloub-swatch is-auto',
            style: { backgroundImage: `conic-gradient(from 45deg, ${autoGradient})` },
            'aria-label': t('color.auto'),
            'aria-pressed': !appearance.colorTouched,
            'aria-describedby': appearance.colorTouched ? undefined : 'awa-bloub-auto-color-hint',
            title: t('color.auto'),
            onClick: chooseAutoColor,
          },
          h('span', { className: 'awa-bloub-auto-mark' }, h(AutoColorIcon)),
        ),
        COLOR_KEYS.map((key) => {
          const swatch = SWATCHES.get(key);
          return h(
            'button',
            {
              key,
              type: 'button',
              className: 'awa-bloub-swatch',
              style: { backgroundColor: swatch ? swatch[themeValue] : 'transparent' },
              'aria-label': t(`color.${key}`),
              'aria-pressed': appearance.colorTouched && appearance.color === key,
              title: t(`color.${key}`),
              onClick: () => chooseColor(key),
            },
          );
        }),
      ),
      appearance.colorTouched
        ? null
        : h('p', { id: 'awa-bloub-auto-color-hint', className: 'awa-bloub-hint' }, t('hint.autoColor')),
    );
  }

  function renderMenu() {
    if (!menu) return null;
    return h(
      'div',
      {
        id: 'awa-bloub-palette',
        className: 'awa-bloub-menu',
        ref: menuRef,
        role: 'dialog',
        'aria-label': t('menu.title'),
        tabIndex: -1,
        style: { left: menu.left, top: menu.top, width: menu.width, maxHeight: menu.maxHeight },
      },
      h(
        'div',
        { className: 'awa-bloub-menu-head' },
        h('span', { className: 'awa-bloub-menu-title' }, t('menu.title')),
        h(
          'button',
          {
            type: 'button',
            className: 'awa-bloub-icon-btn',
            'aria-label': t('aria.close'),
            title: t('aria.close'),
            onClick: () => closeMenu(true),
          },
          h(CloseIcon),
        ),
      ),
      renderLookPanel(),
      renderMaterialPanel(),
      renderColorPanel(),
      h(
        'div',
        { className: 'awa-bloub-footer' },
        h(
          'button',
          { type: 'button', className: 'awa-bloub-ghost-btn', onClick: resetPosition },
          t('button.resetPosition'),
        ),
      ),
    );
  }

  const fallbackVisible = renderStatus !== 'ready';
  const fallbackUnavailable = renderStatus === 'unavailable'
    || renderStatus === 'error'
    || renderStatus === 'lost';
  const bubbleWidth = Math.min(BUBBLE_MAX_WIDTH, Math.max(96, window.innerWidth - 16));
  const bubbleLeft = bubble
    ? clamp(
        position.x + SIZE / 2,
        8 + bubbleWidth / 2,
        Math.max(8 + bubbleWidth / 2, window.innerWidth - 8 - bubbleWidth / 2),
      )
    : 0;
  const statusTitle = status.toolName ? `${status.label} · ${status.toolName}` : status.label;
  const petLabel = `${t('aria.pet')} ${t('aria.status')}: ${status.label}`;
  const petInteraction = {
    role: 'button',
    tabIndex: 0,
    'aria-label': petLabel,
    'aria-keyshortcuts': 'Shift+F10 ContextMenu',
    'aria-haspopup': 'dialog',
    'aria-expanded': menu !== null,
    'aria-controls': menu ? 'awa-bloub-palette' : undefined,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onLostPointerCapture,
    onKeyDown,
    onContextMenu,
  };

  return h(
    Fragment,
    null,
    h('style', { key: 'awa-bloub-style' }, CSS),
    h(
      'div',
      {
        className: 'awa-bloub-root',
        ref: rootRef,
        style: { left: position.x, top: position.y },
      },
      h('img', {
        ref: fallbackRef,
        className: `awa-bloub-fallback${fallbackUnavailable ? ' is-interactive' : ''}${dragging ? ' is-dragging' : ''}`,
        src: themeValue === 'dark' ? fallbackDark : fallbackLight,
        alt: '',
        draggable: false,
        'aria-hidden': fallbackUnavailable ? undefined : true,
        style: { display: fallbackVisible ? 'block' : 'none' },
        ...(fallbackUnavailable ? petInteraction : {}),
      }),
      h('canvas', {
        ref: canvasRef,
        className: `awa-bloub-canvas${dragging ? ' is-dragging' : ''}`,
        ...petInteraction,
        style: fallbackUnavailable ? { visibility: 'hidden' } : undefined,
      }),
      bubble
        ? h(
            'div',
            {
              className: 'awa-bloub-bubble',
              'aria-hidden': true,
              style: { left: bubbleLeft, top: position.y + BUBBLE_TOP_OFFSET, maxWidth: bubbleWidth },
            },
            t(bubble.key),
          )
        : null,
      h(
        'div',
        {
          className: `awa-bloub-status is-${status.tone}`,
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': 'true',
          'aria-label': `${t('aria.status')}: ${statusTitle}`,
          title: statusTitle,
        },
        h('span', { className: 'awa-bloub-status-dot', 'aria-hidden': true }),
        h('span', { className: 'awa-bloub-status-label' }, status.label),
      ),
      menu ? renderMenu() : null,
      h(
        'div',
        {
          className: 'awa-bloub-sr',
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': 'true',
        },
        bubble ? t(bubble.key) : '',
      ),
    ),
  );
}

// ---------------------------------------------------------------------------
// Plugin entry
// ---------------------------------------------------------------------------

function apply(ctx) {
  let translate = (key) => key;
  const themeListeners = new Set();

  ctx.effect(
    () => ctx.locale.register(NS, { en: EN, zh: ZH }),
    'dsh-awa-bloub-alive: dictionaries',
  );
  translate = ctx.locale.bind(NS);

  function currentTheme() {
    const service = ctx.get('theme');
    const snapshot = service && typeof service.getTheme === 'function' ? service.getTheme() : undefined;
    return snapshot?.active?.colorScheme === 'dark' ? 'dark' : 'light';
  }

  ctx.on('theme/change', () => {
    for (const listener of themeListeners) listener();
  });

  function BloubPetSlot() {
    const [, forceRender] = useState(0);
    useEffect(() => {
      const bump = () => forceRender((value) => value + 1);
      const stopLocale = ctx.locale.subscribe(bump);
      themeListeners.add(bump);
      return () => {
        stopLocale();
        themeListeners.delete(bump);
      };
    }, []);
    return h(BloubPet, { t: translate, theme: currentTheme() });
  }

  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register(
      {
        name: 'shell.overlay',
        id: 'awa-bloub-alive',
        order: 1000,
        label: () => translate('aria.pet'),
      },
      BloubPetSlot,
    ),
  );
}

const inject = ['slots', 'locale'];

export { inject, apply };
