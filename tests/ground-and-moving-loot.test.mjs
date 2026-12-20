import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCourseSegment} from '../src/course.js';
import {LANES,newRun,stepRun} from '../src/game-state.mjs';
import {surfaceAt,stepVertical,terrainCollision,jumpRunner} from '../src/terrain.js';
import {oncomingPlacement,oncomingZ,trafficPassed} from '../src/traffic.js';
import {speedAt} from '../src/difficulty.js';

function floorCoins(section){
  return section.tokens.filter(t=>surfaceAt(section.obstacles.filter(o=>o.type==='train'||o.type==='stairs').map(o=>({...o,z:3+t.offset-o.offset})),LANES[t.lane]).height===0).length;
}

test('coin routes make the ground worthwhile while retaining rooftop rewards',()=>{
  assert.ok(floorCoins(makeCourseSegment(0,()=>.5))>=15);
  let floor=0,total=0;
  for(let stage=0;stage<48;stage++)for(const seed of [.1,.5,.9]){
    const section=makeCourseSegment(stage,()=>seed);
    floor+=floorCoins(section);total+=section.tokens.length;
    assert.ok(floorCoins(section)>=10);
    if(!section.doubleTraffic)assert.ok(section.tokens.some(t=>t.y>3));
  }
  assert.ok(floor/total>=.45,`ground share ${floor/total}`);
});

test('a ground runner can collect the complete coin trail after jumping its low barrier',()=>{
  const section=makeCourseSegment(0,()=>.5),trail=section.tokens.filter(t=>t.offset>=59&&t.offset<=69);
  const p={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'};
  const run=newRun();run.distance=49;jumpRunner(p);const collected=new Set();
  while(run.distance<70){
    stepRun(run,1/60);const objects=section.obstacles.map(o=>({...o,z:3+run.distance-o.offset}));
    stepVertical(p,objects,LANES[section.groundLane],3,1/60);
    assert.ok(!objects.some(o=>terrainCollision({x:LANES[section.groundLane],height:p.height},o)));
    for(const token of trail)if(Math.abs(run.distance-token.offset)<=.55&&Math.abs(p.height+.88-token.y)<.83)collected.add(token.offset);
  }
  assert.equal(collected.size,5);
});

test('parallel oncoming cars permit a prompt ground dodge from either outer lane into the only free lane',()=>{
  for(const stage of [3,9,63,147])for(const from of [0,2])for(const dt of [1/60,.04]){
    const section=makeCourseSegment(stage,()=>.5),defs=section.obstacles.filter(o=>o.type==='oncoming'),start=stage*160;
    assert.equal(defs.length,2);assert.equal(section.groundLane,1);
    const run=newRun();run.distance=start+61;run.speed=speedAt(run.distance);
    const cars=defs.map(o=>oncomingPlacement(o,start,run.distance));
    assert.equal(cars[0].z,cars[1].z);
    const fixed=section.obstacles.filter(o=>o.type!=='oncoming');
    const p={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'};
    let x=LANES[from],frames=0;
    while(!cars.every(car=>trafficPassed(car))&&frames++<400){
      stepRun(run,dt);
      for(const car of cars)car.z=oncomingZ(car,run.distance);
      const objects=[...cars,...fixed.map(o=>({...o,z:3+run.distance-start-o.offset}))];
      x+=(LANES[1]-x)*(1-Math.exp(-16*dt));stepVertical(p,objects,x,3,dt);
      assert.ok(!objects.some(o=>terrainCollision({x,height:p.height},o)),`dual train dodge collision stage=${stage}, lane=${from}, dt=${dt}`);
    }
    assert.ok(cars.every(car=>trafficPassed(car)));assert.equal(p.height,0);assert.ok(Math.abs(x)<.01);
  }
});

test('longer moving roofs retain support farther behind the car centre',()=>{
  const def=makeCourseSegment(6,()=>.5).obstacles.find(o=>o.type==='oncoming');
  const car=oncomingPlacement(def,960,1035);car.z=22;
  assert.equal(surfaceAt([car],LANES[car.lane]).height,3.25);
  car.z=30;assert.equal(surfaceAt([car],LANES[car.lane]).height,0);
});

test('rice on a moving car stays on its deck and reaches the player at the planned reward point',async()=>{
  const api=await import('../src/traffic.js');assert.equal(typeof api.carriedPickupPosition,'function');
  for(const stage of [6,12,66,150]){
    const section=makeCourseSegment(stage,()=>.5),reward=section.rice.find(r=>r.carrierId),start=stage*160;
    assert.ok(reward,'single approaching trains carry some rice rewards');
    const def=section.obstacles.find(o=>o.trainId===reward.carrierId);
    const before=oncomingPlacement(def,start,start+74),at=oncomingPlacement(def,start,start+75),after=oncomingPlacement(def,start,start+76);
    const a=api.carriedPickupPosition(reward,before),b=api.carriedPickupPosition(reward,at),c=api.carriedPickupPosition(reward,after);
    assert.equal(b.lane,def.lane);assert.equal(b.y,4.15);assert.ok(Math.abs(b.z-3)<1e-8);
    assert.ok(Math.abs(b.z-at.z)<at.length/2-2);assert.ok(c.z-a.z>2);
    assert.equal(surfaceAt([at],LANES[b.lane],b.z).height,3.25);
    assert.equal(section.rice.length,1);
  }
});
