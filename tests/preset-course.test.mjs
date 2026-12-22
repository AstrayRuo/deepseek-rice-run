import assert from 'node:assert/strict';
import test from 'node:test';
import {SEGMENT_LENGTH} from '../src/course.js';
import {COURSE_PRESETS,OPENING_PRESETS} from '../src/course-presets.js';
import {speedAt} from '../src/difficulty.js';
import {LANES} from '../src/game-state.mjs';
import {MAGNET_RADIUS} from '../src/magnet.js';
import {createPresetCourse,createPresetCourseSession} from '../src/preset-course.js';
import {PLAYER_Z,isTrainObstacle,jumpRunner,stepRunnerOnTrack,terrainCollision} from '../src/terrain.js';
import {oncomingPlacement} from '../src/traffic.js';
import {requestRoofLaneChange} from '../src/roof-transfer.js';
import {rollerZ} from '../src/night-hazards.js';

function seeded(seed){
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/2**32;
  };
}

const take=(course,count)=>Array.from({length:count},()=>course.next());
const templateIds=presets=>presets.map(preset=>preset.id).sort();

function footprint(section){
  return JSON.stringify(section.obstacles.filter(obstacle=>obstacle.offset-(obstacle.length??.7)/2<50)
    .map(({type,lane,offset,length,roof,base})=>JSON.stringify({type,lane,offset,length,roof,base})).sort());
}

test('a session visits every distinct opening layout before repeating one',()=>{
  assert.ok(OPENING_PRESETS.length>=12);
  for(const seed of [1,77,105]){
    const start=createPresetCourseSession(seeded(seed));
    let previous;
    for(let round=0;round<3;round++){
      const seen=new Map();
      for(let index=0;index<OPENING_PRESETS.length;index++){
        const course=start();
        const opening=course.next();
        assert.equal(opening.index,0);
        assert.equal(opening.templateId,course.openingId);
        assert.notEqual(opening.templateId,previous);
        seen.set(opening.templateId,footprint(opening));
        previous=opening.templateId;
      }
      assert.deepEqual([...seen.keys()].sort(),templateIds(OPENING_PRESETS));
      assert.equal(new Set(seen.values()).size,OPENING_PRESETS.length);
    }
  }
});

test('a shuffled deck plays each template once and avoids duplicates across deck seams',()=>{
  assert.ok(COURSE_PRESETS.length>=24);
  const size=COURSE_PRESETS.length;
  const before=structuredClone([OPENING_PRESETS,COURSE_PRESETS]);
  const allIds=templateIds([...OPENING_PRESETS,...COURSE_PRESETS]);
  assert.equal(new Set(allIds).size,allIds.length);
  const decks=Array.from({length:10},(_,seed)=>take(createPresetCourse(seeded(seed+450)),size*3+1));
  assert.deepEqual(decks[0],take(createPresetCourse(seeded(450)),size*3+1));
  assert.ok(new Set(decks.map(sections=>sections.slice(1,size+1).map(section=>section.templateId).join(','))).size>1);
  for(const sections of decks){
    for(let start=1;start<sections.length;start+=size){
      assert.deepEqual(templateIds(sections.slice(start,start+size).map(section=>({id:section.templateId}))),templateIds(COURSE_PRESETS));
    }
    const trainIds=new Set();
    for(const [index,section] of sections.entries()){
      assert.equal(section.index,index);
      assert.equal(section.length,SEGMENT_LENGTH);
      if(index>0)assert.notEqual(section.templateId,sections[index-1].templateId);
      const trains=section.obstacles.filter(o=>o.type==='train'||o.type==='oncoming');
      for(const train of trains){
        assert.ok(train.trainId&&!trainIds.has(train.trainId),`duplicate train ID ${train.trainId}`);
        trainIds.add(train.trainId);
      }
      for(const obstacle of section.obstacles){
        if(obstacle.type==='stairs'){
          const roof=trains.find(train=>train.trainId===obstacle.trainId);
          assert.equal(roof?.lane,obstacle.lane);
          assert.equal(obstacle.offset+obstacle.length/2,roof.offset-roof.length/2);
        }
        if(obstacle.behindTrainId){
          assert.ok(trains.some(train=>train.type==='oncoming'&&train.trainId===obstacle.behindTrainId&&train.lane===obstacle.lane));
        }
      }
    }
  }
  assert.deepEqual([OPENING_PRESETS,COURSE_PRESETS],before);
});

function sectionObstacles(section,distance,base){
  const start=base+section.index*SEGMENT_LENGTH;
  return section.obstacles.map(obstacle=>obstacle.type==='oncoming'
    ?oncomingPlacement(obstacle,start,distance)
    :{...obstacle,z:obstacle.type==='roller'?rollerZ(PLAYER_Z+distance-start-obstacle.offset):PLAYER_Z+distance-start-obstacle.offset});
}

