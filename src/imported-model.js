import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createRigPose } from './model-animation.js';

export async function loadWhaleGirl(onProgress) {
  const gltf=await new GLTFLoader().loadAsync('/models/whale-girl.glb',onProgress);
  const primitives=[];gltf.scene.traverse(n=>{if(n.isSkinnedMesh)primitives.push(n);});
  if(!primitives.length)throw new Error('模型没有可用的骨骼网格');
  const first=primitives[0],geometry=new THREE.BufferGeometry();
  for(const [name,attribute] of Object.entries(first.geometry.attributes))geometry.setAttribute(name,attribute);
  geometry.morphAttributes=first.geometry.morphAttributes;geometry.morphTargetsRelative=true;
  const indices=[],materials=[];
  for(const mesh of primitives){
    const material=mesh.material;
    if(material.opacity<.01)continue;
    geometry.addGroup(indices.length,mesh.geometry.index.count,materials.length);
    indices.push(...mesh.geometry.index.array);materials.push(material);
  }
  geometry.setIndex(indices);geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const merged=new THREE.SkinnedMesh(geometry,materials);merged.name='WhaleGirl';
  merged.bind(first.skeleton,first.bindMatrix);merged.castShadow=true;merged.frustumCulled=false;
  merged.morphTargetDictionary={blink:0};merged.morphTargetInfluences=[0];
  first.parent.add(merged);for(const mesh of primitives)mesh.parent.remove(mesh);
  const root=new THREE.Group(),body=new THREE.Group();root.add(body);body.add(gltf.scene);
  const bounds=gltf.parser.json.extras.visibleBounds;
  const scale=3.15/(bounds.max[1]-bounds.min[1]);gltf.scene.scale.setScalar(scale);gltf.scene.position.y=-bounds.min[1]*scale;
  const bones=merged.skeleton.bones,pose=createRigPose(bones);
  const head=bones.find(b=>b.name==='頭');if(!head)throw new Error('模型缺少头部骨骼');
  const character={root,body,head,bones,mesh:merged,resetPose:pose.reset};
  character.animate=(t,running,air,sliding,dt=1/60,flying=false)=>{
    pose.update(t,flying?'fly':sliding?'slide':air>0?'jump':running?'run':'idle',dt);
    body.position.y=THREE.MathUtils.damp(body.position.y,sliding?-.42:running?Math.abs(Math.sin(t*12))*.043:Math.sin(t*2)*.028,18,dt);
    body.rotation.x=THREE.MathUtils.damp(body.rotation.x,sliding?.28:air>0?-.045:0,16,dt);
    const blinkPhase=t%4.2;merged.morphTargetInfluences[0]=blinkPhase>3.92&&blinkPhase<4.10?Math.sin((blinkPhase-3.92)/.18*Math.PI):0;
  };
  return character;
}
