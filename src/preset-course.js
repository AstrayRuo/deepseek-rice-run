import {createShieldSchedule,makeCourseRewards,SEGMENT_LENGTH} from './course.js';
import {COURSE_PRESETS,OPENING_PRESETS} from './course-presets.js';
import {LANES} from './game-state.mjs';
import {MAGNET_RADIUS} from './magnet.js';
import {STAIR_LENGTH,TRAIN_ROOF} from './terrain.js';
import {APPROACH_SPEED} from './traffic.js';

const GROUND_PICKUP_HEIGHT = .9;

function placeMagnet({safeLane: lane, trails}, rewards, random) {
  const pickups = [...rewards.tokens, ...rewards.rice, ...rewards.shields];
  // Put the magnet before a trail so a player approaching from behind still
  // has most of that trail within reach as soon as the magnet activates.
  const options = trails.map(([, start]) => start - 4).filter(offset => {
    if (offset < MAGNET_RADIUS || offset > SEGMENT_LENGTH - MAGNET_RADIUS) return false;
    if (pickups.some(pickup => pickup.lane === lane && Math.abs(pickup.offset - offset) <= 3)) return false;
    return pickups.filter(pickup => pickup.offset > offset && Math.hypot(
      LANES[pickup.lane] - LANES[lane], pickup.y - GROUND_PICKUP_HEIGHT, pickup.offset - offset
    ) <= MAGNET_RADIUS).length >= 4;
  });
  const offset = options[Math.floor(random() * options.length)];
  return offset === undefined ? [] : [{ lane, offset, y: GROUND_PICKUP_HEIGHT }];
}

function buildSegment(preset,index,random,shieldSchedule,magnetDue){
  const obstacles=[];
  for(const [trainIndex,train] of preset.trains.entries()){
    const {lane,start,length,roof=TRAIN_ROOF,stairs}=train;
    const trainId=`${index}-parked-${trainIndex}`;
    obstacles.push({type:'train',lane,offset:start+length/2,length,roof,paint:(index+trainIndex)%6,trainId});
    if(stairs){
      obstacles.push({type:'stairs',lane,offset:start-STAIR_LENGTH/2,length:STAIR_LENGTH,roof,trainId});
    }
  }

  for(const board of preset.boards)obstacles.push({...board});
  for(const traffic of preset.traffic??[]){
    const {lane,offset,length=40,activateOffset=45,rear=[]}=traffic;
    const trainId=`traffic-${index}-${lane}`;
    obstacles.push({type:'oncoming',lane,offset,length,roof:3.25,activateOffset,approachSpeed:APPROACH_SPEED,
      paint:(index+4+lane)%6,trainId});
    for(const board of rear)obstacles.push({...board,lane,base:0,behindTrainId:trainId});
  }

  const rewards=makeCourseRewards(index,obstacles,preset.trails,{random,shieldSchedule,flatTokenLane:preset.safeLane});
  const magnets=magnetDue?placeMagnet(preset,rewards,random):[];
  return {index,templateId:preset.id,length:SEGMENT_LENGTH,name:preset.name,safeLane:preset.safeLane,obstacles,...rewards,magnets};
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

export function createPresetCourse(random=Math.random,opening=OPENING_PRESETS[Math.floor(random()*OPENING_PRESETS.length)]){
  const shieldSchedule=createShieldSchedule(random);
  const nextPreset=createPresetPicker(COURSE_PRESETS,random);
  let index=0;
  let nextMagnet=3+Math.floor(random()*3);

  return {
    openingId:opening.id,
    next(){
      const preset=index===0?opening:nextPreset();
      const magnetDue=index===nextMagnet;
      const section=buildSegment(preset,index++,random,shieldSchedule,magnetDue);
      if(magnetDue)nextMagnet+=5+Math.floor(random()*4);
      return section;
    }
  };
}
