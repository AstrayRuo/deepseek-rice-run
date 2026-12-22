import {createShieldSchedule,makeCourseRewards,SEGMENT_LENGTH} from './course.js';
import {COURSE_PRESETS,OPENING_PRESETS} from './course-presets.js';
import {COURSE_PRESETS as CLASSIC_ROUTES,OPENING_PRESETS as CLASSIC_OPENINGS} from './classic-presets.js';
import {LANES} from './game-state.mjs';
import {MAGNET_RADIUS} from './magnet.js';
import {PLAYER_Z,STAIR_LENGTH,TRAIN_ROOF} from './terrain.js';
import {speedAt} from './difficulty.js';
import {GRAVITY,JUMP_SPEED} from './jump-physics.js';
import {APPROACH_SPEED,oncomingPlacement} from './traffic.js';

const GROUND_PICKUP_HEIGHT = .9;
export const NEON_DISTANCE=5000;
// Do not replace a partially played layout. The first new pattern starts at 5120 m.
export const FIRST_NEON_SEGMENT=Math.ceil(NEON_DISTANCE/SEGMENT_LENGTH);
const opposite={gate:'barrier',barrier:'gate',roller:'drone',drone:'roller'};

function placeMagnet({entryLane,turns=[],trails}, rewards, obstacles, index, random) {
  const pickups = [...rewards.tokens, ...rewards.rice, ...rewards.shields];
  // Put the magnet before a trail so a player approaching from behind still
  // has most of that trail within reach as soon as the magnet activates.
  const options = trails.map(([, start]) => {
    const offset=start-4;
    const lane=turns.filter(([at])=>at<=offset).at(-1)?.[1]??entryLane;
    return {lane,offset,y:GROUND_PICKUP_HEIGHT};
  }).filter(({lane,offset}) => {
    if(turns.some(([at])=>Math.abs(at-offset)<6))return false;
    if(obstacles.some(o=>{
      if(o.lane!==lane)return false;
      const start=index*SEGMENT_LENGTH;
      const gap=o.type==='oncoming'?Math.abs(oncomingPlacement(o,start,start+offset).z-PLAYER_Z):Math.abs(o.offset-offset);
      return gap<=(o.length??0)/2+6;
    }))return false;
    if (offset < MAGNET_RADIUS || offset > SEGMENT_LENGTH - MAGNET_RADIUS) return false;
    if (pickups.some(pickup => pickup.lane === lane && Math.abs(pickup.offset - offset) <= 3)) return false;
    return pickups.filter(pickup => pickup.offset > offset && Math.hypot(
      LANES[pickup.lane] - LANES[lane], pickup.y - GROUND_PICKUP_HEIGHT, pickup.offset - offset
    ) <= MAGNET_RADIUS).length >= 4;
  });
  return options.length?[options[Math.floor(random()*options.length)]]:[];
}

// Shape the pickups over a hurdle to match an actual jump at this speed.
function guideJumps(rewards,obstacles,index){
  for(const o of obstacles){
    if(o.type!=='barrier'&&o.type!=='roller')continue;
    const speed=speedAt(index*SEGMENT_LENGTH+o.offset);
    for(const item of [...rewards.tokens,...rewards.rice]){
      if(item.lane!==o.lane)continue;
      const t=JUMP_SPEED/GRAVITY+(item.offset-o.offset)/speed;
      const rise=JUMP_SPEED*t-GRAVITY*t*t/2;
      if(rise>0)item.y=o.base+GROUND_PICKUP_HEIGHT+rise;
    }
  }
}

