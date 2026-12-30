/**
 * Deterministic speech rotation for user-triggered gestures and drags.
 *
 * Nothing here is scheduled by a timer or chosen randomly: each group advances
 * only when the user triggers that interaction again.
 */
const ACTION_SPEECH = {
  hop: ['speech.hop.1', 'speech.hop.2', 'speech.hop.3'],
  laugh: ['speech.laugh.1', 'speech.laugh.2', 'speech.laugh.3'],
  wink: ['speech.wink.1', 'speech.wink.2', 'speech.wink.3'],
  nod: ['speech.nod.1', 'speech.nod.2', 'speech.nod.3'],
  tilt: ['speech.tilt.1', 'speech.tilt.2', 'speech.tilt.3'],
  glance: ['speech.glance.1', 'speech.glance.2', 'speech.glance.3'],
  peek: ['speech.peek.1', 'speech.peek.2', 'speech.peek.3'],
  startle: ['speech.startle.1', 'speech.startle.2', 'speech.startle.3'],
  stretch: ['speech.stretch.1', 'speech.stretch.2', 'speech.stretch.3'],
};

const DRAG_SPEECH = {
  short: ['speech.drag.short.1', 'speech.drag.short.2', 'speech.drag.short.3'],
  long: ['speech.drag.long.1', 'speech.drag.long.2', 'speech.drag.long.3'],
  left: ['speech.drag.left.1', 'speech.drag.left.2', 'speech.drag.left.3'],
  right: ['speech.drag.right.1', 'speech.drag.right.2', 'speech.drag.right.3'],
  up: ['speech.drag.up.1', 'speech.drag.up.2', 'speech.drag.up.3'],
  down: ['speech.drag.down.1', 'speech.drag.down.2', 'speech.drag.down.3'],
};

function rotateSpeech(cursors, group, keys) {
  const index = cursors[group] || 0;
  cursors[group] = index + 1;
  return keys[index % keys.length];
}

function dragSpeechGroup(dx, dy) {
  const distance = Math.hypot(dx, dy);
  if (distance >= 220) return 'long';
  if (distance < 56) return 'short';
  if (Math.abs(dx) >= Math.abs(dy)) return dx < 0 ? 'left' : 'right';
  return dy < 0 ? 'up' : 'down';
}

export { ACTION_SPEECH, DRAG_SPEECH, rotateSpeech, dragSpeechGroup };
