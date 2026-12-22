import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {obstacleModel} from '../src/models.js';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,`${a} != ${b}`);
test('train hulls stay inside the lane, meet the end planes and keep a flat running deck',()=>{
  for(const type of ['train','oncoming'])for(const [length,roof] of [[8,3],[21,3.6],[38,3.25],[82,3]]){
    const train=obstacleModel(type,3,{length,roof});
    const box=new THREE.Box3().setFromObject(train,true);
    assert.ok(box.min.x>=-1.04&&box.max.x<=1.04);
    close(box.min.z,-length/2);close(box.max.z,length/2);
    close(box.max.y,roof);
    const ray=new THREE.Raycaster();
    for(const x of [-.82,0,.82])for(const z of [-length/2+.65,0,length/2-.65]){
      ray.set(new THREE.Vector3(x,roof+1,z),new THREE.Vector3(0,-1,0));
      const hit=ray.intersectObject(train,true)[0];
      assert.ok(hit);close(hit.point.y,roof);
    }
  }
});
test('cab proportions and shared resources are independent of total length',()=>{
  const short=obstacleModel('train',1,{length:14});
  const long=obstacleModel('train',1,{length:82});
  const other=obstacleModel('oncoming',1,{length:38});
  const cab=short.getObjectByName('front-cab'),twin=long.getObjectByName('front-cab');
  assert.ok(cab&&twin);
  assert.notEqual(cab,twin);
  assert.equal(cab.geometry,twin.geometry);
  assert.equal(cab.material,twin.material);
  assert.notEqual(cab.material,other.getObjectByName('front-cab').material);
  assert.ok(long.userData.cars>short.userData.cars);
  for(const model of [short,long,other]){
    const size=new THREE.Box3().setFromObject(model.getObjectByName('front-cab')).getSize(new THREE.Vector3());
    close(size.z,1);
    let meshes=0;model.traverse(o=>{if(o.isMesh)meshes++;});
    assert.ok(meshes<=10);
  }
});
test('boarding steps end at the exact roof height without a raised lip',()=>{
  for(const roof of [3,3.6]){
    const stairs=obstacleModel('stairs',0,{length:10,roof});
    const box=new THREE.Box3().setFromObject(stairs,true);
    close(box.max.y,roof);close(box.max.z,5);close(box.min.z,-5);
    assert.ok(box.min.x>=-1.04&&box.max.x<=1.04);
  }
});
