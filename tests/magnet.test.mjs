import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,stepRun,SHIELD_CAP} from '../src/game-state.mjs';
import {collectMagnetLoot,magnetTimeRemaining,startMagnet,MAGNET_RADIUS} from '../src/magnet.js';

const center={x:0,y:.9,z:3};
const pickup=(type,lane,z,y=.9)=>({type,lane,z,y});

test('a magnet credits nearby pickups across lanes without affecting obstacles or distant loot',()=>{
  const run=newRun();
  startMagnet(run);
  const rice=pickup('rice',0,center.z-7);
  const coin=pickup('token',2,center.z+5);
  const shield=pickup('shield',1,center.z-3,3.9);
  const insideEdge=pickup('token',1,center.z+MAGNET_RADIUS);
  const outsideEdge=pickup('token',2,center.z+MAGNET_RADIUS);
  const above=pickup('rice',1,center.z,center.y+MAGNET_RADIUS+.01);
  const selected=collectMagnetLoot(run,[outsideEdge,rice,pickup('magnet',1,3),coin,shield,insideEdge,above,
    pickup('barrier',1,3)],center);
  assert.deepEqual(new Set(selected),new Set([rice,coin,shield,insideEdge]));
  assert.deepEqual([run.rice,run.tokens,run.shields],[1,2,1]);
});

test('when shield space is limited the magnet takes the nearest basin and leaves others on the track',()=>{
  const run=newRun();
  startMagnet(run);
  run.shields=SHIELD_CAP-1;
  const near=pickup('shield',1,4);
  const far=pickup('shield',1,12);
  const coin=pickup('token',1,11);
  assert.deepEqual(new Set(collectMagnetLoot(run,[far,coin,near],center)),new Set([near,coin]));
  assert.equal(run.shields,SHIELD_CAP);
  assert.equal(run.tokens,1);
});

test('magnet pickups cannot change the score after a run ends',()=>{
  const run=newRun();
  startMagnet(run);
  run.status='over';
  assert.deepEqual(collectMagnetLoot(run,[pickup('rice',1,3)],center),[]);
  assert.equal(run.rice,0);
});

test('the magnet keeps pulling new loot for ten running seconds and freezes on pause',()=>{
  const run=newRun();
  stepRun(run,26);
  const later=pickup('token',2,center.z-8);
  assert.deepEqual(collectMagnetLoot(run,[later],center),[]);
  startMagnet(run);
  assert.equal(magnetTimeRemaining(run),10);

  stepRun(run,4);
  assert.deepEqual(collectMagnetLoot(run,[later],center),[later]);
  run.status='paused';
  stepRun(run,15);
  assert.equal(magnetTimeRemaining(run),6);
  assert.deepEqual(collectMagnetLoot(run,[later],center),[]);
  run.status='playing';

  stepRun(run,5.75);
  assert.equal(magnetTimeRemaining(run),.25);
  const last=pickup('rice',0,center.z-6);
  assert.deepEqual(collectMagnetLoot(run,[last],center),[last]);
  stepRun(run,.25);
  assert.equal(magnetTimeRemaining(run),0);
  const tooLate=pickup('token',1,center.z-4);
  assert.deepEqual(collectMagnetLoot(run,[tooLate],center),[]);
  assert.deepEqual([run.tokens,run.rice],[1,1]);
  assert.equal(magnetTimeRemaining(newRun()),0);
});
