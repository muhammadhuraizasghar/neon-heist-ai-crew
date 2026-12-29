import test from 'node:test';
import assert from 'node:assert/strict';

// Corrupted or hand-edited localStorage must never crash the game on load:
// a non-object settings value and a non-array leaderboard are both ignored.
const store = new Map([
  ['neon:settings', '"broken"'],
  ['neon:scores', '{"not":"an array"}'],
]);
globalThis.localStorage = {
  getItem: k => store.get(k) ?? null,
  setItem: (k, v) => store.set(k, String(v)),
};
const { settings, scores, addScore, save } = await import('../src/storage.js');

test('corrupted stored settings fall back to defaults', () => {
  assert.equal(settings.difficulty, 'Normal');
  assert.equal(settings.provider, 'browser');
  assert.equal(settings.key, '');
});

test('corrupted leaderboard reads as empty instead of throwing', () => {
  assert.deepEqual(scores(), []);
});

test('addScore rejects malformed entries and keeps the top ten sorted', () => {
  assert.deepEqual(addScore(null), []);
  assert.deepEqual(addScore({ name: 'no score' }), []);
  assert.deepEqual(addScore({ score: Number.NaN }), []);
  for (let i = 0; i < 12; i++) addScore({ name: 'run' + i, score: i * 100 });
  const board = scores();
  assert.equal(board.length, 10);
  assert.equal(board[0].score, 1100);
  assert.equal(board.at(-1).score, 200);
});

test('scores filters stored entries without a finite score', () => {
  save('scores', [{ score: 50 }, { score: 'high' }, null, { score: 75 }]);
  assert.deepEqual(scores().map(s => s.score), [50, 75]);
});
