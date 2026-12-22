/**
 * Adapted from restonuct/ganesan-run, js/main.js:2452-2769.
 * Source commit: dd4914dd249d21ec3422f4fe6a83988b69fc918d
 * Copyright (c) 2026 Amal Mohammed. MIT: public/licenses/ganesan-run-MIT.txt.
 * Port: mesh positions -> course offsets, injectable RNG, trains/stairs,
 * and reachable ground/roof route counts instead of ground-only clearance.
 */
import {APPROACH_SPEED} from './traffic.js';
import {TRAIN_ROOF,STAIR_LENGTH} from './terrain.js';

const LANES=[0,1,2],TRAIN_LENGTH=24,BLOCKING_ROOF=6;
const pick=(values,random)=>values[Math.floor(random()*values.length)];
function shuffled(values,random){
  const result=[...values];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}

// Upstream interval-overlap and moving-headway checks, using forward offsets.
export function isLaneClearForObstacle(obstacles,lane,target,halfLength,minGap=16){
  const min=target-halfLength-minGap,max=target+halfLength+minGap;
  for(const object of obstacles){
    if(object.lane!==lane||object.type==='stairs')continue;
    const half=(object.length??.7)/2;
    if(max>=object.offset-half&&min<=object.offset+half)return false;
    if(object.type==='oncoming'&&Math.abs(object.offset-target)<halfLength+half+28)return false;
  }
  return true;
}

export function getLaneTrainStatusAtOffset(obstacles,lane,target,windowRadius=18){
  for(const object of obstacles){
    if(object.lane!==lane||!['train','oncoming'].includes(object.type))continue;
    if(Math.abs(object.offset-target)<=(object.length/2+windowRadius))return object.hasRamp?'ramp':'solid';
  }
  return 'none';
}

export function spawnGanesanWave({obstacles,center,openLaneCount,entryLane,id,random,opening=false,trafficAllowed=true}){
  const safeLane=opening?1:pick(LANES.filter(lane=>Math.abs(lane-entryLane)<=1),random);
  const otherLanes=shuffled(LANES.filter(lane=>lane!==safeLane),random);
  const blocked=otherLanes.slice(0,3-openLaneCount);
  const open=LANES.filter(lane=>!blocked.includes(lane));
  const ramps=[];
  if(opening||random()<.75)ramps.push(safeLane);
  if(!ramps.length&&open.length>1)ramps.push(pick(open.filter(l=>l!==safeLane),random));
  if(!opening&&open.length===3&&random()<.3)ramps.push(pick(open.filter(l=>!ramps.includes(l)),random));

  const spawnTrain=(lane,variant)=>{
    if(!isLaneClearForObstacle(obstacles,lane,center,TRAIN_LENGTH/2))throw new Error('Train wave overlaps an earlier obstacle');
    const hasRamp=variant==='ramp',moving=variant==='moving';
    const roof=hasRamp?TRAIN_ROOF:BLOCKING_ROOF,trainId=`ganesan-${id}-${lane}`;
    const rearDistance=44;
    obstacles.push({type:moving?'oncoming':'train',lane,offset:center,length:TRAIN_LENGTH,roof,
      paint:Math.floor(random()*6),trainId,hasRamp,...(moving?{approachSpeed:APPROACH_SPEED,activateOffset:center-28,rearDistance}:{})});
    if(hasRamp)obstacles.push({type:'stairs',lane,offset:center-TRAIN_LENGTH/2-STAIR_LENGTH/2,length:STAIR_LENGTH,roof,trainId});
    // Include the pre-activation approach lead, not just the train's tail at
    // encounter time. A board may belong to the next 160m section spatially.
    if(moving){
      obstacles.push({type:random()<.5?'barrier':'gate',lane,offset:center+rearDistance,base:0,behindTrainId:trainId});
    }
  };

  // Upstream Case A/B: solid vehicles never consume the last ground/ramp
  // escape. The wave's quota extends the original one-ramp + one-solid +
  // one-ground formation to three-route and roof-only formations.
  const status=LANES.map(lane=>getLaneTrainStatusAtOffset(obstacles,lane,center));
  if(status.filter(value=>value==='solid').length>=2)blocked.length=0;
  for(const lane of ramps)spawnTrain(lane,'ramp');
  for(const [index,lane] of blocked.entries()){
    // Keep an actual parked train even in the ground-only narrow pattern.
    const moving=trafficAllowed&&(ramps.length||index>0)&&random()<.3;
    spawnTrain(lane,moving?'moving':'static');
  }
  // Upstream hurdle/barricade variety, outside the main vehicle band and
  // outside the reserved route. Pickups will select a different clear trail.
  const optional=open.filter(lane=>lane!==safeLane&&!ramps.includes(lane));
  if(!opening&&optional.length&&random()<.55){
    const lane=pick(optional,random),offset=Math.min(155,center+24);
    if(isLaneClearForObstacle(obstacles,lane,offset,.35,5))obstacles.push({type:random()<.5?'barrier':'gate',lane,offset,base:0});
  }
  return {center,entryLane,safeLane,openLaneCount:open.length,
    routes:open.map(lane=>({lane,surface:ramps.includes(lane)?'roof':'ground'})),
    pattern:blocked.length===2?'narrow':blocked.length?'double-vehicle':'ramp-run'};
}
