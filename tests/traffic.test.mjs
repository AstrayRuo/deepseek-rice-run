import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCourseSegment} from '../src/course.js';
import {surfaceAt,stepVertical,terrainCollision} from '../src/terrain.js';
import {newRun,stepRun,LANES} from '../src/game-state.mjs';
import {beginRoofTransfer} from '../src/roof-transfer.js';
import {speedAt} from '../src/difficulty.js';

async function traffic(){const api=await import('../src/traffic.js').catch(()=>({}));assert.equal(typeof api.oncomingPlacement,'function');return api;}

test('parallel rows have one or two entrances, oncoming trains have none and are sparse',()=>{
  let triples=0,moving=0;
  for(let i=0;i<24;i++){
    const s=makeCourseSegment(i,()=>.4),stairs=s.obstacles.filter(o=>o.type==='stairs');
    assert.ok(stairs.length<=(s.doubleTraffic?0:2));if(!s.doubleTraffic)assert.ok(stairs.length>=1);
    const stationary=s.obstacles.filter(o=>o.type==='train'),enemy=s.obstacles.filter(o=>o.type==='oncoming');
    moving+=enemy.length;
    if(new Set(stationary.map(o=>o.lane)).size===3){triples++;assert.ok(stairs.length<3);}
    assert.equal(enemy.length,i>0&&i%3===0?(i%6===3?2:1):0);
    for(const train of enemy)assert.ok(!stairs.some(o=>o.trainId===train.trainId));
    for(const car of enemy)assert.ok(s.obstacles.some(o=>o.behindTrainId===car.trainId&&o.lane===car.lane));
  }
  assert.ok(triples>0);assert.equal(moving,11);
});

test('oncoming traffic leaves an adjacent ground lane reachable without passing through a parked train',async()=>{
  const api=await traffic();
  for(const stage of [6,12,66,150])for(const random of [()=>.1,()=>.5,()=>.9]){
    const section=makeCourseSegment(stage,random),start=stage*160,run=newRun();
    run.distance=start+60;run.speed=speedAt(run.distance);
    const def=section.obstacles.find(o=>o.type==='oncoming');
    assert.equal(Math.abs(def.lane-section.groundLane),1);
    const moving=api.oncomingPlacement(def,start,run.distance);
    const objects=section.obstacles.filter(o=>o.type!=='oncoming').map(o=>({...o,z:3+run.distance-start-o.offset}));objects.push(moving);
    const p={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'};
    let x=LANES[def.lane];
    for(let frame=0;frame<50;frame++){
      stepRun(run,1/60);
      for(const o of objects)o.z=o===moving?api.oncomingZ(o,run.distance):3+run.distance-start-o.offset;
      x+=(LANES[section.groundLane]-x)*(1-Math.exp(-16/60));stepVertical(p,objects,x,3,1/60);
      assert.ok(!objects.some(o=>api.isTrainSurface(o)&&terrainCollision({x,height:p.height},o)),`blocked ground dodge: stage=${stage}, distance=${run.distance}`);
    }
    assert.ok(Math.abs(x-LANES[section.groundLane])<.01);
  }
});

test('an approaching train accepts roof landings and drops the runner after its tail passes',()=>{
  const moving={type:'oncoming',lane:1,z:3,length:28,roof:3.25,approachSpeed:10,movingActive:true};
  assert.equal(surfaceAt([moving],0).height,3.25);
  const p={height:3.5,velocity:-1,grounded:false,surface:'air',base:3};
  for(let i=0;i<10;i++)stepVertical(p,[moving],0,3,.02);
  assert.equal(p.grounded,true);assert.equal(p.height,3.25);
  moving.z=18;stepVertical(p,[moving],0,3,.02);assert.equal(p.grounded,false);
  for(let i=0;i<60;i++)stepVertical(p,[moving],0,3,.02);
  assert.equal(p.height,0);assert.equal(p.grounded,true);
  assert.equal(terrainCollision({x:0,height:0}, {...moving,z:3}),true);
});

test('oncoming placement is continuous, closes faster than the track, and passes near its planned encounter',async()=>{
  const api=await traffic(),s=makeCourseSegment(3,()=>.4),def=s.obstacles.find(o=>o.type==='oncoming');
  const car=api.oncomingPlacement(def,480,480);
  const a=api.oncomingZ(car,car.activateDistance-.001),b=api.oncomingZ(car,car.activateDistance+.001);
  assert.ok(Math.abs(b-a)<.01);
  assert.ok(Math.abs(api.oncomingZ(car,car.encounterDistance)-3)<1e-8);
  assert.ok(api.oncomingZ(car,car.encounterDistance+1)-api.oncomingZ(car,car.encounterDistance)>1);
});

test('approaching traffic keeps its extra closing speed after the late-game acceleration begins',async()=>{
  const api=await traffic();
  for(const distance of [10001,16000,23200,30000]){
    const car={approachSpeed:10,activateDistance:distance-30,encounterDistance:distance+10};
    const movement=api.oncomingZ(car,distance+speedAt(distance)*.01)-api.oncomingZ(car,distance);
    assert.ok(Math.abs(movement-(speedAt(distance)+10)*.01)<.0001,`incorrect traffic speed at ${distance}m: ${movement}`);
  }
});

test('a side-step can land on an approaching roof at real speed and falls after the roof moves past',async()=>{
  const api=await traffic();
  for(const stage of [6,12,66,150])for(const dt of [1/60,.04]){
    const section=makeCourseSegment(stage,()=>.5),start=stage*160,run=newRun();
    run.distance=start+70;run.speed=speedAt(run.distance);
    const def=section.obstacles.find(o=>o.type==='oncoming'),moving=api.oncomingPlacement(def,start,run.distance);
    const objects=section.obstacles.filter(o=>o.type!=='oncoming').map(o=>({...o,z:3+run.distance-start-o.offset}));objects.push(moving);
    const height=surfaceAt(objects,LANES[section.mainLane]).height;
    const p={height,velocity:0,grounded:true,surface:'train',base:height,supportHeight:height,supportType:'train'};
    let x=LANES[section.mainLane],landed=false,fell=false;
    assert.equal(beginRoofTransfer(p,objects,section.mainLane,moving.lane,3,run.speed,x),true);
    for(let frame=0;frame<Math.ceil(2/dt);frame++){
      stepRun(run,dt);
      for(const o of objects){if(o===moving){o.z=api.oncomingZ(o,run.distance);o.movingActive=true;}else o.z=3+run.distance-start-o.offset;}
      x+=(LANES[moving.lane]-x)*(1-Math.exp(-16*dt));const support=stepVertical(p,objects,x,3,dt);
      landed||=p.grounded&&support.object===moving;
      fell||=landed&&!p.grounded&&moving.z-moving.length/2>3;
      assert.ok(!objects.some(o=>api.isTrainSurface(o)&&terrainCollision({x,height:p.height},o)),`moving roof side-step collision: stage=${stage}, dt=${dt}, distance=${run.distance}`);
    }
    assert.equal(landed,true);assert.equal(fell,true);assert.equal(p.height,0);
  }
});
