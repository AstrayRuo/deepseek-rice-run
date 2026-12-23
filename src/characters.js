import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {loadWhaleGirl} from './imported-model.js';
import {createMaidPose} from './maid-animation.js';
import {loadXiaoFeiYu} from './xiao-fei-yu.js';
import {FREE_CHARACTER} from '../shared/character-shop.mjs';

const selectionKey='deepseek-rice-run.character.v2.';
export const characters={
  classic:{name:'经典肥鱼娘',credit:'模型：水原镜 · MMD 绑定：耶栗Yaki',notice:'MODEL-NOTICE.txt',load:loadWhaleGirl},
  maid:{name:'大肥鱼',credit:'DeepSeek · 模型：xxxxxxur',notice:'whale-maid-NOTICE.txt',load:loadWhaleMaid},
  xiaofeiyu:{name:'小肥鱼',credit:'小肥鱼 · 游戏模型',notice:'xiaofeiyu-v8-NOTICE.txt',load:loadXiaoFeiYu}
};

export function loadSelection(playerId,owned,storage){
  if(!playerId)return FREE_CHARACTER;
  try{
    const saved=(storage??globalThis.localStorage).getItem(selectionKey+playerId);
    if(Object.hasOwn(characters,saved)&&owned.has(saved))return saved;
  }catch{ /* The active selection can also live just for this visit. */ }
  return FREE_CHARACTER;
}

export function saveSelection(playerId,id,storage){
  if(!playerId)return;
  try{(storage??globalThis.localStorage).setItem(selectionKey+playerId,id);}catch{}
}

async function loadWhaleMaid(onProgress){
  const gltf=await new GLTFLoader().loadAsync('/models/whale-maid.glb',onProgress);
  const root=new THREE.Group(),body=new THREE.Group();
  root.add(body);
  body.add(gltf.scene);
  const bounds=gltf.parser.json.extras.visibleBounds;
  const scale=3.15/(bounds.max[1]-bounds.min[1]);
  gltf.scene.scale.setScalar(scale);
  gltf.scene.position.y=-bounds.min[1]*scale;
  const bones=[],blinkMeshes=[];
  gltf.scene.traverse(node=>{
    if(node.isBone)bones.push(node);
    if(!node.isSkinnedMesh)return;
    node.frustumCulled=false;
    node.castShadow=true;
    if(node.morphTargetDictionary?.blink!==undefined)blinkMeshes.push(node);
  });
  const head=bones.find(bone=>bone.name==='DEF-spine_006');
  if(!head)throw new Error('鲸尾女仆缺少头部骨骼');
  const pose=createMaidPose(bones);
  function animate(time,running,air,sliding,dt=1/60,flying=false){
    const mode=flying?'fly':sliding?'slide':air>0?'jump':running?'run':'idle';
    pose.update(time,mode,dt);
    const bounce=running ? Math.abs(Math.sin(time*12))*.065 : Math.sin(time*2.1)*.018;
    body.position.y=THREE.MathUtils.damp(body.position.y,sliding ? -.61 : bounce,18,dt);
    const phase=time%4.5;
    const blink=phase>4.1&&phase<4.28?Math.sin((phase-4.1)*Math.PI/.18):0;
    for(const mesh of blinkMeshes)mesh.morphTargetInfluences[mesh.morphTargetDictionary.blink]=blink;
  }
  return {root,body,head,animate,resetPose:pose.reset,impactHeadOffset:.84};
}
