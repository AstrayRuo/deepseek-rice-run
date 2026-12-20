import test from 'node:test';
import assert from 'node:assert/strict';
import { Bone, Vector3 } from 'three';
import { readFileSync } from 'node:fs';

function skeleton(){return ['頭','上半身','下半身','左腕','右腕','左ひじ','右ひじ','左足D','右足D','左ひざD','右ひざD','J_Sec_Hair1_01','J_Opt_C_FoxTail1_01_1'].map(name=>{const b=new Bone();b.name=name;return b;});}
test('imported model folds its arms and moves its weighted leg bones when running',async()=>{
  const {createRigPose}=await import('../src/model-animation.js');const bones=skeleton();const rig=createRigPose(bones);
  rig.update(.12,'run',1);
  assert.ok(bones.find(b=>b.name==='左腕').rotation.x<-.2);
  assert.ok(Math.abs(bones.find(b=>b.name==='左足D').rotation.x)>.3);
  assert.ok(bones.find(b=>b.name==='左ひざD').rotation.x>0);
});

test('classic wrists clear the skirt in idle, running, jumping and sliding poses',async()=>{
  const {createRigPose}=await import('../src/model-animation.js');
  const file=readFileSync(new URL('../public/models/whale-girl.glb',import.meta.url));
  const gltf=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)).toString('utf8'));
  const bones=gltf.nodes.map(node=>{
    const bone=new Bone();
    bone.name=node.name;
    if(node.translation)bone.position.fromArray(node.translation);
    if(node.rotation)bone.quaternion.fromArray(node.rotation);
    return bone;
  });
  gltf.nodes.forEach((node,i)=>{
    for(const child of node.children??[])bones[i].add(bones[child]);
  });
  const pose=createRigPose(bones);
  const bounds=gltf.extras.visibleBounds;
  const scale=3.15/(bounds.max[1]-bounds.min[1]);
  const wrists=['左手首','右手首'].map(name=>bones.find(bone=>bone.name===name));
  const position=new Vector3();
  for(const mode of ['idle','run','jump','slide','run','idle']){
    for(let frame=0;frame<64;frame++){
      pose.update(frame/60,mode,1/60);
      for(const [side,wrist] of wrists.entries()){
        wrist.getWorldPosition(position);
        const outward=position.x*scale*(side===0?1:-1);
        assert.ok(outward>.50,`${mode} frame ${frame}: ${wrist.name} too close to body (${outward})`);
      }
    }
  }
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