test('static hazards leave clearance at both ends and moving trains do not occupy the seams',()=>{
  const sections=OPENING_PRESETS.flatMap(opening=>take(createPresetCourse(()=>.5,opening),1+COURSE_PRESETS.length));
  assert.equal(new Set(sections.map(section=>section.templateId)).size,OPENING_PRESETS.length+COURSE_PRESETS.length);
  const geometries=new Map(sections.map(section=>[
    section.templateId,
    JSON.stringify(section.obstacles.map(({type,offset,length,roof,base})=>JSON.stringify({type,offset,length,roof,base})).sort())
  ]));
  assert.equal(new Set(geometries.values()).size,geometries.size,'layouts differ in more than lane or color');
  let traffic=0;
  for(const section of sections){
    assert.ok([0,1,2].includes(section.entryLane));
    for(const obstacle of section.obstacles){
      if(obstacle.type==='oncoming'){
        traffic++;
        for(const base of [0,24000]){
          const start=base+section.index*SEGMENT_LENGTH;
          const entry=oncomingPlacement(obstacle,start,start+18);
          const exit=oncomingPlacement(obstacle,start,start+SEGMENT_LENGTH-18);
          assert.ok(entry.z+entry.length/2<PLAYER_Z,`traffic enters start of ${section.templateId}`);
          assert.ok(exit.z-exit.length/2>PLAYER_Z,`traffic extends past end of ${section.templateId}`);
        }
      }else{
        const half=(obstacle.length??.7)/2;
        assert.ok(obstacle.offset-half>=22-1e-8,`hazard enters start of ${section.templateId}`);
        assert.ok(obstacle.offset+half<=142+1e-8,`hazard extends past end of ${section.templateId}`);
      }
    }
  }
  assert.ok(traffic>0);
});

test('ramp openings allow climbing from the middle spawn, with two ground-only alternatives',()=>{
  const rampLanes=new Set();
  assert.equal(OPENING_PRESETS.filter(p=>!p.trains.some(t=>t.stairs)).length,2);
  for(const preset of OPENING_PRESETS){
    if(!preset.trains.some(t=>t.stairs))continue;
    const section=createPresetCourse(()=>.5,preset).next();
    const ramp=section.obstacles.filter(o=>o.type==='stairs').sort((a,b)=>a.offset-b.offset)[0];
    assert.ok(ramp,`${preset.id} has an opening ramp`);
    rampLanes.add(ramp.lane);
    for(const dt of [1/60,.04]){
      const runner={height:0,velocity:0,grounded:true,surface:'ground',base:0};
      let x=LANES[1],returnLane=1,climbed=false;
      for(let distance=0;distance<60;distance+=speedAt(distance)*dt){
        const lane=distance<4?1:ramp.lane;
        const intendedX=x+(LANES[lane]-x)*(1-Math.exp(-16*dt));
        const objects=sectionObstacles(section,distance,0);
        const next=stepRunnerOnTrack(runner,objects,{x:intendedX,lane,returnLane,dt});
        assert.equal(next.impact,null,`${preset.id} train collision at ${distance.toFixed(1)}m`);
        assert.ok(!objects.some(o=>!isTrainObstacle(o)&&terrainCollision({x:next.x,height:runner.height},o)),
          `${preset.id} obstacle before its ramp`);
        x=next.x;
        if(Math.abs(x-LANES[lane])<.04)returnLane=lane;
        if(runner.surface==='train'&&runner.height>=3){climbed=true;break;}
      }
      assert.ok(climbed,`${preset.id} roof reached by 60m`);
    }
  }
  assert.deepEqual([...rampLanes].sort(),[0,1,2]);
});

