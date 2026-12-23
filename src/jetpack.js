import * as THREE from 'three';
import {SEGMENT_LENGTH} from './course.js';
import {LANES} from './game-state.mjs';
import {PLAYER_Z} from './terrain.js';

export const FLIGHT_DISTANCE=500;
const JETPACK_SCALE=.5;
const CRUISE_HEIGHT=9.6;
const smooth=THREE.MathUtils.smoothstep;

// The last 18 metres of every classic segment are clear. Leave enough
// open track to get off the ground and descend at the next clear seam.
export function jetpackSchedule(tunnelEntry,random=Math.random){
  let next=0;
  return section=>{
    if(section.index!==next||section.family!=='classic')return null;
    next+=6+Math.floor(random()*4);
    const offset=SEGMENT_LENGTH-6;
    const distance=section.index*SEGMENT_LENGTH+offset;
    if(distance+FLIGHT_DISTANCE+32>tunnelEntry)return null;
    return {lane:section.entryLane,offset};
  };
}

const paint=new THREE.MeshStandardMaterial({color:'#f2f7ff',roughness:.27,metalness:.32});
const orange=new THREE.MeshStandardMaterial({color:'#ff6522',roughness:.36,metalness:.23});
const metal=new THREE.MeshStandardMaterial({color:'#1c3659',roughness:.31,metalness:.57});
const amber=new THREE.MeshBasicMaterial({color:'#ffbe38',toneMapped:false});
const ice=new THREE.MeshBasicMaterial({color:'#8cfeff',toneMapped:false});
const core=new THREE.MeshBasicMaterial({color:'#fffbd7',toneMapped:false});
const plume=new THREE.MeshBasicMaterial({color:'#34baff',transparent:true,opacity:.65,
  depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
const cylinder=(top,bottom,height)=>new THREE.CylinderGeometry(top,bottom,height,16);
const hull=cylinder(.218,.215,.89),lid=cylinder(.043,.218,.34),collar=cylinder(.234,.234,.097);
const nozzle=cylinder(.14,.224,.23),ring=cylinder(.23,.23,.046);
const box=new THREE.BoxGeometry(),fire=new THREE.ConeGeometry(.168,1,14);
const hoop=new THREE.TorusGeometry(.96,.035,8,40);
function part(parent,geo,material,x,y,z){
  const p=new THREE.Mesh(geo,material);p.position.set(x,y,z);parent.add(p);return p;
}
function engine(parent,x){
  const tank=new THREE.Group();tank.position.x=x;parent.add(tank);
  part(tank,hull,paint,0,0,0);
  part(tank,lid,orange,0,.607,0);
  part(tank,collar,metal,0,.394,0);
  part(tank,ring,amber,0,.30,0);
  part(tank,collar,orange,0,-.37,0);
  part(tank,nozzle,metal,0,-.545,0);
  part(tank,ring,ice,0,-.66,0);
  for(const s of [-1,1]){
    part(tank,box,metal,0,-.008,.213*s).scale.set(.18,.45,.035);
    part(tank,box,ice,0,-.01,.237*s).scale.set(.085,.32,.02);
  }
  const exhaust=new THREE.Group();exhaust.position.y=-.68;tank.add(exhaust);
  const trail=part(exhaust,fire,plume,0,-.61,0);
  trail.rotation.x=Math.PI;trail.scale.set(1.28,1.22,1.28);
  const flame=part(exhaust,fire,core,0,-.35,0);
  flame.rotation.x=Math.PI;flame.scale.set(.77,.72,.77);
  return exhaust;
}

export function makeJetpackPickup(){
  const pickup=new THREE.Group();
  pickup.scale.setScalar(JETPACK_SCALE);
  const motor=new THREE.Group();pickup.add(motor);
  for(const s of [-1,1]){
    engine(motor,s*.275).scale.y=.25;
    part(motor,box,orange,s*.531,-.24,0).scale.set(.13,.37,.14);
  }
  motor.position.y=.125;
  part(motor,box,metal,0,0,0).scale.set(.51,.56,.29);
  part(pickup,hoop,amber,0,0,0);
  for(const s of [-1,1]){
    const arrow=part(pickup,box,core,s*.19,1.27,0);
    arrow.rotation.z=-s*.55;arrow.scale.set(.52,.123,.1);
  }
  return pickup;
}

export function makeFlightGear(){
  const gear=new THREE.Group();
  gear.scale.setScalar(JETPACK_SCALE);
  gear.name='twin-jetpack';
  gear.position.set(0,1.52,-.66);
  part(gear,box,metal,0,0,0).scale.set(1.23,.72,.34);
  part(gear,box,orange,0,0,-.19).scale.set(.77,.59,.16);
  for(const s of [-1,1]){
    const fin=part(gear,box,orange,s*.89,.03,.02);
    fin.rotation.z=s*.24;fin.scale.set(.61,.13,.54);
    part(gear,box,ice,s*1.16,.097,.02).scale.set(.074,.156,.55);
    const arrow=part(gear,box,core,s*.11,.025,-.28);
    arrow.rotation.z=-s*.52;arrow.scale.set(.28,.071,.023);
  }
  const jets=[engine(gear,-.59),engine(gear,.59)];
  return {
    wear(girl){
      gear.position.y=girl.jetpackHeight??1.52;
      girl.body.add(gear);
    },
    clear(){
      const body=gear.parent;
      if(!body)return;
      body.rotation.x=0;
      body.position.set(0,0,0);
      gear.removeFromParent();
    },
    pose(girl,amount){
      // Local +Z faces down the track after the runner's half turn.
      // Rotate about the torso, keeping the pilot and the jets together.
      const angle=amount*Math.PI/2;
      const pivot=1.35;
      girl.body.rotation.x=angle;
      girl.body.position.y=pivot*(1-Math.cos(angle))-.32*amount;
      girl.body.position.z=-pivot*Math.sin(angle);
    },
    burn(t,reduced){
      jets.forEach((jet,i)=>{jet.scale.y=reduced?1.08:1.12+.16*Math.sin(t*32+i*2)+.09*Math.sin(t*53+i);});
    }
  };
}

export function launchFlight(distance,lane){
  const end=distance+FLIGHT_DISTANCE;
  return {start:distance,end,landingIndex:Math.floor(end/SEGMENT_LENGTH),landingLane:lane,
    trailLane:lane,trailIndex:0};
}
export function flightHeight(flight,distance){
  return CRUISE_HEIGHT*smooth(distance-flight.start,0,24)*smooth(flight.end-distance,0,37);
}
export function flightTilt(flight,distance){
  if(!flight)return 0;
  return smooth(distance-flight.start,0,20)*smooth(flight.end-distance,2,32);
}
export function flightSpeed(flight,distance){
  return flight?33*smooth(distance-flight.start,0,34)*smooth(flight.end-distance,0,50):0;
}

// A few short lines at a time keep the sky legible. Each subsequent line
// moves at most one lane over, giving the player time to follow it.
export function airTokens(flight,distance,addToken){
  while(flight.trailIndex<11){
    const n=flight.trailIndex;
    const start=flight.start+38+n*38;
    if(start>distance+106)return;
    if(n>0)flight.trailLane=flight.trailLane===1?(n%4<2?2:0):1;
    for(let i=0;i<6;i++){
      addToken(flight.trailLane,PLAYER_Z+distance-start-i*3,CRUISE_HEIGHT+.88);
    }
    flight.trailIndex++;
  }
}

export function flightStep(flight,runner,distance,x,lane){
  const landed=distance>=flight.end;
  const h=flightHeight(flight,distance);
  Object.assign(runner,{height:h,base:h,velocity:0,grounded:landed,
    surface:landed?'ground':'air',supportHeight:0,supportType:'ground',roofTransfer:null});
  return {lane,x:landed?LANES[lane]:x,support:{height:0},impact:null};
}
