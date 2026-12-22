import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {block} from './models.js';
import {wetRailway,buildRails,tieHardware,drainageBays,REFLECTION_LAYER} from './wet-railway.js';
import {nightBlock,distantCity,glow} from './night-city.js';
import {SEGMENT_LENGTH} from './course.js';
import {PLAYER_Z} from './terrain.js';

const STREET_LENGTH=270;
const SLEEPER_SPACING=1.1;
const SLEEPER_SHADE_ROWS=[[0,3,2],[1,0,3],[2,1,0]];
const SIDES=[-1,1];
const streetBox=new THREE.BoxGeometry(1,1,1).toNonIndexed();
const streetMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});

function surfaceTexture(tiled){
  const size=64;
  const pixels=new Uint8Array(size*size*4);
  const base=tiled?[36,46,73]:[29,37,56];
  let seed=2659;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const grain=((seed>>>24)-128)*(tiled?.055:.16);
    const row=y>>5;
    const shiftedX=(x+row*16)%32;
    const seam=tiled&&(y%32===0||shiftedX===0);
    const tileTone=tiled?((row+Math.floor((x+row*16)/32))%2===0?4:-4):0;
    const shade=seam?-22:grain+tileTone;
    const pixel=(y*size+x)*4;
    pixels[pixel]=base[0]+shade;
    pixels[pixel+1]=base[1]+shade;
    pixels[pixel+2]=base[2]+shade;
    pixels[pixel+3]=255;
  }
  const texture=new THREE.DataTexture(pixels,size,size);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.generateMipmaps=true;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.magFilter=THREE.LinearFilter;
  texture.repeat.set(tiled?1:6,tiled?104:156);
  texture.anisotropy=4;
  texture.needsUpdate=true;
  return texture;
}

// One special scene replaces exactly twelve ordinary residential blocks.
const blocksPerSegment=12;
const blockLength=SEGMENT_LENGTH/blocksPerSegment;
const bayLength=16;
const unlit=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});

// Bake each repeated bay into one draw per material. All dimensions are in metres.
function batch(material=streetMaterial){
  const parts=[];
  const color=new THREE.Color();
  return {
    box(tint,x,y,z,w,h,d,angle=0,pitch=0){
      const part=streetBox.clone().scale(w,h,d).rotateZ(angle).rotateX(pitch).translate(x,y,z);
      color.set(tint);
      const rgb=new Float32Array(part.attributes.position.count*3);
      for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i);
      part.setAttribute('color',new THREE.BufferAttribute(rgb,3));
      parts.push(part);
    },
    finish(){
      const mesh=new THREE.Mesh(mergeGeometries(parts),material);
      for(const part of parts)part.dispose();
      mesh.castShadow=mesh.receiveShadow=material===streetMaterial;
      return mesh;
    }
  };
}

