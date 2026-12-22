import {LANES} from './game-state.mjs';
import {advanceRoofTransfer,interruptRoofTransferForJump} from './roof-transfer.js';
import {isTrainSurface} from './traffic.js';
import {GRAVITY,JUMP_SPEED} from './jump-physics.js';

export const PLAYER_Z=3;
export const TRAIN_ROOF=3;
export const STAIR_LENGTH=10;
const MAX_STEP=.5;

export function surfaceAt(objects,x,z=PLAYER_Z){
  let best={height:0,type:'ground'};
  const trains=[];
  for(const o of objects){
    if(!isTrainSurface(o)&&o.type!=='stairs')continue;
    const length=o.length??(o.type==='stairs'?STAIR_LENGTH:8);
    if(z<o.z-length/2-1e-6||z>o.z+length/2+1e-6)continue;
    if(isTrainSurface(o))trains.push(o);
    if(Math.abs(x-LANES[o.lane])>.95)continue;
    const roof=o.roof??TRAIN_ROOF;
    const height=o.type==='stairs'?Math.max(0,Math.min(roof,(o.z+length/2-z)/length*roof)):roof;
    if(height>=best.height)best={height,type:isTrainSurface(o)?'train':o.type,object:o};
  }
  // A quick side-step across the narrow seam between parallel roofs stays level.
  // Only adjacent, overlapping, equal-height trains share this support.
  for(let i=0;i<trains.length;i++)for(let j=i+1;j<trains.length;j++){
    const a=trains[i],b=trains[j],roof=a.roof??TRAIN_ROOF;
    if(Math.abs(a.lane-b.lane)!==1||Math.abs(roof-(b.roof??TRAIN_ROOF))>1e-5)continue;
    const left=Math.min(LANES[a.lane],LANES[b.lane]),right=Math.max(LANES[a.lane],LANES[b.lane]);
    if(x>=left&&x<=right&&roof>best.height)best={height:roof,type:'train',object:a};
  }
  return best;
}
export function jumpRunner(player){
  if(interruptRoofTransferForJump(player))return true;
  if(!player.grounded)return false;
  player.velocity=JUMP_SPEED;player.grounded=false;return true;
}
export function stepVertical(player,objects,x,z=PLAYER_Z,dt=1/60){
  const support=surfaceAt(objects,x,z),oldHeight=player.height;
  const previousHeight=player.supportHeight??oldHeight,previousType=player.supportType??player.surface;
  player.supportHeight=support.height;player.supportType=support.type;
  if(advanceRoofTransfer(player,support,dt))return support;
  if(player.grounded&&player.velocity<=0){
    const onStep=support.type==='stairs'||(player.surface==='stairs'&&support.type==='train');
    if(Math.abs(support.height-oldHeight)<1e-5||(onStep&&support.height-oldHeight<=MAX_STEP&&support.height-oldHeight>=-MAX_STEP)){
      player.height=support.height;player.velocity=0;player.grounded=true;player.surface=support.type;player.base=support.height;return support;
    }
    player.grounded=false;
  }
  player.velocity-=GRAVITY*dt;
  const next=oldHeight+player.velocity*dt;
  const rise=support.height-previousHeight;
  const risingStair=previousType==='stairs'&&(support.type==='stairs'||support.type==='train')&&rise>=0&&rise<=MAX_STEP;
  const stairCatch=risingStair&&oldHeight>=previousHeight-1e-6&&next<=support.height;
  const descendingLanding=player.velocity<=0&&oldHeight>=support.height-1e-6&&next<=support.height;
  if(descendingLanding||stairCatch){
    player.height=support.height;player.velocity=0;player.grounded=true;player.surface=support.type;player.base=support.height;
  }else{
    player.height=Math.max(0,next);player.surface='air';
    if(player.height===0){player.grounded=true;player.velocity=0;player.surface='ground';player.base=0;}
  }
  return support;
}
export const isTrainObstacle = obstacle => isTrainSurface(obstacle) || obstacle.type === 'stairs';

export function stepRunnerOnTrack(player,objects,{x,lane,returnLane,dt}) {
  const next = {...player,roofTransfer:player.roofTransfer && {...player.roofTransfer}};
  const support = stepVertical(next,objects,x,PLAYER_Z,dt);
  const contact = (position,height) => objects.find(obstacle =>
    isTrainObstacle(obstacle) && terrainCollision({x:position,height},obstacle));
  const impact = contact(x,next.height);
  if (!impact) {
    Object.assign(player,next);
    return {x,lane,support,impact:null};
  }

  const nearbyLanes = LANES.map((_,index)=>index)
    .filter(index=>index!==returnLane)
    .sort((a,b)=>Math.abs(LANES[a]-x)-Math.abs(LANES[b]-x));
  for (const safeLane of [returnLane,...nearbyLanes]) {
    const safeX = LANES[safeLane];
    const recovered = {...player,roofTransfer:null};
    const floor = stepVertical(recovered,objects,safeX,PLAYER_Z,dt);
    if (contact(safeX,recovered.height)) continue;
    Object.assign(player,recovered);
    return {x:safeX,lane:safeLane,support:floor,impact};
  }

  // Separate upward in the source lane if every lane is blocked at foot level.
  const safeX = LANES[returnLane];
  const floor = surfaceAt(objects,safeX);
  Object.assign(player,{height:floor.height,velocity:0,grounded:true,surface:floor.type,
    base:floor.height,supportHeight:floor.height,supportType:floor.type,roofTransfer:null});
  return {x:safeX,lane:returnLane,support:floor,impact};
}

export function terrainCollision(player,obstacle,z=PLAYER_Z){
  if(Math.abs(player.x-LANES[obstacle.lane])>1.04)return false;
  const length=obstacle.length??(isTrainSurface(obstacle)?8:obstacle.type==='stairs'?STAIR_LENGTH:.7);
  if(Math.abs(obstacle.z-z)>length/2+1e-6)return false;
  const height=player.height;
  if(isTrainSurface(obstacle))return height<(obstacle.roof??TRAIN_ROOF)-.015;
  if(obstacle.type==='stairs'){
    const step=surfaceAt([obstacle],player.x,z);return step.height>height+.5;
  }
  const base=obstacle.base??0;
  if(obstacle.type==='cargo')return height<base+3.28;
  if(obstacle.type==='shutter')return !obstacle.opens||height+2.7>base+3.35;
  if(obstacle.type==='drone')return height<base+3.08&&height+(player.sliding?1.5:2.7)>base+1.93;
  if(obstacle.type==='roller')return height<base+1.44;
  if(obstacle.type==='barrier')return height<base+1.15&&height+2.6>base;
  if(obstacle.type==='gate')return height<base+2.68&&height+(player.sliding?1.5:2.7)>base+2.02;
  return false;
}
