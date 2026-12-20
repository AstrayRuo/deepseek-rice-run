import {SEGMENT_LENGTH,createShieldSchedule} from './course.js';
import {spawnGanesanWave} from './ganesan-spawner.js';
import {oncomingPlacement} from './traffic.js';
import {PLAYER_Z} from './terrain.js';

const LANES=[0,1,2],WAVE_CENTERS=[56,136],TRAIL_STARTS=[8,35,49,82,115,129];
const pick=(values,random)=>values[Math.floor(random()*values.length)];

export function roadWeightsAt(distance){
  const progress=Math.min(6,Math.floor(Math.max(0,distance)/2000))/6;
  return {three:.65-.60*progress,two:.30+.15*progress,one:.05+.45*progress};
}
function seededRandom(seed){
  let state=seed>>>0;
  return ()=>{
    state=(state+0x6d2b79f5)>>>0;
    let value=Math.imul(state^(state>>>15),state|1);
    value^=value+Math.imul(value^(value>>>7),value|61);
    return ((value^(value>>>14))>>>0)/4294967296;
  };
}
function staticHeight(obstacles,lane,offset){
  let height=0;
  for(const object of obstacles){
    if(object.lane!==lane||!['train','stairs'].includes(object.type))continue;
    const front=object.offset-object.length/2,back=object.offset+object.length/2;
    if(offset<front||offset>back)continue;
    height=Math.max(height,object.type==='stairs'?object.roof*(offset-front)/object.length:object.roof);
  }
  return height;
}
function pickupLaneIsClear(obstacles,lane,start,end,sectionDistance){
  const laneEntry=(start<80?WAVE_CENTERS[0]:WAVE_CENTERS[1])-28;
  if(obstacles.some(o=>o.lane===lane&&['barrier','gate'].includes(o.type)&&o.offset>=start-28&&o.offset<=end+15&&
    // Enter the next wave's lane after the earlier rear board has passed;
    // allow six metres to settle the lane switch before the trail starts.
    !(o.behindTrainId&&o.offset<laneEntry&&start>=laneEntry+6)))return false;
  for(let offset=start;offset<=end;offset+=.5){
    if(staticHeight(obstacles,lane,offset)>3)return false;
    if(obstacles.some(o=>o.type==='oncoming'&&o.lane===lane&&Math.abs(oncomingPlacement(o,sectionDistance,sectionDistance+offset).z-PLAYER_Z)<=o.length/2+1))return false;
  }
  return true;
}

// Streaming adapter for the ganesan spawner. World meshes, runner physics,
// controls, music and records keep their existing implementation.
export function createRandomCourse(seed=Math.floor(Math.random()*4294967296)){
  if(!Number.isSafeInteger(seed))throw new TypeError('Course seed must be an integer');
  seed=seed>>>0;
  const random=seededRandom(seed),shieldSchedule=createShieldSchedule(random);
  let index=0,previousLane=1,recentObstacles=[];
  return {seed,next(){
    const section=index++,distance=section*SEGMENT_LENGTH,entryLane=previousLane;
    const obstacles=[],waves=[],tokens=[],rice=[],shields=[];
    const clearanceObjects=[...recentObstacles];
    for(const [waveIndex,center] of WAVE_CENTERS.entries()){
      const opening=section===0&&waveIndex===0;
      const weights=roadWeightsAt(distance+center),draw=random();
      const openLaneCount=opening?3:draw<weights.three?3:draw<weights.three+weights.two?2:1;
      const firstNew=clearanceObjects.length;
      const wave=spawnGanesanWave({obstacles:clearanceObjects,center,openLaneCount,entryLane:previousLane,
        id:`${section}-${waveIndex}`,random,opening,trafficAllowed:section>0});
      obstacles.push(...clearanceObjects.slice(firstNew));
      previousLane=wave.safeLane;waves.push(wave);
    }
    for(const [burst,start] of TRAIL_STARTS.entries()){
      const available=LANES.filter(lane=>pickupLaneIsClear(clearanceObjects,lane,start,start+16,distance));
      const wave=waves[burst<3?0:1];
      const roof=available.filter(lane=>wave.routes.some(r=>r.lane===lane&&r.surface==='roof')&&staticHeight(obstacles,lane,start)>0);
      const desired=burst===0?entryLane:burst===3?waves[0].safeLane:null;
      const lane=desired!==null&&available.includes(desired)?desired:roof.length?pick(roof,random):pick(available,random);
      if(lane===undefined)throw new Error(`No clear collectible trail: seed=${seed} section=${section} offset=${start}`);
      for(let coin=0;coin<5;coin++){
        const offset=start+coin*2.5;
        tokens.push({lane,offset,y:staticHeight(obstacles,lane,offset)+.9});
      }
      if([2,6,11].includes((section*6+burst)%12)){
        const offset=start+16;rice.push({lane,offset,y:staticHeight(obstacles,lane,offset)+.9});
      }
    }
    for(const reward of rice){
      shieldSchedule.remaining--;
      if(shieldSchedule.remaining>0)continue;
      const available=LANES.filter(lane=>pickupLaneIsClear(clearanceObjects,lane,reward.offset,reward.offset,distance)&&
        ![...tokens,...rice].some(o=>o.lane===lane&&Math.abs(o.offset-reward.offset)<12));
      if(available.length){
        const lane=pick(available,random);shields.push({lane,offset:reward.offset,y:staticHeight(obstacles,lane,reward.offset)+.9});
        shieldSchedule.remaining=createShieldSchedule(random).remaining;
      }
    }
    recentObstacles=obstacles.map(o=>({...o,offset:o.offset-SEGMENT_LENGTH,...(o.type==='oncoming'?{activateOffset:o.activateOffset-SEGMENT_LENGTH}:{})}));
    return {index:section,length:SEGMENT_LENGTH,entryLane,safeLane:previousLane,
      roadCenter:waves[0].center,openLaneCount:waves[0].openLaneCount,waves,
      obstacles,tokens,rice,shields};
  }};
}
