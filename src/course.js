import {TRAIN_ROOF,STAIR_LENGTH,PLAYER_Z} from './terrain.js';
import {oncomingPlacement,APPROACH_SPEED} from './traffic.js';

export const SEGMENT_LENGTH=160;
export const COURSE_NAMES=['车顶接力','错位飞跃','高低穿行'];
const shieldGap=random=>5+Math.floor(Math.min(.999999,Math.max(0,random()))*6);
export const createShieldSchedule=(random=Math.random)=>({remaining:shieldGap(random)});
export function makeCourseSegment(index,random=Math.random,shieldSchedule){
  const hasTraffic=index>0&&index%3===0;
  const doubleTraffic=hasTraffic&&index%6===3;
  const tripleRow=!hasTraffic&&index%4===3;
  // Keep one adjacent ground escape beside the approaching center train.
  const mainLane=index===0||doubleTraffic?1:hasTraffic?(random()<.5?0:2):Math.floor(random()*3);
  const sideLane=doubleTraffic?0:hasTraffic?1:(mainLane+(index%2?1:2))%3;
  const groundLane=doubleTraffic?1:[0,1,2].find(l=>l!==mainLane&&l!==sideLane);
  const type=index%3,obstacles=[];
  const sideStairs=type!==1;
  let trainIndex=0;
  function train(lane,start,length,roof=TRAIN_ROOF,stairs=false){
    const trainId=`${index}-parked-${trainIndex}`;
    obstacles.push({type:'train',lane,offset:start+length/2,length,roof,paint:(index+trainIndex++)%6,trainId});
    if(stairs){
      obstacles.push({type:'stairs',lane,offset:start-STAIR_LENGTH/2,length:STAIR_LENGTH,roof,trainId});
    }
  }
  function obstacle(kind,lane,offset,base=0){obstacles.push({type:kind,lane,offset,base});}
  if(doubleTraffic){
    // A ground-only center corridor remains clear while the outer trains pass.
  }else if(type===0){
    train(mainLane,44,28,3,true);train(mainLane,78,30,3);train(mainLane,114,36,3);
    if(!hasTraffic)train(sideLane,61,53,3,sideStairs);
    // Allow the longer jump to land and a second takeoff at 40 m/s.
    obstacle('barrier',mainLane,149,3);if(!hasTraffic)obstacle('barrier',sideLane,94,3);
  }else if(type===1){
    train(mainLane,34,24,3,true);train(mainLane,64,26,3);train(mainLane,96,38,3);
    if(!hasTraffic)train(sideLane,54,60,3,sideStairs);
    obstacle('barrier',mainLane,130,3);if(!hasTraffic)obstacle('gate',sideLane,90,3);
  }else{
    train(mainLane,37,32,3,true);train(mainLane,75,38,3.6);train(mainLane,119,24,3);
    if(!hasTraffic)train(sideLane,58,68,3,sideStairs);
    obstacle('gate',mainLane,101,3.6);if(!hasTraffic)obstacle('barrier',sideLane,89,3);
  }
  if(tripleRow)train(groundLane,61,42,3,false);
  obstacle('barrier',groundLane,52);if(!tripleRow&&!doubleTraffic)obstacle('gate',groundLane,86);obstacle('barrier',groundLane,124);
  if(hasTraffic){
    for(const lane of doubleTraffic?[0,2]:[sideLane]){
      const trainId=`traffic-${index}-${lane}`;
      const offset=doubleTraffic?93:80;
      const rearBoards=doubleTraffic?[['gate',160]]:[[index%8===0?'barrier':'gate',138],[index%8===0?'gate':'barrier',158]];
      obstacles.push({type:'oncoming',lane,offset,length:40,roof:3.25,approachSpeed:APPROACH_SPEED,activateOffset:45,
        rearDistance:rearBoards[0][1]-offset,paint:(index+4+lane)%6,trainId});
      for(const [kind,offset] of rearBoards)obstacles.push({type:kind,lane,offset,base:0,behindTrainId:trainId});
    }
  }
  if(index>1)obstacle('gate',mainLane,17);

  const sideRoute=!hasTraffic&&Math.abs(mainLane-sideLane)===1?sideLane:mainLane;
  const firstOuter=index%12===3?0:2;
  const bursts=doubleTraffic?[[firstOuter,8],[1,35],[2-firstOuter,55],[1,82],[1,108],[1,137]]:
    hasTraffic?[[mainLane,8],[mainLane,35],[groundLane,59],[groundLane,82],[mainLane,108],[groundLane,137]]:
    index%2?[[groundLane,8],[mainLane,35],[sideRoute,59],[groundLane,82],[mainLane,108],[groundLane,137]]:
    [[mainLane,8],[mainLane,35],[groundLane,59],[mainLane,82],[groundLane,108],[groundLane,137]];
  const rewards=makeCourseRewards(index,obstacles,bursts,{
    random,shieldSchedule,flatTokenLane:tripleRow?undefined:groundLane,
    riceCarrier:hasTraffic&&!doubleTraffic?obstacles.find(o=>o.type==='oncoming'):undefined
  });
  return {length:SEGMENT_LENGTH,mainLane,groundLane,doubleTraffic,name:index===0?'登车练习':doubleTraffic?'双列会车':COURSE_NAMES[type],obstacles,...rewards};
}

