import test from 'node:test';
import assert from 'node:assert/strict';
import * as course from '../src/preset-course.js';
import {oncomingZ,oncomingPlacement} from '../src/traffic.js';
import {rollerZ} from '../src/night-hazards.js';
import {speedAt,travelTime} from '../src/difficulty.js';
import {PLAYER_Z,jumpRunner,stepVertical,terrainCollision} from '../src/terrain.js';
import {changeToNeon} from '../src/run-world.js';
import {classicObstacle} from '../src/classic-obstacles.js';
import {Group} from 'three';

const seeded=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);

test('a run keeps classic patterns until the first full segment after 5 km',()=>{
  const start=course.createRunCourseSession(seeded(37));
  const openings=new Set(),nightTypes=new Set();
  for(let run=0;run<10;run++){
    const generator=start(),day=new Set();
    openings.add(generator.openingId);
    for(let i=0;i<59;i++){
      const s=generator.next();
      assert.equal(s.index,i);
      if(i<32){
        if(i>0&&i<=16)day.add(s.templateId);
        for(const o of s.obstacles){
          assert.ok(['train','stairs','oncoming','gate','barrier'].includes(o.type));
          assert.notEqual(o.lane,s.entryLane);
        }
      }else for(const o of s.obstacles)nightTypes.add(o.type);
    }
    assert.equal(day.size,16);
  }
  assert.equal(openings.size,10);
  for(const type of ['shutter','drone','cargo','roller'])assert.ok(nightTypes.has(type));
});

test('the train is in motion at least 2.7 seconds before its nose reaches the runner',()=>{
  for(const start of [160,5120,12000,24000]){
    const def={offset:98,activateOffset:52,length:36,approachSpeed:13,rearDistance:42};
    const car=oncomingPlacement(def,start,start);
    const d=car.activateDistance;
    let contact=d;
    while(oncomingZ(car,contact)+def.length/2<PLAYER_Z)contact+=.1;
    assert.ok(travelTime(d,contact)>2.7);
    assert.ok(oncomingZ(car,d+1)-oncomingZ(car,d)>1.04);
    assert.ok(Math.abs(oncomingZ(car,start+98)-PLAYER_Z)<1e-6);
    assert.ok(oncomingZ(car,d)-def.length/2-(PLAYER_Z+d-start-140)>3);
  }
});

test('rollers close early, move continuously and still reach the jump marker on time',()=>{
  for(const d of [5100,24000]){
    const z=PLAYER_Z-2.5*speedAt(d);
    assert.ok(rollerZ(z+1)-rollerZ(z)>1.04);
  }
  assert.equal(rollerZ(PLAYER_Z),PLAYER_Z);
  assert.ok(Math.abs(rollerZ(PLAYER_Z-2)-PLAYER_Z+2.76)<.05);
});

test('changing a visible train preserves its pose, collision state and pickup references',()=>{
  const actors=new Group();
  const mesh=classicObstacle('oncoming',0,{length:38,roof:3.25});
  mesh.position.set(2.6,.17,-11);actors.add(mesh);
  const train={type:'oncoming',length:38,roof:3.25,mesh,z:-11,checked:true};
  const rice={type:'rice',carrier:train};
  changeToNeon([train,rice]);
  assert.equal(rice.carrier,train);
  assert.equal(train.checked,true);
  assert.ok(train.mesh.getObjectByName('front-cab'));
  assert.equal(mesh.parent,null);
  assert.deepEqual(actors.children,[train.mesh]);
  assert.deepEqual(train.mesh.position,mesh.position);
});

test('the longer jump clears a ten metre gap and a moving roller at normal and low frame rates',()=>{
  for(const dt of [1/60,1/25]){
    const p={height:3,base:3,velocity:0,grounded:true,surface:'train'};
    jumpRunner(p);
    for(let t=dt;t<1;t+=dt){
      const next={type:'train',lane:1,roof:3,length:28,z:PLAYER_Z+16*t-10.7-14};
      stepVertical(p,[next],0,PLAYER_Z,dt);
      assert.ok(!terrainCollision({x:0,height:p.height},next));
    }
    assert.equal(p.surface,'train');
    for(const speed of [28,40]){
      const runner={height:0,velocity:0,grounded:true,surface:'ground'};
      jumpRunner(runner);
      for(let t=dt;t<.8;t+=dt){
        stepVertical(runner,[],0,PLAYER_Z,dt);
        const z=rollerZ(PLAYER_Z+(t-.32)*speed);
        const depth=speed*1.38*dt/2+.725;
        if(Math.abs(z-PLAYER_Z)<depth)assert.ok(runner.height>1.44);
      }
      assert.ok(runner.grounded);
    }
  }
});
