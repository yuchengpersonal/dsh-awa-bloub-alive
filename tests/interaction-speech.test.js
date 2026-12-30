import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ACTION_SPEECH,
  DRAG_SPEECH,
  dragSpeechGroup,
  rotateSpeech,
} from '../src/interaction-speech.js';

const clientSource = readFileSync(new URL('../src/client.js', import.meta.url), 'utf8');

test('every gesture has three distinct click-bubble lines', () => {
  const expected = ['hop', 'laugh', 'wink', 'nod', 'tilt', 'glance', 'peek', 'startle', 'stretch'];
  assert.deepEqual(Object.keys(ACTION_SPEECH), expected);
  for (const action of expected) {
    const lines = ACTION_SPEECH[action];
    assert.equal(lines.length, 3, `${action} should have three lines`);
    assert.equal(new Set(lines).size, 3, `${action} lines should be distinct`);
  }
});

test('every drag group has three distinct lines and all lines are localized twice', () => {
  const groups = ['short', 'long', 'left', 'right', 'up', 'down'];
  assert.deepEqual(Object.keys(DRAG_SPEECH), groups);
  for (const group of groups) {
    const lines = DRAG_SPEECH[group];
    assert.equal(lines.length, 3, `${group} should have three lines`);
    assert.equal(new Set(lines).size, 3, `${group} lines should be distinct`);
  }

  const allKeys = [
    ...Object.values(ACTION_SPEECH).flat(),
    ...Object.values(DRAG_SPEECH).flat(),
  ];
  assert.equal(new Set(allKeys).size, allKeys.length, 'speech keys should be unique');
  for (const key of allKeys) {
    const occurrences = clientSource.split(`'${key}':`).length - 1;
    assert.equal(occurrences, 2, `${key} should exist in both ZH and EN dictionaries`);
  }
});

test('rotation advances only for the group that was triggered again', () => {
  const cursors = {};
  const actionLines = ['a1', 'a2', 'a3'];
  assert.equal(rotateSpeech(cursors, 'hop', actionLines), 'a1');
  assert.equal(rotateSpeech(cursors, 'hop', actionLines), 'a2');
  assert.equal(rotateSpeech(cursors, 'laugh', actionLines), 'a1');
  assert.equal(rotateSpeech(cursors, 'hop', actionLines), 'a3');
  assert.equal(rotateSpeech(cursors, 'hop', actionLines), 'a1');
});

test('drag distance and direction choose the intended speech group', () => {
  assert.equal(dragSpeechGroup(8, 0), 'short');
  assert.equal(dragSpeechGroup(0, 20), 'short');
  assert.equal(dragSpeechGroup(-64, 8), 'left');
  assert.equal(dragSpeechGroup(64, -8), 'right');
  assert.equal(dragSpeechGroup(12, -64), 'up');
  assert.equal(dragSpeechGroup(12, 64), 'down');
  assert.equal(dragSpeechGroup(-200, 0), 'left');
  assert.equal(dragSpeechGroup(170, 150), 'long');
  assert.equal(dragSpeechGroup(0, -220), 'long');
});
