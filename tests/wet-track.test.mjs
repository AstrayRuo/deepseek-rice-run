import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {buildCity} from '../src/environment.js';
import {obstacleModel} from '../src/models.js';

test('the wet road has a single surface and six raised, bevelled rail heads',()=>{
  const scene=new THREE.Scene();
  buildCity(scene);scene.updateMatrixWorld(true);
  const bed=scene.getObjectByName('wet-track-bed');
  assert.ok(bed?.material.map);
  const heads=[];
  scene.traverse(o=>{if(o.name==='rail-head')heads.push(o);});
  assert.equal(heads.length,6);
  for(const lane of [-2.6,0,2.6])for(const side of [-1,1]){
    const x=lane+side*.65;
    const ray=new THREE.Raycaster(new THREE.Vector3(x,.4,2),new THREE.Vector3(0,-1,0));
    const top=ray.intersectObjects(heads)[0];
    assert.ok(top&&Math.abs(top.point.y-.195)<1e-5);
    assert.ok(top.object.geometry.attributes.position.count>24);
    assert.equal(ray.intersectObject(bed).length,1);
  }
});

test('reflection camera sees scenery and trains but excludes ground and gameplay cues',()=>{
  const scene=new THREE.Scene();
  const city=buildCity(scene,()=>.4);
  const reflected=new THREE.Layers();reflected.set(1);
  function hasReflection(root){
    let seen=false;
    root.traverse(o=>{if(o.isMesh&&o.layers.test(reflected))seen=true;});
    return seen;
  }
  for(const name of ['station','street','tunnel'])assert.ok(hasReflection(scene.getObjectByName(name)));
  for(const type of ['train','oncoming'])assert.ok(hasReflection(obstacleModel(type)));
  for(const type of ['gate','barrier','drone'])assert.ok(!hasReflection(obstacleModel(type)));
  assert.ok(!hasReflection(scene.getObjectByName('wet-track-bed')));
  const bed=scene.getObjectByName('wet-track-bed');
  const offset=bed.material.map.offset.y;
  city.update(12.45);
  assert.notEqual(bed.material.map.offset.y,offset);
  city.reset();
  assert.equal(bed.material.map.offset.y,offset);
});