function buildSegment(preset,index,random,shieldSchedule,magnetDue){
  const classic=preset.safeLane!==undefined;
  const entryLane=classic?preset.safeLane:preset.entryLane;
  const obstacles=[];
  for(const [trainIndex,train] of preset.trains.entries()){
    const {lane,start,length,roof=TRAIN_ROOF,stairs}=train;
    const trainId=`${index}-parked-${trainIndex}`;
    obstacles.push({type:'train',lane,offset:start+length/2,length,roof,paint:(index+trainIndex)%6,trainId});
    if(stairs){
      obstacles.push({type:'stairs',lane,offset:start-STAIR_LENGTH/2,length:STAIR_LENGTH,roof,trainId});
    }
  }

  // Reverse a whole jump/roll sequence together, preserving the split in each row.
  const reverse=!classic&&random()<.5;
  for(const board of preset.boards){
    if(classic){obstacles.push({...board});continue;}
    const switchable=preset.family==='challenge'||!preset.trains.length||board.lane===preset.entryLane;
    let type=reverse&&switchable?opposite[board.type]??board.type:board.type;
    // Only vary open ground. Moving hazards must not intersect a ramp or a train.
    if(!preset.turns&&board.lane===preset.entryLane&&!board.base&&random()<.38){
      if(type==='gate')type='drone';
      else if(type==='barrier')type='roller';
    }
    const hazard={...board,type};
    if(type==='drone'||type==='roller')hazard.length=type==='roller'?1.45:1.04;
    obstacles.push(hazard);
  }
  for(const traffic of preset.traffic??[]){
    const {lane,offset,length=40,activateOffset=45,rear=[]}=traffic;
    const trainId=`traffic-${index}-${lane}`;
    obstacles.push({type:'oncoming',lane,offset,length,roof:3.25,activateOffset,approachSpeed:APPROACH_SPEED,
      rearDistance:Math.min(SEGMENT_LENGTH,...rear.map(o=>o.offset))-offset,
      paint:(index+4+lane)%6,trainId});
    for(const board of rear)obstacles.push({...board,lane,base:0,behindTrainId:trainId});
  }

  const rewards=makeCourseRewards(index,obstacles,preset.trails,{random,shieldSchedule,flatTokenLane:entryLane});
  if(!classic)guideJumps(rewards,obstacles,index);
  const magnets=magnetDue?placeMagnet({...preset,entryLane},rewards,obstacles,index,random):[];
  const section={index,templateId:preset.id,length:SEGMENT_LENGTH,name:preset.name,
    family:classic?'classic':preset.family??'opening',entryLane,turns:preset.turns??[],obstacles,...rewards,magnets};
  if(!classic&&index>0&&random()<.5){
    section.entryLane=2-section.entryLane;
    section.turns=section.turns.map(([at,lane])=>[at,2-lane]);
    for(const item of [...obstacles,...section.rice,...section.tokens,...section.shields,...magnets]){
      item.lane=2-item.lane;
    }
  }
  return section;
}

function createPresetPicker(presets,random){
  let deck=[];
  let lastId;

  return ()=>{
    if(!deck.length){
      deck=presets.slice();
      for(let end=deck.length-1;end>0;end--){
        const pick=Math.floor(random()*(end+1));
        [deck[end],deck[pick]]=[deck[pick],deck[end]];
      }
      if(deck.at(-1).id===lastId){
        const end=deck.length-1;
        const pick=Math.floor(random()*end);
        [deck[end],deck[pick]]=[deck[pick],deck[end]];
      }
    }
    const preset=deck.pop();
    lastId=preset.id;
    return preset;
  };
}

export function createPresetCourseSession(random=Math.random){
  const nextOpening=createPresetPicker(OPENING_PRESETS,random);
  return ()=>createPresetCourse(random,nextOpening());
}

export function createRunCourseSession(random=Math.random){
  const nextOpening=createPresetPicker(CLASSIC_OPENINGS,random);
  return ()=>createPresetCourse(random,nextOpening(),FIRST_NEON_SEGMENT);
}

export function createPresetCourse(random=Math.random,opening=OPENING_PRESETS[Math.floor(random()*OPENING_PRESETS.length)],classicCount=0){
  const shieldSchedule=createShieldSchedule(random);
  const nextDay=createPresetPicker(CLASSIC_ROUTES,random);
  const families=['challenge','roof','mixed'].map(name=>
    createPresetPicker(COURSE_PRESETS.filter(p=>p.family===name),random));
  let order=[],previous;
  function nextPreset(){
    // Start with a challenge. After that, shuffle each trio without a repeated family at its seam.
    if(!order.length){
      const first=previous===undefined?0:(previous+1+Math.floor(random()*2))%3;
      order=[0,1,2].filter(i=>i!==first);
      if(random()<.5)order.reverse();
      order.push(first);
    }
    previous=order.pop();
    return families[previous]();
  }
  let index=0;
  let nextMagnet=3+Math.floor(random()*3);

  return {
    openingId:opening.id,
    next(){
      const preset=index===0?opening:index<classicCount?nextDay():nextPreset();
      const magnetDue=index===nextMagnet;
      const section=buildSegment(preset,index++,random,shieldSchedule,magnetDue);
      if(magnetDue)nextMagnet+=5+Math.floor(random()*4);
      return section;
    }
  };
}
