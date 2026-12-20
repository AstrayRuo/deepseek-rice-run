import {travelTime} from './difficulty.js';

export const APPROACH_SPEED=13;
export const isTrainSurface=o=>o.type==='train'||o.type==='oncoming';
export const trainSpeed=(o,worldSpeed)=>worldSpeed+(o.type==='oncoming'&&o.movingActive!==false?(o.approachSpeed??APPROACH_SPEED):0);

export function oncomingZ(car,distance,playerZ=3){
  const lead=(car.approachSpeed??APPROACH_SPEED)*travelTime(car.activateDistance,car.encounterDistance);
  const moved=(car.approachSpeed??APPROACH_SPEED)*travelTime(car.activateDistance,distance);
  return playerZ+distance-car.encounterDistance-lead+moved;
}
export function oncomingPlacement(def,sectionStart,distance){
  const car={...def,activateDistance:sectionStart+(def.activateOffset??45),encounterDistance:sectionStart+def.offset};
  car.z=oncomingZ(car,distance);car.movingActive=distance>=car.activateDistance;
  car.passedPlayer=trafficPassed(car);
  return car;
}
export function carriedPickupPosition(pickup,carrier,distance){
  const z=distance===undefined?carrier.z:oncomingZ(carrier,distance);
  return {lane:carrier.lane,z:z+(pickup.carrierOffset??0),y:(carrier.roof??3.25)+.9};
}
export const trafficPassed=(car,playerZ=3)=>car.z-(car.length??40)/2>playerZ+5;
