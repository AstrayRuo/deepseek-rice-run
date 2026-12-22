import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export function setupLighting(scene,renderer,{night=true,reflectionTarget}={}){
  const sky=document.createElement('canvas');sky.width=night?1536:2;sky.height=night?1024:512;
  const ctx=sky.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,night?580:512);
  const stops=night?[[0,'#10143c'],[.49,'#453d95'],[.73,'#8e599b'],[1,'#354c89']]:
    [[0,'#579fe1'],[.58,'#9bd0ef'],[1,'#dcecf1']];
  for(const [point,color] of stops)gradient.addColorStop(point,color);
  ctx.fillStyle=gradient;ctx.fillRect(0,0,sky.width,sky.height);
  if(night)for(let i=0;i<330;i++){
    ctx.fillStyle=i%7?'#f0dfff79':'#beeaff';
    ctx.fillRect(i*631%1536,i*i*47%410,1+i%3,1+i%3);
  }
  const skyTexture=new THREE.CanvasTexture(sky);skyTexture.colorSpace=THREE.SRGBColorSpace;scene.background=skyTexture;
  scene.fog=night?new THREE.Fog('#454986',28,210):new THREE.Fog('#d5e7ef',78,210);
  scene.add(night?new THREE.HemisphereLight('#bed6ff','#b388cd',1.19):new THREE.HemisphereLight('#dcecff','#b8a68b',1.48));
  const sun=night?new THREE.DirectionalLight('#ffe6f8',1.58):new THREE.DirectionalLight('#fff2dc',3.1);
  sun.position.set(-30,45,28);sun.target.position.set(0,0,-35);
  sun.castShadow=true;
  const shadowSize=innerWidth<=600?1024:2048;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  // Keep the foreground runner and the approaching track in the same shadow map.
  Object.assign(sun.shadow.camera,{left:-43,right:41,top:47,bottom:-36,near:.5,far:160});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.00012;sun.shadow.normalBias=.035;sun.shadow.intensity=.92;
  scene.add(sun,sun.target);
  if(night){
    const rim=new THREE.DirectionalLight('#53dcff',1.25);
    rim.position.set(8,7,-17);scene.add(rim);
  }
  if(!reflectionTarget){
    const room=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer);
    reflectionTarget=pmrem.fromScene(room,.035);
    room.dispose();pmrem.dispose();
  }
  scene.environment=reflectionTarget.texture;scene.environmentIntensity=night?.31:.46;
  renderer.toneMappingExposure=1.1;
  // Retain the reflection target for the lifetime of this scene.
  scene.userData.reflectionTarget=reflectionTarget;
}