function followSafeLanes(sections,base,dt){
  const runner={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground',roofTransfer:null};
  let x=LANES[1],returnLane=1,progress=0;
  let outerTransitions=0,slideTime=0;
  const handled=new Set();
  const testedSeams=new Set();
  while(progress<sections.length*SEGMENT_LENGTH){
    const index=Math.floor(progress/SEGMENT_LENGTH);
    const current=sections[index],next=sections[index+1];
    const toSeam=SEGMENT_LENGTH-progress%SEGMENT_LENGTH;
    const offset=progress%SEGMENT_LENGTH;
    let lane=current.entryLane;
    for(const [at,target] of current.turns)if(offset>=at)lane=target;
    if(next&&toSeam<=16){
      const outer=Math.abs(lane-next.entryLane)===2;
      if(outer&&!testedSeams.has(index))outerTransitions++;
      testedSeams.add(index);
      lane=outer&&toSeam>4?1:next.entryLane;
    }
    const distance=base+progress;
    const advance=speedAt(distance)*dt;
    const objects=sections.slice(Math.max(0,index-1),index+2).flatMap(section=>sectionObstacles(section,distance,base));
    // A reference player uses the same controls, jump trajectory and slide time as the game.
    slideTime=Math.max(0,slideTime-dt);
    for(const board of current.obstacles){
      if(board.lane!==lane||board.base!==0||handled.has(board))continue;
      const lead=(board.offset-offset)/speedAt(distance);
      if(lead<0||lead>.26)continue;
      handled.add(board);
      if(board.type==='barrier'||board.type==='roller'){
        assert.ok(jumpRunner(runner),`jump unavailable on ${current.templateId} at ${offset}`);
        slideTime=0;
      }else if(board.type==='gate'||board.type==='drone'){
        assert.ok(runner.grounded);
        slideTime=.8;
      }
    }
    const intendedX=x+(LANES[lane]-x)*(1-Math.exp(-16*dt));
    const resolved=stepRunnerOnTrack(runner,objects,{x:intendedX,lane,returnLane,dt});
    const location=`${current.templateId} distance=${distance.toFixed(1)} dt=${dt}`;
    assert.ok(!resolved.impact,`train collision on ${location}`);
    assert.notEqual(runner.surface,'train',`ground route hit a roof on ${location}`);
    x=resolved.x;
    if(Math.abs(x-LANES[lane])<.04)returnLane=lane;
    for(const obstacle of objects){
      if(isTrainObstacle(obstacle))continue;
      const depth=(obstacle.length??.7)/2;
      if(obstacle.z<PLAYER_Z-depth||obstacle.z-advance>PLAYER_Z+depth)continue;
      const sampled=obstacle.z>PLAYER_Z+depth?{...obstacle,z:PLAYER_Z}:obstacle;
      assert.ok(!terrainCollision({x,height:runner.height,sliding:slideTime>0},sampled),`board collision on ${location}`);
    }
    progress+=advance;
  }
  assert.equal(testedSeams.size,sections.length-1);
  return outerTransitions;
}

test('steering, jumping and sliding clear shuffled sections at starting and maximum speed',()=>{
  let outerTransitions=0;
  for(const seed of [31,851,99,408]){
    const sections=take(createPresetCourse(seeded(seed)),33);
    for(const base of [0,24000])for(const dt of [1/60,.04])outerTransitions+=followSafeLanes(sections,base,dt);
  }
  assert.ok(outerTransitions>0,'included seams requiring two adjacent lane changes');
});

test('five-coin trails and the rice rhythm continue across shuffled section seams',()=>{
  const sections=take(createPresetCourse(seeded(41)),49);
  const expectedGaps=[3,4,5];
  let trailCount=0,previousRice=0,riceCount=0;
  for(const section of sections){
    const ordered=[...section.tokens].sort((a,b)=>a.offset-b.offset);
    assert.equal(ordered.length,30);
    const riceOffsets=new Set(section.rice.map(rice=>rice.offset));
    assert.equal(riceOffsets.size,section.rice.length);
    for(let start=0;start<ordered.length;start+=5){
      const first=ordered[start];
      for(let coin=1;coin<5;coin++){
        assert.equal(ordered[start+coin].lane,first.lane);
        assert.equal(ordered[start+coin].offset,first.offset+coin*2.5);
      }
      trailCount++;
      if(!riceOffsets.delete(first.offset+16))continue;
      assert.equal(trailCount-previousRice,expectedGaps[riceCount%expectedGaps.length]);
      previousRice=trailCount;
      riceCount++;
    }
    assert.equal(riceOffsets.size,0,`unmatched rice in ${section.templateId}`);
  }
  assert.ok(riceCount>60);
});

test('shuffled presets maintain five to ten rice rewards between shields',()=>{
  for(let seed=0;seed<40;seed++){
    let riceSinceShield=0,shields=0;
    const course=createPresetCourse(seeded(seed));
    for(let index=0;index<200;index++){
      const section=course.next();
      const start=index*SEGMENT_LENGTH;
      for(const rice of section.rice){
        riceSinceShield++;
        const shield=section.shields.find(item=>item.offset===rice.offset);
        if(!shield)continue;
        assert.ok(riceSinceShield>=5&&riceSinceShield<=10,`${section.templateId}: ${riceSinceShield} rice before shield`);
        assert.notEqual(shield.lane,rice.lane);
        assert.ok(!section.tokens.some(item=>item.lane===shield.lane&&Math.abs(item.offset-shield.offset)<12));
        assert.ok(section.obstacles.filter(o=>o.type==='oncoming'&&o.lane===shield.lane).every(o=>
          Math.abs(oncomingPlacement(o,start,start+shield.offset).z-PLAYER_Z)>o.length/2+12));
        riceSinceShield=0;
        shields++;
      }
    }
    assert.ok(shields>30);
    assert.ok(riceSinceShield<10);
  }
});

test('rare magnets arrive on safe ground just ahead of nearby pickups',()=>{
  const firstIndices=new Set();
  const templates=new Set();
  for(let seed=0;seed<32;seed++){
    const course=createPresetCourse(seeded(seed*5317));
    let last=-1,spawned=0;
    for(let index=0;index<160;index++){
      const section=course.next();
      assert.ok(Array.isArray(section.magnets) && section.magnets.length<=1);
      const [magnet]=section.magnets;
      if(!magnet)continue;
      if(last<0){
        assert.ok(index>=3 && index<=5);
        firstIndices.add(index);
      }else{
        assert.ok(index-last>=5 && index-last<=8);
      }
      last=index;
      spawned++;
      templates.add(section.templateId);
      assert.equal(magnet.lane,section.turns.filter(([at])=>at<=magnet.offset).at(-1)?.[1]??section.entryLane);
      assert.equal(magnet.y,.9);
      assert.ok(magnet.offset>=MAGNET_RADIUS && magnet.offset<=SEGMENT_LENGTH-MAGNET_RADIUS);
      for(const o of section.obstacles.filter(o=>o.lane===magnet.lane)){
        const gap=o.type==='oncoming'?Math.abs(oncomingPlacement(o,index*SEGMENT_LENGTH,index*SEGMENT_LENGTH+magnet.offset).z-PLAYER_Z):Math.abs(o.offset-magnet.offset);
        assert.ok(gap>(o.length??0)/2+6,`magnet blocked by ${o.type} on ${section.templateId}`);
      }
      const pickups=[...section.tokens,...section.rice,...section.shields];
      assert.ok(pickups.every(pickup=>pickup.lane!==magnet.lane || Math.abs(pickup.offset-magnet.offset)>3));
      const reachable=pickups.filter(pickup=>pickup.offset>magnet.offset && Math.hypot(
        LANES[pickup.lane]-LANES[magnet.lane],pickup.y-magnet.y,pickup.offset-magnet.offset)<=MAGNET_RADIUS);
      assert.ok(reachable.length>=4,`${section.templateId} has only ${reachable.length} pickups ahead of its magnet`);
    }
    assert.ok(spawned>=20);
    assert.ok(159-last<8);
  }
  assert.deepEqual([...firstIndices].sort(),[3,4,5]);
  assert.deepEqual([...templates].sort(),templateIds(COURSE_PRESETS));
});

test('every lane needs an action and each trio alternates types of challenge',()=>{
  const sections=take(createPresetCourse(seeded(51)),49);
  for(const s of sections){
    assert.equal(new Set(s.obstacles.map(o=>o.lane)).size,3,s.templateId);
    let lane=s.entryLane;
    for(const [at,next] of s.turns){
      assert.equal(Math.abs(next-lane),1,s.templateId);
      lane=next;
    }
  }
  assert.equal(sections[1].family,'challenge');
  for(let i=1;i<sections.length;i+=3){
    assert.equal(new Set(sections.slice(i,i+3).map(s=>s.family)).size,3);
    assert.notEqual(sections[i].family,sections[i-1].family);
  }
  for(const opening of OPENING_PRESETS){
    const section=createPresetCourse(seeded(27),opening).next();
    for(const dt of [1/60,.04])followSafeLanes([section],0,dt);
  }
});

test('the relay ramp leads to an overlapping roof before the first roof obstacle',()=>{
  const relay=COURSE_PRESETS.find(p=>p.id==='sky-relay');
  const section=createPresetCourse(seeded(4),relay).next();
  for(const base of [0,24000])for(const dt of [1/60,.04]){
    const runner={height:0,velocity:0,grounded:true,surface:'ground',base:0};
    let lane=0,x=LANES[lane],transferred=false;
    for(let d=0;d<128;d+=speedAt(base+d)*dt){
      const objects=sectionObstacles(section,base+d,base);
      if(d>=66&&lane===0){
        assert.equal(runner.surface,'train');
        const request=requestRoofLaneChange(runner,objects,lane,1,PLAYER_Z,speedAt(base+d),x);
        assert.equal(request.lane,1);
        lane=request.lane;
      }
      const intended=x+(LANES[lane]-x)*(1-Math.exp(-16*dt));
      const step=stepRunnerOnTrack(runner,objects,{x:intended,lane,returnLane:0,dt});
      assert.equal(step.impact,null,`collision at ${d}m`);
      x=step.x;
      assert.ok(!objects.some(o=>!isTrainObstacle(o)&&terrainCollision({x,height:runner.height},o)));
      if(d>96&&lane===1&&runner.surface==='train'&&runner.height===3)transferred=true;
    }
    assert.ok(transferred);
  }
});