export function makeCourseRewards(index,obstacles,bursts,{random=Math.random,shieldSchedule,flatTokenLane,riceCarrier}={}){
  const rice=[],tokens=[],shields=[];
  function riceHeight(lane,d){
    let support=0;
    for(const o of obstacles){
      if(o.lane!==lane||(o.type!=='train'&&o.type!=='stairs'))continue;
      const start=o.offset-o.length/2,end=o.offset+o.length/2;
      if(d<start||d>end)continue;
      support=Math.max(support,o.type==='train'?o.roof:o.roof*(d-start)/o.length);
    }
    let y=support+.9;
    if(!support){
      const trains=obstacles.filter(o=>o.type==='train'&&o.lane===lane);
      const before=trains.filter(o=>o.offset+o.length/2<d).sort((a,b)=>b.offset-a.offset)[0];
      const after=trains.filter(o=>o.offset-o.length/2>d).sort((a,b)=>a.offset-b.offset)[0];
      if(before&&after&&after.offset-after.length/2-(before.offset+before.length/2)<=12)y=Math.max(before.roof,after.roof)+2;
    }
    for(const o of obstacles)if(o.type==='barrier'&&o.lane===lane&&d>o.offset&&d-o.offset<10)y=Math.max(y,(o.base??0)+2.2);
    return y;
  }
  // Five coins form a short trail; one rice reward follows 3, then 4, then
  // 5 trails. Global trail indices keep the rhythm across course boundaries.
  for(const [burst,[lane,start]] of bursts.entries()){
    for(let i=0;i<5;i++){
      const offset=start+i*2.5;tokens.push({lane,offset,y:lane===flatTokenLane?.9:riceHeight(lane,offset)});
    }
    if([2,6,11].includes((index*bursts.length+burst)%12)){
      const offset=start+16;rice.push({lane,offset,y:riceHeight(lane,offset)});
    }
  }
  if(riceCarrier){
    const reward=rice.find(r=>r.offset===75),car=riceCarrier;
    if(reward){
      const placement=oncomingPlacement(car,index*SEGMENT_LENGTH,index*SEGMENT_LENGTH+reward.offset);
      reward.carrierId=car.trainId;reward.carrierOffset=PLAYER_Z-placement.z;
      reward.lane=car.lane;reward.y=car.roof+.9;
    }
  }
  if(shieldSchedule)for(const reward of rice){
    shieldSchedule.remaining--;
    if(shieldSchedule.remaining>0)continue;
    const lanes=[0,1,2].filter(lane=>
      ![...rice,...tokens].some(o=>o.lane===lane&&Math.abs(o.offset-reward.offset)<12)&&
      !obstacles.some(o=>o.lane===lane&&
        (o.type==='oncoming'?Math.abs(oncomingPlacement(o,index*SEGMENT_LENGTH,index*SEGMENT_LENGTH+reward.offset).z-PLAYER_Z)<=o.length/2+12:
          ['barrier','gate','drone','roller','cargo','shutter'].includes(o.type)&&Math.abs(o.offset-reward.offset)<6))
    );
    lanes.sort((a,b)=>Math.abs(b-reward.lane)-Math.abs(a-reward.lane));
    if(lanes.length){
      const lane=lanes[0];shields.push({lane,offset:reward.offset,y:riceHeight(lane,reward.offset)});
      shieldSchedule.remaining=shieldGap(random);
    }
  }
  return {rice,tokens,shields};
}
