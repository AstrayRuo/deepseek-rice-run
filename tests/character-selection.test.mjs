import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {Bone} from 'three';
import {createMaidPose} from '../src/maid-animation.js';
import {loadSelection,saveSelection} from '../src/characters.js';

test('the maid asset has embedded textures and a complete animated skeleton',()=>{
  const file=readFileSync(new URL('../public/models/whale-maid.glb',import.meta.url));
  assert.equal(file.readUInt32LE(0),0x46546c67);
  assert.equal(file.length,file.readUInt32LE(8));
  const gltf=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)).toString());
  assert.ok(gltf.images.length>=6&&gltf.images.every(image=>Number.isInteger(image.bufferView)));
  const bones=gltf.skins[0].joints.map(index=>{
    const bone=new Bone();
    bone.name=gltf.nodes[index].name;
    return bone;
  });
  const get=name=>bones.find(bone=>bone.name===name);
  const pose=createMaidPose(bones);
  pose.update(.12,'run',1);
  assert.ok(get('DEF-thigh_L').rotation.x<get('DEF-thigh_R').rotation.x);
  assert.ok(get('DEF-upper_arm_L').rotation.x>get('DEF-upper_arm_R').rotation.x);
  pose.update(.3,'jump',1);
  assert.ok(get('DEF-shin_L').rotation.x>.6);
  pose.update(.2,'slide',1);
  assert.ok(get('DEF-shin_R').rotation.x>1.5);
  assert.ok(get('DEF-spine_002').rotation.x>.4);
  pose.reset();
  assert.ok(Math.abs(get('DEF-shin_L').rotation.x)<1e-6);
  assert.ok(get('DEF-spine_006')&&get('tail_01'));
});

test('character selection uses a dedicated, validated browser preference',()=>{
  const values=new Map();
  const storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};
  assert.equal(loadSelection(storage),'classic');
  saveSelection('maid',storage);
  assert.equal(loadSelection(storage),'maid');
  for(const key of values.keys())values.set(key,'missing');
  assert.equal(loadSelection(storage),'classic');
  const blocked={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};
  assert.equal(loadSelection(blocked),'classic');
  assert.doesNotThrow(()=>saveSelection('maid',blocked));
});