function routeSign(title,subtitle,number,accent,width){
  // Headless geometry tests don't have a canvas.
  if(typeof document==='undefined')return new THREE.Group();
  const canvas=document.createElement('canvas');
  canvas.width=768;canvas.height=208;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#102d49';ctx.fillRect(0,0,768,208);
  ctx.fillStyle=accent;ctx.fillRect(0,190,768,18);
  ctx.beginPath();ctx.arc(97,94,66,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#102d49';ctx.textAlign='center';ctx.font='bold 74px Arial';ctx.fillText(number,97,119);
  ctx.textAlign='left';ctx.fillStyle='#ffffff';
  ctx.font='bold 85px "Microsoft YaHei",sans-serif';ctx.fillText(title,198,109);
  ctx.fillStyle='#a1e6f5';ctx.font='bold 35px Arial';ctx.fillText(subtitle,202,161);
  ctx.strokeStyle=accent;ctx.lineWidth=17;
  ctx.beginPath();ctx.moveTo(630,112);ctx.lineTo(681,59);ctx.lineTo(732,112);ctx.stroke();
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return new THREE.Mesh(new THREE.PlaneGeometry(width,width*208/768),
    new THREE.MeshBasicMaterial({map,toneMapped:false}));
}

function buildStation(group){
  const bay=batch(),lamps=batch(unlit);
  const teal='#167b99',frame='#162445',cream='#506894',gold='#ffad33';
  for(const s of SIDES){
    const box=(tint,x,y,z,w,h,d,a=0)=>bay.box(tint,s*x,y,z,w,h,d,s*a);
    // Raised platform, coping, tactile paving and the striped safety edge.
    box('#51677a',8,.62,0,6.25,1.15,16);
    box('#6276a0',8,1.23,0,6.4,.18,16);
    box(gold,5.24,1.332,0,.36,.024,16);
    box(teal,4.78,1.17,0,.06,.12,16);
    for(let i=0;i<16;i++)box(cream,4.91,1.34,i-7.5,.16,.04,.58);
    // A pair of cantilever roofs leaves an open strip of sky over the tracks.
    box(cream,7.94,7.55,0,7.4,.24,16,.075);
    box(teal,4.27,7.29,0,.24,.47,16);
    box(gold,4.13,7.21,0,.055,.1,16);
    box(frame,9.64,7.29,0,.18,.66,16);
    box('#2c4875',10.62,2.1,0,.24,1.56,16);
    box(teal,10.59,2.94,0,.32,.14,16);
    for(const z of [-4,4]){
      box(frame,7.76,4.28,z,.33,5.94,.4);
      box(teal,7.76,1.83,z,.56,1,.63);
      box(gold,7.76,2.37,z,.54,.11,.61);
      box(teal,6.28,6.26,z,3.64,.24,.33,-.5);
      box(teal,9.24,6.45,z,3.85,.24,.33,.58);
      lamps.box('#fff8cd',s*5.28,7.17,z,.24,.1,5.2);
      box(frame,10.6,5.1,z,.14,4.75,.14);
      // Slatted seats facing the track.
      for(const dz of [-1,1])box(frame,8.78,1.58,z+dz,.6,.55,.14);
      for(let k=0;k<3;k++){
        box('#dc7545',8.53+.22*k,1.89,z,.19,.1,2.74);
        box('#f29552',9.1,2.09+k*.18,z,.1,.15,2.74);
      }
    }
    // Small check-in machines and coloured panels break up the open bays.
    box('#24899b',9.87,2.73,0,.91,2.82,1.72);
    box('#123a53',9.39,3.12,0,.08,1.48,1.41);
    for(let j=0;j<3;j++)lamps.box(['#8decef','#ffb055','#ff8263'][j],s*9.33,3.57-j*.45,0,.08,.28,1.2);
    box(frame,9.36,2.01,0,.17,.31,1);
  }
  for(const s of SIDES){
    lamps.box('#77edff',s*4.13,7.38,0,.095,.075,16);
    lamps.box('#ff97d9',s*4.73,1.17,0,.05,.07,16);
    lamps.box('#73caff',s*10.35,2.99,0,.2,.1,16);
  }
  const roof=bay.finish(),light=lamps.finish();
  for(let i=0;i<10;i++){
    const neighborhood=new THREE.Group();
    nightBlock(neighborhood,i*3,batch,unlit,true);
    neighborhood.position.set(0,-2,-8-i*16);
    group.add(neighborhood);
  }
  const sign=routeSign('白 鲸 站','WHALE BAY','01','#ffbf50',4.42);
  const board=batch();
  board.box(frame,-1.32,1.05,0,.08,1.24,.11);
  board.box(frame,1.32,1.14,0,.08,1.48,.11);
  board.box(frame,0,0,0,4.56,1.29,.18);
  const signFrame=board.finish();
  sign.position.z=.105;signFrame.add(sign);
  const clock=stationClock();
  for(let i=0;i<SEGMENT_LENGTH/bayLength;i++){
    const section=new THREE.Group();
    section.position.z=-(i+.5)*bayLength;
    section.add(roof.clone(),light.clone());
    for(const s of SIDES){
      const panel=((i+(s>0?0:1))%3===1?clock:signFrame).clone();
      panel.position.set(7.49*s,5.51,0);section.add(panel);
    }
    group.add(section);
  }
}

function stationClock(){
  const parts=batch(unlit);
  parts.box('#244861',0,1.18,0,.11,1.15,.11);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    parts.box('#203859',.665*Math.cos(a),.665*Math.sin(a),.14,.14,.055,.04,a);
  }
  parts.box('#203859',-.16,.1,.16,.45,.095,.06,-.54);
  parts.box('#ed5d34',.23,.15,.18,.63,.06,.05,.58);
  const clock=parts.finish();
  for(const [r,color,z] of [[.93,'#164359',0],[.84,'#ffba45',.05],[.77,'#fffae2',.1]]){
    const face=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshBasicMaterial({color,toneMapped:false}));
    face.position.z=z;
    clock.add(face);
  }
  return clock;
}

