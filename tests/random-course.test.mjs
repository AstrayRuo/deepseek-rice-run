import test from 'node:test';
import assert from 'node:assert/strict';
import {LANES} from '../src/game-state.mjs';
import {terrainCollision,stepVertical,surfaceAt,jumpRunner} from '../src/terrain.js';
import {MAX_JUMP_HEIGHT} from '../src/jump-physics.js';
import {oncomingPlacement} from '../src/traffic.js';
import {createRandomCourse,roadWeightsAt} from '../src/random-course.js';

const player=()=>({height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'});
const worldObjects=(section,distance)=>section.obstacles.map(o=>o.type==='oncoming'
  ?oncomingPlacement(o,section.index*160,distance)
  :{...o,z:3+distance-section.index*160-o.offset});
function driveLane(section,lane,from,to,speed=40,dt=.04){
  const runner=player();let collided=false,peak=0;
  for(let local=from;local<=to+1e-6;local+=speed*dt){
    const objects=worldObjects(section,section.index*160+local);
    if(objects.some(o=>o.type==='barrier'&&o.lane===lane&&3-o.z>=0&&3-o.z<=speed*.18))jumpRunner(runner);
    const sliding=objects.some(o=>o.type==='gate'&&o.lane===lane&&Math.abs(o.z-3)<speed*.5);
    stepVertical(runner,objects,LANES[lane],3,dt);peak=Math.max(peak,runner.height);
    if(objects.some(o=>terrainCollision({x:LANES[lane],height:runner.height,sliding},o)))collided=true;
  }
  return {runner,collided,peak};
}

test('every seed starts with a playable center train and two ground alternatives',()=>{
  for(let seed=0;seed<120;seed++){
    const section=createRandomCourse(seed).next();
    const train=section.obstacles.find(o=>o.type==='train'&&o.lane===1&&o.offset<85);
    assert.ok(train,`empty opening: seed=${seed}`);
    const stair=section.obstacles.find(o=>o.type==='stairs'&&o.trainId===train.trainId);
    assert.ok(stair,`opening train is not climbable: seed=${seed}`);
    assert.ok(stair.offset-stair.length/2>=18&&stair.offset-stair.length/2<=40);
    for(const speed of [16,40]){
      const route=driveLane(section,1,0,train.offset,speed);
      assert.equal(route.collided,false,`opening collision: seed=${seed} speed=${speed}`);
      assert.ok(route.peak>=2.9);
    }
    for(const lane of [0,2])assert.equal(driveLane(section,lane,0,train.offset).collided,false);
  }
});

test('same seed replays the whole map and another seed changes it',()=>{
  const a=createRandomCourse(412),b=createRandomCourse(412),c=createRandomCourse(413);
  const map=Array.from({length:30},()=>a.next());
  assert.deepEqual(map,Array.from({length:30},()=>b.next()));
  assert.notDeepEqual(map,Array.from({length:30},()=>c.next()));
  assert.equal(map[0].entryLane,1);
  assert.ok(new Set(map.map(s=>JSON.stringify(s.obstacles))).size>24);
});

test('physical ground and ramp routes agree with the declared lane count',()=>{
  const kinds=new Set();let mixedThree=0,roofOnly=0;
  for(let seed=30;seed<42;seed++){
    const generator=createRandomCourse(seed);
    for(let index=0;index<100;index++){
      const section=generator.next();
      assert.ok(section.waves?.length>=2,'map is built from separated source-style waves');
      for(const wave of section.waves){
        const actual=[0,1,2].filter(lane=>!driveLane(section,lane,wave.center-52,wave.center).collided);
        assert.deepEqual(actual,wave.routes.map(r=>r.lane).sort(),`route mismatch: seed=${seed} section=${index} wave=${wave.center}`);
        assert.equal(actual.length,wave.openLaneCount);kinds.add(actual.length);
        const roofs=wave.routes.filter(r=>r.surface==='roof');
        for(const route of roofs)assert.ok(driveLane(section,route.lane,wave.center-52,wave.center).peak>=2.9);
        if(actual.length===3&&roofs.length)mixedThree++;
        if(actual.length===1&&roofs.length)roofOnly++;
        const maxRoof=roofs.length?3:0;
        const objects=worldObjects(section,section.index*160+wave.center);
        for(const lane of [0,1,2].filter(l=>!actual.includes(l))){
          assert.ok(objects.some(o=>o.lane===lane&&terrainCollision({x:LANES[lane],height:maxRoof+MAX_JUMP_HEIGHT,sliding:false},o)),`side jump opens a declared closed lane: seed=${seed} section=${index}`);
        }
      }
    }
  }
  assert.deepEqual([...kinds].sort(),[1,2,3]);assert.ok(mixedThree>30&&roofOnly>30);
});

test('narrow wave frequency increases with distance without removing all routes',()=>{
  const early=[0,0,0,0],late=[0,0,0,0];
  for(let seed=0;seed<350;seed++){
    const course=createRandomCourse(seed);let section=course.next();
    assert.ok(section.waves,'waves include their physically reachable routes');
    early[section.waves[1].openLaneCount]++;
    for(let i=1;i<=80;i++)section=course.next();
    late[section.waves[1].openLaneCount]++;
  }
  assert.ok(early[3]>early[2]&&early[2]>early[1]);
  assert.ok(late[1]>early[1]+70&&late[2]>early[2]+15&&late[3]<early[3]-140);
  let previous=roadWeightsAt(0);
  for(let d=2000;d<=12000;d+=2000){
    const current=roadWeightsAt(d);assert.ok(current.one>previous.one&&current.two>previous.two&&current.three<previous.three);
    assert.ok(Math.abs(Object.values(current).reduce((a,b)=>a+b,0)-1)<1e-12);previous=current;
  }
});

test('a runner can follow the reserved routes across waves and section seams at real speeds',()=>{
  for(const speed of [16,40])for(const dt of [1/60,.04])for(let seed=0;seed<6;seed++){
    const course=createRandomCourse(seed),sections=Array.from({length:32},()=>course.next());
    const waves=sections.flatMap(s=>(s.waves??[]).map(w=>({...w,distance:s.index*160+w.center})));
    assert.ok(waves.length>=64);
    const runner=player();let lane=1,x=LANES[1],waveIndex=0;
    for(let distance=0;distance<31*160;distance+=speed*dt){
      while(waveIndex+1<waves.length&&distance>=waves[waveIndex+1].distance-28)waveIndex++;
      const wave=waves[waveIndex];
      assert.ok(Math.abs(wave.safeLane-lane)<=1,'escape does not demand a two-lane teleport');
      if(distance>=wave.distance-28)lane=wave.safeLane;
      x+=(LANES[lane]-x)*(1-Math.exp(-16*dt));
      const section=Math.floor(distance/160);
      const objects=sections.slice(Math.max(0,section-1),section+2).flatMap(s=>worldObjects(s,distance));
      stepVertical(runner,objects,x,3,dt);
      assert.equal(objects.some(o=>terrainCollision({x,height:runner.height,sliding:false},o)),false,`escape collision: seed=${seed} speed=${speed} dt=${dt} distance=${distance}`);
    }
  }
});

test('train waves leave landing and reaction space and never produce long empty sections',()=>{
  const generator=createRandomCourse(89);let previousCenter;
  for(let index=0;index<160;index++){
    const section=generator.next();
    assert.ok(section.obstacles.some(o=>o.type==='train'));
    for(const wave of section.waves??[]){
      const center=index*160+wave.center;
      if(previousCenter!==undefined)assert.ok(center-previousCenter>=64);
      previousCenter=center;
    }
    const trains=section.obstacles.filter(o=>['train','oncoming'].includes(o.type));
    for(const train of trains){
      const stair=section.obstacles.find(o=>o.type==='stairs'&&o.trainId===train.trainId);
      if(stair)assert.ok(Math.abs(stair.offset+stair.length/2-(train.offset-train.length/2))<1e-8);
      for(const other of trains.filter(o=>o!==train&&o.lane===train.lane&&o.offset>train.offset))assert.ok(other.offset-other.length/2-(train.offset+train.length/2)>=30);
    }
  }
});

test('reward trails stay on reachable supports and avoid compulsory ground hazards',()=>{
  let roofTrails=0,traffic=0,shields=0;
  for(let seed=0;seed<10;seed++){
    const generator=createRandomCourse(seed);
    let previous;
    for(let index=0;index<80;index++){
      const section=generator.next();assert.equal(section.tokens.length,30);
      for(let burst=0;burst<6;burst++){
        const coins=section.tokens.slice(burst*5,burst*5+5);
        assert.equal(new Set(coins.map(c=>c.lane)).size,1);
        for(let i=1;i<coins.length;i++)assert.equal(coins[i].offset-coins[i-1].offset,2.5);
        if(coins.every(c=>c.y>3))roofTrails++;
      }
      for(const reward of [...section.tokens,...section.rice,...section.shields]){
        assert.ok(reward.offset>0&&reward.offset<160&&Number.isFinite(reward.y)&&LANES[reward.lane]!==undefined);
        const objects=[...(previous?worldObjects(previous,section.index*160+reward.offset):[]),...worldObjects(section,section.index*160+reward.offset)];
        const support=surfaceAt(objects,LANES[reward.lane]);
        assert.ok(Math.abs(reward.y-support.height-.9)<1e-7,`floating reward: seed=${seed} section=${index} offset=${reward.offset}`);
        const wave=section.waves.find(w=>Math.abs(w.center-reward.offset)<40);
        if(support.height>0)assert.ok(wave.routes.some(r=>r.lane===reward.lane&&r.surface==='roof'),'reward must not sit on an inaccessible roof');
        assert.equal(objects.some(o=>terrainCollision({x:LANES[reward.lane],height:support.height,sliding:false},o)),false,'no obstacle at pickup height');
        assert.ok(!objects.some(o=>o.lane===reward.lane&&['barrier','gate'].includes(o.type)&&Math.abs(o.z-3)<2),'no hazard intersects the pickup window');
      }
      for(const train of section.obstacles.filter(o=>o.type==='oncoming')){
        traffic++;assert.ok(!section.obstacles.some(o=>o.type==='stairs'&&o.trainId===train.trainId));
        assert.ok(section.obstacles.some(o=>o.behindTrainId===train.trainId));
      }
      shields+=section.shields.length;
      previous=section;
    }
  }
  assert.ok(roofTrails>100&&traffic>30&&shields>40);
});

test('prebuilt rear obstacles stay behind moving trains before and after activation',()=>{
  for(let seed=0;seed<12;seed++){
    const generator=createRandomCourse(seed);
    for(let index=0;index<80;index++){
      const section=generator.next(),start=index*160;
      for(const train of section.obstacles.filter(o=>o.type==='oncoming')){
        for(const board of section.obstacles.filter(o=>o.behindTrainId===train.trainId)){
          for(const local of [-160,0,train.activateOffset,train.offset,train.offset+40]){
            const car=oncomingPlacement(train,start,start+local),boardZ=3+local-board.offset;
            const gap=car.z-train.length/2-(boardZ+(board.length??.7)/2);
            assert.ok(gap>3,`rear board intersects train: seed=${seed} section=${index} offset=${local} gap=${gap}`);
          }
        }
      }
    }
  }
});

test('white rice on the new roof trail is actually collectible while climbing',()=>{
  for(let seed=0;seed<30;seed++){
    const section=createRandomCourse(seed).next();const reward=section.rice.find(r=>r.y>3);
    assert.ok(reward,'opening ramp rewards climbing');
    for(const speed of [16,29,40])for(const dt of [1/60,.04]){
      const runner=player();let collected=false;
      for(let offset=0;offset<reward.offset+3;offset+=speed*dt){
        const objects=worldObjects(section,offset);stepVertical(runner,objects,LANES[reward.lane],3,dt);
        assert.equal(objects.some(o=>terrainCollision({x:LANES[reward.lane],height:runner.height,sliding:false},o)),false);
        if(Math.abs(offset-reward.offset)<=.55+speed*dt&&Math.abs(runner.height+.88-reward.y)<.83)collected=true;
      }
      assert.ok(collected,`rice cannot be picked up: seed=${seed} speed=${speed} dt=${dt}`);
    }
  }
});
