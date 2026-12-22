import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {obstacleModel} from '../src/models.js';
import {terrainCollision,PLAYER_Z} from '../src/terrain.js';

test('the illuminated arrow plates match the actual jump and roll clearances',()=>{
  for(const type of ['barrier','gate']){
    const sign=obstacleModel(type),low=type==='barrier';
    const plate=sign.getObjectByName(low?'jump-up':'slide-down');
    assert.ok(plate);
    assert.equal(plate.geometry,obstacleModel(type).getObjectByName(plate.name).geometry);
    const box=new THREE.Box3().setFromObject(sign,true);
    assert.ok(box.min.x>=-1.04&&box.max.x<=1.04&&box.min.z>=-.35&&box.max.z<=.35);
    if(low)assert.ok(Math.abs(box.max.y-1.15)<.001);
    const ray=new THREE.Raycaster();
    for(const y of [.64,1.53,2.4]){
      ray.set(new THREE.Vector3(0,y,1),new THREE.Vector3(0,0,-1));
      assert.equal(ray.intersectObject(sign,true).length>0,low?y<1.15:y>=2.02);
    }
    for(const base of [0,3,3.6]){
      const obstacle={type,base,lane:1,z:PLAYER_Z};
      assert.ok(terrainCollision({x:0,height:base},obstacle));
      assert.equal(terrainCollision({x:0,height:base,sliding:true},obstacle),low);
      assert.equal(terrainCollision({x:0,height:base+1.6},obstacle),!low);
    }
  }
});