function buildTunnel(group){
  const bay=batch(unlit),portal=batch();
  const radius=6.55,spring=6.25;
  function arch(b,r,tint,z,depth,thickness){
    const step=Math.PI/16;
    for(let i=0;i<16;i++){
      const a=(i+.5)*step;
      b.box(tint,r*Math.cos(a),spring+r*Math.sin(a),z,thickness,
        2*(r+thickness/2)*Math.tan(step/2)+.005,depth,a);
    }
  }
  arch(bay,radius,'#172740',0,16,.38);
  for(const z of [-6,-2,2,6]){
    arch(bay,6.28,'#314663',z,.36,.25);
    arch(bay,6.14,'#435d78',z,.12,.08);
    if(z===-6)arch(bay,6.08,'#80faff',z,.105,.055);
    for(const s of SIDES){
      bay.box('#344961',s*6.25,3.125,z,.34,6.25,.38);
      bay.box('#b3f5ff',s*6.04,4.72,z,.12,1.37,.19);
      bay.box('#ffb054',s*5.79,1.1,z,.08,.23,.28);
      // Recessed twin lamps with stepped halos on the curved lining.
      bay.box('#315876',s*3.99,10.99,z,1.5,.09,2.85,-s*.7);
      bay.box('#528ba3',s*3.93,10.92,z,.81,.12,2.56,-s*.7);
      bay.box('#ddffff',s*3.84,10.8,z,.49,.18,2.23,-s*.7);
    }
  }
  for(const s of SIDES){
    const box=(tint,x,y,z,w,h,d)=>bay.box(tint,x*s,y,z,w,h,d);
    box('#223550',6.55,3.125,0,.38,6.25,16);
    box('#1a293e',6.08,.79,0,.52,1.58,16);
    box('#3c5772',5.98,1.59,0,.84,.14,16);
    box('#22788d',6.04,3.43,0,.08,.42,16);
    box('#68ecfc',5.96,3.6,0,.11,.055,16);
    box('#ff9946',5.95,2.04,0,.15,.12,16);
    for(let i=0;i<3;i++)box('#4f6375',6.01,5.78+i*.19,0,.22,.13,16);
    for(const z of [-4,4])for(let k=0;k<3;k++)for(const dy of SIDES){
      // Chevron halves run in the YZ plane.
      bay.box('#a0f8ff',s*5.89,3.43+dy*.31,z-k*1.15,.08,.16,.96,0,-dy*.82);
    }
  }
  const shell=bay.finish();
  for(let i=0;i<SEGMENT_LENGTH/bayLength;i++){
    const section=shell.clone();
    section.position.z=-(i+.5)*bayLength;
    group.add(section);
  }
  // Masonry around the curved mouth, with a contrasting arch and route plaque.
  for(const s of SIDES){
    portal.box('#253451',s*10.51,6.55,0,8.02,13.1,1.38);
    portal.box('#264360',s*6.78,3.14,.5,1.37,6.28,1.15);
    portal.box('#15bfcc',s*6.37,3.14,1.1,.21,6.28,.14);
    for(let i=0;i<24;i++){
      const x=(i+.5)*6.5/24;
      const y=spring+Math.sqrt(radius**2-x**2);
      portal.box('#253451',x*s,(13.1+y)/2,0,6.5/24+.002,13.1-y,1.38);
    }
  }
  arch(portal,6.8,'#264360',.5,1.15,1.4);
  arch(portal,6.37,'#15bfcc',1.1,.14,.21);
  portal.box('#344e67',0,14,0,29,1.8,1.38);
  portal.box('#f8b951',0,14.93,0,29,.18,1.58);
  portal.box('#264360',0,15.16,0,29,.28,1.72);
  const sign=routeSign('鲸湾隧道','BAY TUNNEL','02','#82f6fa',8.2);
  sign.position.set(0,13.86,1.22);
  group.add(portal.finish(),sign);
}

