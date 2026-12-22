import {LANES} from './game-state.mjs';
import {isTrainSurface,trainSpeed} from './traffic.js';
import {GRAVITY,MAX_JUMP_HEIGHT,JUMP_TIME} from './jump-physics.js';

// Automatic lateral assists must not reach past a short adjacent roof.
const MIN_TIME=.26,MAX_TIME=Math.min(JUMP_TIME,.65),LANDING_MARGIN=.04,SAFE_RUNWAY=.2;
const MAX_ROOF_STEP=.65,LANE_DAMP=16,TRAIN_HALF_WIDTH=1.04;

function safeArc(objects,fromHeight,toHeight,base,x,toLane,z,speed,duration){
  const targetX=LANES[toLane],endX=targetX+(x-targetX)*Math.exp(-LANE_DAMP*duration);
  let arc=GRAVITY*duration**2/8,clearance=Math.max(base,toHeight);
  for(const o of objects){
    if(!isTrainSurface(o))continue;
    const left=Math.max(Math.min(x,endX),LANES[o.lane]-TRAIN_HALF_WIDTH);
    const right=Math.min(Math.max(x,endX),LANES[o.lane]+TRAIN_HALF_WIDTH);
    if(left>right)continue;
    const half=(o.length??8)/2;
    let enter=0,exit=duration;
    if(Math.abs(x-targetX)>1e-8){
      const at=position=>-Math.log((position-targetX)/(x-targetX))/LANE_DAMP;
      const a=at(left),b=at(right);enter=Math.min(a,b);exit=Math.max(a,b);
    }
    const velocity=trainSpeed(o,speed);
    const start=Math.max(0,enter,(z-o.z-half)/velocity-.01);
    const end=Math.min(duration,exit,(z-o.z+half)/velocity+.01);
    if(start>end)continue;
    clearance=Math.max(clearance,o.roof??3);
    // The trajectory is concave, so clearing both ends of every train's
    // contact interval also clears its entire body during the side-step.
    for(const time of [start,end]){
      const u=time/duration,linear=fromHeight+(toHeight-fromHeight)*u;
      const needed=(o.roof??3)-.005-linear;
      if(needed<=0)continue;
      const weight=4*u*(1-u);if(weight<1e-8)return null;
      arc=Math.max(arc,needed/weight);
    }
  }
  const ceiling=base+MAX_JUMP_HEIGHT-Math.max(fromHeight,toHeight);
  return arc<=ceiling+1e-8?{arc:Math.min(arc,Math.max(0,ceiling)),clearance}:null;
}

export function beginRoofTransfer(player,objects,fromLane,toLane,z,speed,x=LANES[fromLane]){
  if(Math.abs(fromLane-toLane)!==1||!(speed>0))return false;
  const active=player.roofTransfer;
  if(!active&&(!player.grounded||player.surface!=='train'))return false;
  const base=active?.base??player.height;
  const current=objects.find(o=>isTrainSurface(o)&&o.lane===toLane&&Math.abs(o.z-z)<=(o.length??8)/2);
  if(current&&Math.abs((current.roof??3)-base)>MAX_ROOF_STEP)return false;
  const candidates=[];
  for(const o of objects){
    if(!isTrainSurface(o)||o.lane!==toLane||Math.abs((o.roof??3)-base)>MAX_ROOF_STEP)continue;
    const half=(o.length??8)/2;
    const velocity=trainSpeed(o,speed);
    const arrival=(z-o.z-half)/velocity,departure=(z-o.z+half)/velocity;
    const time=Math.max(MIN_TIME,Math.min(MAX_TIME,arrival+LANDING_MARGIN));
    if(arrival>time-.01||departure-time<SAFE_RUNWAY)continue;
    const height=o.roof??3,profile=safeArc(objects,player.height,height,base,x,toLane,z,speed,time);
    if(profile===null)continue;
    candidates.push({time,height,...profile});
  }
  candidates.sort((a,b)=>a.time-b.time);
  const landing=candidates[0];
  if(!landing)return false;
  player.roofTransfer={base,fromHeight:player.height,height:landing.height,toLane,time:0,duration:landing.time,arc:landing.arc,clearance:landing.clearance,jumpRequested:active?.jumpRequested??false};
  player.grounded=false;player.velocity=(landing.height-player.height+4*landing.arc)/landing.time;
  return true;
}

