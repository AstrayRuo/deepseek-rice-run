import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export function setupLighting(scene,renderer){
  const sky=document.createElement('canvas');sky.width=2;sky.height=512;
  const ctx=sky.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,512);
  gradient.addColorStop(0,'#579fe1');gradient.addColorStop(.58,'#9bd0ef');gradient.addColorStop(1,'#dcecf1');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,2,512);
  const skyTexture=new THREE.CanvasTexture(sky);skyTexture.colorSpace=THREE.SRGBColorSpace;scene.background=skyTexture;
  scene.fog=new THREE.Fog('#d5e7ef',78,210);
  scene.add(new THREE.HemisphereLight('#dcecff','#b8a68b',1.48));
  const sun=new THREE.DirectionalLight('#fff2dc',3.1);
  sun.position.set(-30,45,28);sun.target.position.set(0,0,-35);
  sun.castShadow=true;
  const shadowSize=innerWidth<=600?1024:2048;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  // Keep the foreground runner and the approaching track in the same shadow map.
  Object.assign(sun.shadow.camera,{left:-43,right:41,top:47,bottom:-36,near:.5,far:160});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.00012;sun.shadow.normalBias=.035;sun.shadow.intensity=.92;
  scene.add(sun,sun.target);
  const room=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer);
  const reflection=pmrem.fromScene(room,.035);scene.environment=reflection.texture;scene.environmentIntensity=.46;
  room.dispose();pmrem.dispose();
  renderer.toneMappingExposure=1.1;
  // Retain the reflection target for the lifetime of this scene.
  scene.userData.reflectionTarget=reflection;
}
