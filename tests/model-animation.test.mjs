import test from 'node:test';
import assert from 'node:assert/strict';
import { Bone } from 'three';

function skeleton(){return ['頭','上半身','下半身','左腕','右腕','左ひじ','右ひじ','左足D','右足D','左ひざD','右ひざD','J_Sec_Hair1_01','J_Opt_C_FoxTail1_01_1'].map(name=>{const b=new Bone();b.name=name;return b;});}
test('imported model folds its arms and moves its weighted leg bones when running',async()=>{
  const {createRigPose}=await import('../src/model-animation.js');const bones=skeleton();const rig=createRigPose(bones);
  rig.update(.12,'run',1);
  assert.ok(Math.abs(bones.find(b=>b.name==='左腕').rotation.z)>.7);
  assert.ok(Math.abs(bones.find(b=>b.name==='左足D').rotation.x)>.3);
  assert.ok(bones.find(b=>b.name==='左ひざD').rotation.x>0);
});
test('jump bends both knees and reset returns to the idle pose',async()=>{
  const {createRigPose}=await import('../src/model-animation.js');const bones=skeleton();const rig=createRigPose(bones);
  rig.update(.3,'jump',1);
  assert.ok(bones.find(b=>b.name==='左ひざD').rotation.x>.65);
  assert.ok(bones.find(b=>b.name==='右ひざD').rotation.x>.65);
  rig.reset();
  assert.ok(Math.abs(bones.find(b=>b.name==='左足D').rotation.x)<1e-8);
  assert.ok(Math.abs(bones.find(b=>b.name==='頭').rotation.y)<1e-8);
});