// Carry the same low guide lights through the city, platforms and portals.
// Approach structures stay outside the three playable lanes and the roof camera.
function transitions(station,tunnel){
  const entry=batch(unlit),frames=batch(unlit);
  for(const end of [0,-SEGMENT_LENGTH]){
    const dir=end===0?1:-1;
    for(const side of SIDES){
      for(let k=0;k<4;k++){
        const z=end+dir*(1+2*k),height=.92-k*.2;
        entry.box('#28305a',side*5.87,.24+height/2,z,1.8,height,2);
        entry.box('#ffba6b',side*5.56,.26+height,z,1.07,.055,1.98);
      }
      for(let k=0;k<3;k++){
        const z=end+dir*(1+5*k),x=side*(4.94+.24*k),top=6.4-k*.83;
        entry.box('#112442',x,top/2,z,.22,top,.29);
        entry.box('#78ebff',x,top/2,z+dir*.17,.086,top,.05);
        entry.box('#182d57',x+side*.69,top,z,1.6,.17,.31);
        entry.box('#ff7cdf',x+side*.64,top-.11,z,1.44,.065,.19);
        glow(station,'#4be8ff',x,top/2,z+.22,.8,top*1.6);
      }
    }
    for(let k=0;k<3;k++){
      const z=end+dir*(1.66+k*6.4);
      const h=6.25+k*.47,r=6.14+k*.46;
      for(const s of SIDES){
        // Open arcades on the approach, lit towards the approaching camera.
        frames.box('#18213b',s*5.09,h/2,z,.36,h,.61);
        frames.box('#3c597b',s*(5.09+r)/2,h,z,r-5.09+.4,.47,.61);
        frames.box('#70faff',s*5.09,h/2,z+.33,.09,h,.04);
        frames.box('#ff8f52',s*5.07,1.11,z+.35,.38,.5,.06);
      }
      const step=Math.PI/20;
      for(let i=0;i<20;i++){
        const a=(i+.5)*step,x=r*Math.cos(a),y=h+r*Math.sin(a);
        frames.box('#101d3b',x,y,z,.55,(r+.3)*step,.62,a);
        frames.box(k===2?'#cc94ff':'#67f6ff',x,y,z+.337,.124,(r+.09)*step,.05,a);
      }
    }
  }
  station.add(entry.finish());
  tunnel.add(frames.finish());
}

function tunnelLighting(scene){
  const sun=scene.children.find(light=>light.isDirectionalLight);
  const sky=scene.children.find(light=>light.isHemisphereLight);
  const fog=scene.fog;
  const daylight={sun:sun?.intensity,sky:sky?.color.clone(),fog:fog?.color.clone(),
    near:fog?.near,far:fog?.far,reflection:scene.environmentIntensity};
  const blue=new THREE.Color('#8adfff'),mist=new THREE.Color('#234477');
  let previous,previousExit;
  return distance=>{
    // Ease the entire scene through each portal. Don't change the spawning horizon.
    const mix=THREE.MathUtils.smoothstep(distance,-16,16)*
      (1-THREE.MathUtils.smoothstep(distance,SEGMENT_LENGTH-18,SEGMENT_LENGTH+16));
    const exit=THREE.MathUtils.smoothstep(distance,SEGMENT_LENGTH-85,SEGMENT_LENGTH);
    if(previous===mix&&previousExit===exit)return;
    previous=mix;
    previousExit=exit;
    if(sun)sun.intensity=daylight.sun*(1-.55*mix);
    if(sky)sky.color.copy(daylight.sky).lerp(blue,mix);
    if(fog?.isFog){
      // The far end takes on the violet haze of the street before the exit.
      fog.color.copy(daylight.fog).lerp(mist,mix*(1-exit));
      fog.near=THREE.MathUtils.lerp(daylight.near,36,mix);
      fog.far=THREE.MathUtils.lerp(daylight.far,152,mix);
    }
    scene.environmentIntensity=daylight.reflection*(1-.52*mix);
  };
}

