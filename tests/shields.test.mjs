import test from 'node:test';
import assert from 'node:assert/strict';
import * as game from '../src/game-state.mjs';

test('iron basins cap at three and can be collected again after one is consumed',()=>{
  assert.equal(typeof game.collectShield,'function');
  const run=game.newRun();assert.equal(run.shields,0);
  for(let i=0;i<3;i++)assert.equal(game.collectShield(run),true);
  assert.equal(game.collectShield(run),false);assert.equal(run.shields,3);
  assert.equal(game.takeHit(run),'shielded');assert.equal(run.shields,2);assert.equal(run.hits,0);
  assert.equal(game.collectShield(run),true);assert.equal(run.shields,3);
});

test('shielded hits do not advance capture, duplicate contact does not drain another basin',()=>{
  const run=game.newRun();run.hits=1;run.shields=2;
  assert.equal(game.takeHit(run),'shielded');assert.equal(run.hits,1);assert.equal(run.status,'playing');
  assert.equal(game.takeHit(run),'ignored');assert.equal(run.shields,1);
  game.stepRun(run,2);assert.equal(game.takeHit(run),'shielded');assert.equal(run.shields,0);
  game.stepRun(run,2);assert.equal(game.takeHit(run),'caught');assert.equal(game.newRun().shields,0);
});
