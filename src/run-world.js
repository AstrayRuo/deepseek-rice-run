import * as THREE from 'three';
import {setupLighting} from './lighting.js';
import {buildClassicCity} from './classic-environment.js';
import {buildCity} from './environment.js';
import {classicObstacle} from './classic-obstacles.js';
import {obstacleModel} from './models.js';
import {tokenCoin} from './token-coin.js';
import {NEON_DISTANCE} from './preset-course.js';
import {SEGMENT_LENGTH} from './course.js';
import {PLAYER_Z} from './terrain.js';
import {residentialSky} from './residential-sky.js';

export const TUNNEL_ENTRY=NEON_DISTANCE-SEGMENT_LENGTH;
const NIGHT_SKY_START=TUNNEL_ENTRY+26;

function clipTrack(group,plane){
  group.traverse(o=>{
    if(!o.isMesh)return;
    o.material.clippingPlanes=[plane];
    o.material.clipShadows=true;
  });
}

export function changeToNeon(objects){
  for(const o of objects){
    let next;
    if(o.type==='token')next=tokenCoin(true);
    else if(['train','stairs','oncoming','gate','barrier'].includes(o.type)){
      next=obstacleModel(o.type,0,o);
    }else continue;
    const old=o.mesh;
    next.position.copy(old.position);
    next.quaternion.copy(old.quaternion);
    next.visible=old.visible;
    // Each style sizes its own train mesh. Keep the original simulation
    // object, including the collision flags, train id and moving pickups.
    old.parent.add(next);
    old.removeFromParent();
    o.mesh=next;
  }
}

export function createRunWorld(renderer,actors){
  const day=new THREE.Scene(),night=new THREE.Scene();
  setupLighting(day,renderer,{night:false});
  const updateSky=residentialSky(day);
  setupLighting(night,renderer,{reflectionTarget:day.userData.reflectionTarget});
  const residential=buildClassicCity(day);
  const neon=buildCity(night,Math.random,NEON_DISTANCE);
  // Both track beds scroll through the same seam. Only their respective
  // halves are visible, including underneath the camera after it exits.
  const oldEnd=new THREE.Plane(new THREE.Vector3(0,0,1),1000);
  const newStart=new THREE.Plane(new THREE.Vector3(0,0,-1),1000);
  renderer.localClippingEnabled=true;
  clipTrack(residential.track,oldEnd);
  clipTrack(neon.track,newStart);
  clipTrack(neon.sleepers,newStart);
  const passage=neon.passage;
  passage.name='sunset-passage';
  const joint=new THREE.Mesh(new THREE.BoxGeometry(9.6,.075,.34),
    new THREE.MeshStandardMaterial({color:'#415975',roughness:.32,metalness:.61}));
  joint.position.set(0,.081,-SEGMENT_LENGTH);
  passage.add(joint);
  day.add(passage);
  passage.visible=false;
  day.add(actors);
  let active=day;
  let distance=0;
  return {
    get scene(){return active;},
    prepareNight(camera){
      // Compile the wet-track shaders while the player is still on the menu.
      return renderer.compileAsync(night,camera);
    },
    obstacle(type,seed,options){
      return distance<NEON_DISTANCE?classicObstacle(type,seed,options):obstacleModel(type,seed,options);
    },
    coin(){return tokenCoin(distance>=NEON_DISTANCE);},
    reset(){
      distance=0;
      updateSky(0,TUNNEL_ENTRY);
      day.add(residential.track,passage);
      oldEnd.constant=1000;
      newStart.constant=1000;
      passage.visible=false;
      if(active!==day){
        active=day;
        day.add(actors);
      }
      residential.reset();
    },
    update(nextDistance,delta,objects){
      distance=nextDistance;
      const portal=PLAYER_Z+distance-TUNNEL_ENTRY;
      passage.visible=portal>-230&&distance<NEON_DISTANCE+36;
      passage.position.z=portal;
      if(active===day)updateSky(distance,TUNNEL_ENTRY);
      if(distance<NEON_DISTANCE+36)residential.update(delta,portal);
      if(active===day&&distance>=NIGHT_SKY_START){
        neon.reset();
        neon.update(distance-NEON_DISTANCE);
        // Repaint only objects on the far side while they are still hidden by fog.
        const exit=PLAYER_Z+distance-delta-NEON_DISTANCE;
        changeToNeon(objects.filter(o=>o.z+(o.length??0)/2<=exit));
        night.add(actors,residential.track,passage);
        active=night;
      }else if(active===night)neon.update(delta);
      if(active===night){
        const exit=PLAYER_Z+distance-NEON_DISTANCE;
        oldEnd.constant=-exit;
        newStart.constant=exit;
        if(distance>=NEON_DISTANCE+36)residential.track.removeFromParent();
      }
      return distance>=NEON_DISTANCE&&distance-delta<NEON_DISTANCE;
    }
  };
}
