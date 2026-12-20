import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCity} from '../src/environment.js';

function visibleTieColors(scene){
  const sleepers=scene.children.find(object=>object.isInstancedMesh&&object.geometry.parameters.width===1.86);
  const matrix=new THREE.Matrix4();
  const position=new THREE.Vector3();
  const color=new THREE.Color();
  const colors=new Map();
  for(let i=0;i<sleepers.count;i++){
    sleepers.getMatrixAt(i,matrix);
    position.setFromMatrixPosition(matrix);
    const z=position.z+sleepers.position.z;
    if(z < -55 || z > 12)continue;
    sleepers.getColorAt(i,color);
    colors.set(`${position.x.toFixed(1)},${z.toFixed(1)}`,color.getHex());
  }
  return colors;
}

test('visible sleepers keep their shade when the railway scroll wraps',()=>{
  const scene=new THREE.Scene();
  const city=buildCity(scene);
  let travel=0;
  for(const boundary of [1.1,2.2,3.3,6.6]){
    city.update(boundary-.001-travel);
    const before=visibleTieColors(scene);
    city.update(.002);
    const after=visibleTieColors(scene);
    assert.ok(before.size>100);
    for(const [position,color] of before){
      assert.equal(after.get(position),color,`sleeper shade at ${position} after ${boundary} m`);
    }
    travel=boundary+.001;
  }
});

test('ballast reaches both curbs across the full visible railway',()=>{
  const scene=new THREE.Scene();
  buildCity(scene);
  scene.updateMatrixWorld(true);
  const ray=new THREE.Raycaster();
  const down=new THREE.Vector3(0,-1,0);
  for(const x of [-4.74,4.74])for(const z of [5,-40,-140]){
    ray.set(new THREE.Vector3(x,.35,z),down);
    const surface=ray.intersectObjects(scene.children,true)[0];
    assert.ok(surface?.object.material.map,`exposed lawn between ballast and curb at x=${x}, z=${z}`);
    assert.ok(surface.point.y>0);
  }
});
