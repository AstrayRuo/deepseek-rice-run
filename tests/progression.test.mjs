import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,stepRun} from '../src/game-state.mjs';
import {makeCourseSegment} from '../src/course.js';

test('speed increases smoothly beyond ten kilometres and remains playable on the existing roofs',()=>{
  let last=0;
  for(const [distance,want] of [[0,16],[5460,29],[9999,29],[10000,29],[11200,30],[16000,34],[23200,40],[50000,40]]){
    const run=newRun();run.distance=distance;stepRun(run,.01);
    assert.ok(Math.abs(run.speed-want)<1e-8,`speed at ${distance}m: ${run.speed}`);
    assert.ok(run.speed>=last);last=run.speed;
  }
});

test('a sparse iron basin appears after five to ten rice rewards on a separate collectible-free lane',async()=>{
  const api=await import('../src/course.js');assert.equal(typeof api.createShieldSchedule,'function');
  for(const random of [()=>0,()=>.5,()=>.999]){
    const schedule=api.createShieldSchedule(random);let rewards=0,shieldCount=0;
    for(let stage=0;stage<160;stage++){
      const section=makeCourseSegment(stage,random,schedule);
      for(const rice of section.rice){
        rewards++;
        const shield=section.shields.find(s=>s.offset===rice.offset);
        if(!shield)continue;
        assert.ok(rewards>=5&&rewards<=10,`${rewards} rice rewards before a shield`);rewards=0;shieldCount++;
        assert.notEqual(shield.lane,rice.lane);
        assert.ok(![...section.rice,...section.tokens].some(o=>o.lane===shield.lane&&Math.abs(o.offset-shield.offset)<12));
        const {oncomingPlacement}=await import('../src/traffic.js');
        assert.ok(!section.obstacles.some(o=>o.type==='oncoming'&&o.lane===shield.lane&&Math.abs(oncomingPlacement(o,stage*160,stage*160+shield.offset).z-3)<=o.length/2+12));
        assert.ok(!section.obstacles.some(o=>['barrier','gate'].includes(o.type)&&o.lane===shield.lane&&Math.abs(o.offset-shield.offset)<6));
      }
    }
    assert.ok(shieldCount>=20);assert.ok(rewards<10);
  }
});

test('lifetime rice and token totals persist per pickup before a run ends and never count a shield',async()=>{
  const {readTotals,addTotals}=await import('../src/records.js');assert.equal(typeof readTotals,'function');
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  let totals=readTotals(storage);assert.deepEqual(totals,{rice:0,tokens:0});
  for(const kind of ['token','token','rice','shield'])totals=addTotals(totals,kind,storage);
  assert.deepEqual(readTotals(storage),{rice:1,tokens:2});
  totals=addTotals(readTotals(storage),'rice',storage);totals=addTotals(totals,'token',storage);
  assert.deepEqual(readTotals(storage),{rice:2,tokens:3});
  assert.deepEqual(readTotals({getItem:()=>'{invalid'}),{rice:0,tokens:0});
  const blocked={getItem:()=>{throw Error('blocked');},setItem:()=>{throw Error('blocked');}};
  assert.deepEqual(addTotals({rice:2,tokens:3},'rice',blocked),{rice:3,tokens:3});
});