export function buildCity(scene, random=Math.random, trackOrigin=0) {
  const wet=wetRailway();
  const fixed = new THREE.Group(); scene.add(fixed);
  block(scene, '#171b39', 0, -.23, -130, 600, .3, 600).castShadow=false;
  const guidance=batch(unlit);
  for(const s of SIDES){
    guidance.box('#497ea5',s*4.815,.274,-105,.082,.025,STREET_LENGTH);
  }
  fixed.add(guidance.finish());
  const ballast=surfaceTexture(false),paving=surfaceTexture(true);
  const ground=block(fixed,'#ffffff',0,-.025,-105,9.8,.16,STREET_LENGTH);
  ground.material=wet.material({map:ballast,roughness:.62,metalness:.16,envMapIntensity:.19},1);
  wet.attach(ground);
  ground.castShadow=false;
  const sidewalkMaterial=wet.material({map:paving,roughness:.52,metalness:.22,envMapIntensity:.3},.74);
  for(const side of SIDES){
    const path=block(fixed,'#ffffff',side*6.25,.08,-105,2.68,.25,STREET_LENGTH);
    path.material=sidewalkMaterial;path.castShadow=false;
    block(fixed,'#354566',side*4.88,.155,-105,.20,.22,STREET_LENGTH).castShadow=false;
    block(fixed,'#6487a7',side*5.0,.215,-105,.13,.05,STREET_LENGTH).castShadow=false;
  }
  buildRails(fixed,wet,STREET_LENGTH);
  for(const [i,lane] of [-2.6,0,2.6].entries()){
    const wire=block(fixed,'#617b8b',lane,18.1,-105,.03,.03,270);
    wire.name=`overhead-wire-${i}`;wire.castShadow=false;wire.receiveShadow=false;
  }
  const count=237+SLEEPER_SHADE_ROWS.length-1;
  const sleeperMaterial=wet.material({color:'#ffffff',roughness:.63,metalness:.32,envMapIntensity:.26},.4);
  const sleepers=new THREE.InstancedMesh(new THREE.BoxGeometry(1.86,.105,.19),sleeperMaterial,count*3);
  const sleeperShades=['#232b3c','#30384a','#353d50','#3b4456'].map(tint=>new THREE.Color(tint));
  sleepers.receiveShadow=true;scene.add(sleepers);
  const dummy=new THREE.Object3D();
  let instance=0;
  for(let row=0;row<count;row++)for(const [lane,x] of [-2.6,0,2.6].entries()){
    dummy.position.set(x,.035,20-row*SLEEPER_SPACING);dummy.updateMatrix();
    sleepers.setMatrixAt(instance,dummy.matrix);
    const shade=SLEEPER_SHADE_ROWS[row%SLEEPER_SHADE_ROWS.length][lane];
    sleepers.setColorAt(instance++,sleeperShades[shade]);
  }
  tieHardware(sleepers,batch,unlit);
  drainageBays(sleepers,batch,unlit,SLEEPER_SPACING*SLEEPER_SHADE_ROWS.length);
  const station=new THREE.Group(),tunnel=new THREE.Group(),street=new THREE.Group();
  station.name='station';tunnel.name='tunnel';street.name='street';
  scene.add(station,tunnel,street);
  buildStation(station);
  buildTunnel(tunnel);
  const lighting=tunnelLighting(scene);

  transitions(station,tunnel);
  for(const group of [station,tunnel])group.traverse(o=>{
    if(o.isMesh)o.layers.enable(REFLECTION_LAYER);
  });
  for(const o of scene.children)if(o.isLight)o.layers.enable(REFLECTION_LAYER);
  const props=[];
  let travel=0;
  for(let i=0;i<20;i++){
    const g=new THREE.Group();
    nightBlock(g,i,batch,unlit);
    street.add(g);props.push(g);
  }
  distantCity(scene);
  let special,firstBlock;
  function planSpecial(segment){
    station.visible=tunnel.visible=false;
    special={segment,group:random()<.5?station:tunnel};
  }
  function reset(){
    travel=0;
    firstBlock=undefined;
    // Shuffle whole blocks, keeping each tree, pavement and facade together.
    for(let i=props.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [props[i],props[j]]=[props[j],props[i]];
    }
    planSpecial(1+Math.floor(random()*3));
    update(0);
  }
  function update(delta){
    travel+=delta;
    // At least 320 m of houses between landmarks: the next one is still beyond
    // the far plane when the last one has cleared the follow camera.
    while(travel>(special.segment+1)*SEGMENT_LENGTH+32){
      planSpecial(special.segment+3+Math.floor(random()*3));
    }
    const local=travel-special.segment*SEGMENT_LENGTH;
    special.group.visible=local>-244;
    special.group.position.z=PLAYER_Z+local;
    lighting(trackOrigin&&travel<18?travel+SEGMENT_LENGTH:special.group===tunnel?local:-Infinity);
    // Recycle only offscreen blocks; hide the slots occupied by the landmark.
    const first=Math.floor((travel-26)/blockLength);
    if(first!==firstBlock){
      firstBlock=first;
      props.forEach((g,i)=>{
        const slot=first+THREE.MathUtils.euclideanModulo(i-first,props.length);
        const inLandmark=Math.floor(slot/blocksPerSegment)===special.segment;
        g.visible=!inLandmark&&(!trackOrigin||slot>=0);
        g.position.z=PLAYER_Z+3-(slot+.5)*blockLength;
        // Distant blocks fade out of the water long before they leave the main view.
        const nearby=slot-first<10;
        g.traverse(o=>{
          if(!o.isMesh)return;
          if(nearby)o.layers.enable(REFLECTION_LAYER);
          else o.layers.disable(REFLECTION_LAYER);
        });
      });
    }
    street.position.z=travel;
    // Move by a complete shade pattern at each wrap so visible ties keep their colors.
    sleepers.position.z=(trackOrigin+travel)%(SLEEPER_SPACING*SLEEPER_SHADE_ROWS.length);
    wet.scroll(travel);
    ballast.offset.y=(travel/STREET_LENGTH*ballast.repeat.y)%1;
    paving.offset.y=(travel/STREET_LENGTH*paving.repeat.y)%1;
  }
  reset();
  return {update,reset,track:fixed,sleepers,passage:tunnel.clone()};
}
