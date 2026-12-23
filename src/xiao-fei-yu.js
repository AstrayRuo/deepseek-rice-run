// V8 carries its own rig, vertex colours and five animation clips.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export async function loadXiaoFeiYu(onProgress) {
  const gltf=await new GLTFLoader().loadAsync('/models/xiaofeiyu-v8.glb',onProgress);
  return createXiaoFeiYu(gltf);
}
export function createXiaoFeiYu(gltf) {
  const root=new THREE.Group(), body=new THREE.Group(), avatar=gltf.scene;
  const head=avatar.getObjectByName('head');
  const bounds=gltf.parser.json.extras?.visibleBounds;
  if(!head?.isBone || !bounds) throw new Error('小肥鱼缺少头部骨骼或尺寸信息');
  root.add(body);body.add(avatar);
  // Scale the character and its attached jetpack together, keeping the feet anchored.
  root.scale.setScalar(.75);
  const factor=3.15/(bounds.max[1]-bounds.min[1]);
  avatar.scale.setScalar(factor);
  avatar.position.y=-bounds.min[1]*factor;
  avatar.traverse(node=>{if(node.isSkinnedMesh){node.frustumCulled=false;node.castShadow=true;}});
  const mixer=new THREE.AnimationMixer(avatar),actions=new Map();
  for (const clip of gltf.animations) {
    const action=mixer.clipAction(clip);
    if(clip.name==='slide'||clip.name==='jump'){
      action.setLoop(THREE.LoopOnce,1);
      action.clampWhenFinished=true;
    }
    actions.set(clip.name,action);
  }
  for(const name of ['idle','run','jump','slide','fly'])
    if(!actions.has(name))throw new Error('缺少动作 '+name);
  let mode;
  function resetPose(){
    mixer.stopAllAction();mode='idle';
    actions.get(mode).reset().setEffectiveWeight(1).play();
    mixer.update(0);
  }
  function animate(_time,running,air,sliding,dt=1/60,flying=false){
    const next=flying?'fly':sliding?'slide':air>0?'jump':running?'run':'idle';
    if(next!==mode){
      const prev=actions.get(mode);
      const target=actions.get(next).reset().setEffectiveWeight(1).setEffectiveTimeScale(1).play();
      // Use game height and lane position exactly once, on root.
      target.crossFadeFrom(prev,(next==='jump'||next==='slide') ? .065 : .105,false);
      mode=next;
    }
    mixer.update(dt);
  }
  resetPose();
  return {root,body,head,animate,resetPose,impactHeadOffset:1.29*root.scale.y,jetpackHeight:1.07};
}

