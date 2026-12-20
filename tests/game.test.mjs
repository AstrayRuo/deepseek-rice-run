import test from 'node:test';
import assert from 'node:assert/strict';

test('jump, duck, and lane changes avoid the matching obstacle', async () => {
  const { collision } = await import('../src/game-state.mjs');
  assert.equal(collision({ lane: 1, x: 0, height: 0, sliding: false }, { lane: 1, type: 'barrier' }), true);
  assert.equal(collision({ lane: 1, x: 0, height: 1.6, sliding: false }, { lane: 1, type: 'barrier' }), false);
  assert.equal(collision({ lane: 1, x: 0, height: 0, sliding: true }, { lane: 1, type: 'gate' }), false);
  assert.equal(collision({ lane: 1, x: 0, height: 2, sliding: false }, { lane: 1, type: 'train' }), true);
  assert.equal(collision({ lane: 0, x: -2.6, height: 0, sliding: false }, { lane: 1, type: 'train' }), false);
});

test('obstacle rows always leave an escape lane', async () => {
  const { makeRow } = await import('../src/game-state.mjs');
  for (let i = 0; i < 600; i++) {
    const row = makeRow(i);
    assert.ok(row.obstacles.length > 0 && row.obstacles.length <= 2);
    assert.ok(!row.obstacles.some(o => o.lane === row.safeLane));
    assert.equal(new Set(row.obstacles.map(o => o.lane)).size, row.obstacles.length);
  }
});

test('a second hit ends the run, but invulnerability prevents duplicate hits', async () => {
  const { newRun, takeHit, stepRun } = await import('../src/game-state.mjs');
  const run = newRun();
  assert.equal(takeHit(run), 'warning');
  assert.equal(run.hits, 1);
  assert.equal(takeHit(run), 'ignored');
  stepRun(run, 2);
  assert.equal(takeHit(run), 'caught');
  assert.equal(run.status, 'over');
});
