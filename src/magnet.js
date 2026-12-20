import {LANES,collectPickup} from './game-state.mjs';

export const MAGNET_RADIUS=14;
const MAGNET_DURATION=10;
export const isRegularPickup=type=>type==='rice'||type==='token'||type==='shield';

export function startMagnet(run){
  if(run.status==='playing')run.magnetUntil=run.time+MAGNET_DURATION;
}

export function magnetTimeRemaining(run){
  if(run.status!=='playing'&&run.status!=='paused')return 0;
  return Math.max(0,Math.min(MAGNET_DURATION,run.magnetUntil-run.time));
}

export function collectMagnetLoot(run,objects,center){
  if(run.status!=='playing'||magnetTimeRemaining(run)===0)return [];
  const nearby=[];
  for(const pickup of objects){
    if(!isRegularPickup(pickup.type))continue;
    const distanceSquared=(LANES[pickup.lane]-center.x)**2+(pickup.y-center.y)**2+(pickup.z-center.z)**2;
    if(distanceSquared<=MAGNET_RADIUS**2)nearby.push({pickup,distanceSquared});
  }
  nearby.sort((a,b)=>a.distanceSquared-b.distanceSquared);
  return nearby.map(item=>item.pickup).filter(pickup=>collectPickup(run,pickup.type));
}
