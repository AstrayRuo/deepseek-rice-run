import {speedAt,travelTime} from './difficulty.js';

export const APPROACH_SPEED=13;
export const isTrainSurface=o=>o.type==='train'||o.type==='oncoming';
export const trainSpeed=(o,worldSpeed)=>worldSpeed+(o.type==='oncoming'&&o.movingActive!==false?(o.currentSpeed??o.approachSpeed??APPROACH_SPEED):0);

// Start cruising well before contact. Ease into full speed between 1.4 and
// 0.8 seconds before the planned centre crossing, keeping the rear clear.
const WARNING=3.5,FULL=.8,RAMP=.6;
function remaining(car,distance){
  const at=car.encounterDistance;
  return distance>at?-travelTime(at,distance):travelTime(Math.max(distance,car.activateDistance),at);
}
function approach(car,distance){
  const t=remaining(car,distance);
  const full=car.approachSpeed??APPROACH_SPEED;
  const cruise=car.cruiseSpeed??full;
  const blend=Math.min(1,Math.max(0,(t-FULL)/RAMP));
  const lead=full*t-(full-cruise)*(blend*blend*RAMP/2+Math.max(0,t-FULL-RAMP));
  return {lead,speed:full+(cruise-full)*blend};
}

export function oncomingZ(car,distance,playerZ=3){
  return playerZ+distance-car.encounterDistance-approach(car,distance).lead;
}
export function oncomingPlacement(def,sectionStart,distance){
  const encounterDistance=sectionStart+def.offset;
  const activateDistance=Math.max(0,encounterDistance-speedAt(encounterDistance)*WARNING);
  const duration=travelTime(activateDistance,encounterDistance);
  const full=def.approachSpeed??APPROACH_SPEED;
  const maxLead=(def.rearDistance??Infinity)-(def.length??40)/2-4;
  const fastTime=FULL+RAMP/2;
  const cruiseSpeed=Math.max(0,Math.min(full*.48,(maxLead-full*fastTime)/Math.max(.01,duration-fastTime)));
  const car={...def,activateDistance,encounterDistance,cruiseSpeed};
  updateOncoming(car,distance);
  return car;
}
export function updateOncoming(car,distance){
  const {lead,speed}=approach(car,distance);
  car.z=3+distance-car.encounterDistance-lead;
  car.movingActive=distance>=car.activateDistance;
  car.currentSpeed=car.movingActive?speed:0;
  car.passedPlayer=trafficPassed(car);
}
export function carriedPickupPosition(pickup,carrier,distance){
  const z=distance===undefined?carrier.z:oncomingZ(carrier,distance);
  return {lane:carrier.lane,z:z+(pickup.carrierOffset??0),y:(carrier.roof??3.25)+.9};
}
export const trafficPassed=(car,playerZ=3)=>car.z-(car.length??40)/2>playerZ+5;
