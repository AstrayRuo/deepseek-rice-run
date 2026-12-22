import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCity} from '../src/environment.js';
import {SEGMENT_LENGTH} from '../src/course.js';
import {PLAYER_Z} from '../src/terrain.js';

function seeded(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
}

test('street blocks dominate, with separated random stations and tunnels and no gaps',()=>{
  const scene=new THREE.Scene();
  scene.fog=new THREE.Fog('#d5e7ef',78,210);
  const sun=new THREE.DirectionalLight(0xfff2dc,3.1);
  scene.add(sun);
  const city=buildCity(scene,seeded(49));
  const special=['station','tunnel'].map(name=>scene.getObjectByName(name));
  const street=scene.getObjectByName('street');
  const count=scene.children.length;
  const schedules=new Set();
  const totals={street:0,station:0,tunnel:0};
  for(let run=0;run<20;run++){
    city.reset();
    let last=-5,sequence='';
    for(let i=0;i<100;i++){
      city.update(SEGMENT_LENGTH/2);
      const current=special.find(g=>g.visible&&g.position.z===PLAYER_Z+SEGMENT_LENGTH/2);
      const name=current?.name??'street';
      if(!i)assert.equal(name,'street');
      if(current){
        assert.ok(i-last>=3);
        last=i;
      }
      // The back half has already started recycling behind the camera.
      const ahead=street.children.filter(g=>{
        const z=g.position.z+street.position.z-PLAYER_Z-3;
        return g.visible&&z<0&&z>-SEGMENT_LENGTH/2;
      });
      assert.equal(ahead.length,current?0:6);
      assert.equal(sun.intensity<3.1,name==='tunnel');
      assert.equal(scene.fog.far<210,name==='tunnel');
      totals[name]++;
      sequence+=name;
      city.update(SEGMENT_LENGTH/2);
    }
    schedules.add(sequence);
  }
  assert.equal(schedules.size,20);
  assert.ok(totals.street>=1440&&totals.street<=1560);
  assert.ok(totals.station>180&&totals.tunnel>180);
  city.reset();
  assert.equal(scene.fog.color.getHex(),0xd5e7ef);
  assert.equal(scene.fog.far,210);
  assert.equal(sun.intensity,3.1);
  assert.equal(scene.children.length,count);
});

test('the tunnel light eases at both portals and the exit reveals the city',()=>{
  const scene=new THREE.Scene();
  scene.fog=new THREE.Fog('#454986',28,210);
  const sun=new THREE.DirectionalLight(0xffe6f8,1.58);
  scene.add(sun);
  const city=buildCity(scene,()=>.55);
  city.update(SEGMENT_LENGTH); // The seeded tunnel begins at 320 m.
  const street=scene.fog.color.clone();
  let last=sun.intensity;
  for(let d=1;d<=350;d++){
    city.update(1);
    assert.ok(Math.abs(last-sun.intensity)<.05);
    if(d===205)assert.ok(sun.intensity<1);
    if(d===295)assert.ok(scene.fog.color.b>new THREE.Color('#234477').b);
    last=sun.intensity;
  }
  assert.ok(scene.fog.color.equals(street));
  assert.equal(sun.intensity,1.58);
});

test('platforms, lamps and arches clear the roof jump and follow camera',()=>{
  const scene=new THREE.Scene();
  buildCity(scene);
  scene.updateMatrixWorld(true);
  const ray=new THREE.Raycaster();
  const forward=new THREE.Vector3(0,0,-1);
  for(const name of ['station','tunnel']){
    const group=scene.getObjectByName(name);
    for(const x of [-3.9,-2.6,0,2.6,3.9])for(const y of [1,4,6.3,9.95]){
      ray.set(new THREE.Vector3(x,y,group.position.z+2),forward);
      assert.equal(ray.intersectObject(group,true).length,0,`${name} obstructs x=${x}, y=${y}`);
    }
  }
});