export function requestRoofLaneChange(player,objects,fromLane,toLane,z,speed,x=LANES[fromLane]){
  const risingRoofJump=!player.roofTransfer&&!player.grounded&&player.velocity>0&&player.base>0&&player.supportType==='train';
  if(risingRoofJump&&objects.some(o=>{
    const half=(o.length??8)/2;
    return isTrainSurface(o)&&o.lane===toLane&&(o.roof??3)>player.height+.005&&(o.roof??3)<=player.base+MAX_ROOF_STEP&&o.z-half<=z&&o.z+half+trainSpeed(o,speed)*MIN_TIME>=z;
  })){
    // When jump and lane input arrive in this order, wait a few frames for
    // the existing jump to clear the sidewall rather than cutting through it.
    return {lane:fromLane,pending:toLane};
  }
  if(beginRoofTransfer(player,objects,fromLane,toLane,z,speed,x))return {lane:toLane,pending:null};
  const base=player.roofTransfer?.base??player.height;
  const onRoof=player.roofTransfer||(player.grounded&&player.surface==='train');
  // A deferred request must not turn into an ordinary step through the next
  // taller car. Keep the current lane; jumping allows a fresh airborne move.
  const tallerTrain=onRoof&&objects.some(o=>{
    if(!isTrainSurface(o)||o.lane!==toLane||(o.roof??3)<=base+MAX_ROOF_STEP)return false;
    const half=(o.length??8)/2;
    const velocity=trainSpeed(o,speed);
    const arrival=(z-o.z-half)/velocity,departure=(z-o.z+half)/velocity;
    return arrival<=MAX_TIME&&departure>=0;
  });
  if(tallerTrain)return {lane:fromLane,pending:null};
  const nearbyRoof=objects.some(o=>isTrainSurface(o)&&o.lane===toLane&&Math.abs((o.roof??3)-base)<=MAX_ROOF_STEP&&Math.abs(o.z-z)<=(o.length??8)/2);
  if(onRoof&&nearbyRoof)return {lane:fromLane,pending:toLane};
  return {lane:toLane,pending:null};
}

export function advanceRoofTransfer(player,support,dt){
  const t=player.roofTransfer;if(!t)return false;
  t.time+=dt;const progress=Math.min(1,t.time/t.duration);
  player.height=t.fromHeight+(t.height-t.fromHeight)*progress+4*t.arc*progress*(1-progress);
  player.velocity=(t.height-t.fromHeight+4*t.arc*(1-2*progress))/t.duration;
  player.grounded=false;player.surface='air';player.base=t.base;
  if(progress===1){
    player.roofTransfer=null;
    if(support.type==='train'&&Math.abs(support.height-t.height)<.01){
      player.height=support.height;player.velocity=0;player.grounded=true;player.surface='train';player.base=support.height;
    }
  }
  return true;
}

export function interruptRoofTransferForJump(player){
  const t=player.roofTransfer;if(!t||t.jumpRequested)return false;
  const ceiling=t.base+MAX_JUMP_HEIGHT,remaining=Math.max(0,ceiling-player.height);
  if(player.height<t.clearance&&t.time<t.duration){
    // Boost the remaining safe arc continuously instead of replacing its
    // early lift with slower gravity before the higher sidewall is cleared.
    // This is the largest arc between these endpoints within the jump ceiling.
    t.fromHeight=player.height;t.duration-=t.time;t.time=0;t.jumpRequested=true;
    t.arc=(Math.sqrt(remaining)+Math.sqrt(Math.max(0,ceiling-t.height)))**2/4;
    player.velocity=(t.height-player.height+4*t.arc)/t.duration;player.grounded=false;
    return true;
  }
  player.roofTransfer=null;player.velocity=Math.sqrt(2*GRAVITY*remaining);player.grounded=false;
  return true;
}
