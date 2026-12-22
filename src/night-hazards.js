import * as THREE from 'three';
import {PLAYER_Z} from './terrain.js';

const cube=new THREE.BoxGeometry();
const drum=new THREE.CylinderGeometry(1,1,1,24);
const materials=new Map();
function part(parent,color,x,y,z,w,h,d,angle=0,shape=cube){
  if(!materials.has(color))materials.set(color,new THREE.MeshBasicMaterial({color,toneMapped:false}));
  const mesh=new THREE.Mesh(shape,materials.get(color));
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.z=angle;
  parent.add(mesh);
  return mesh;
}

const steel='#39506a',dark='#121933',red='#ff3853',orange='#ffa929',white='#fffbdb';
function marker(parent,y,z,dir,color,size=1){
  for(const s of [-1,1]){
    part(parent,color,dir?s*.224*size:0,y,z,(dir?.61:1.32)*size,.125*size,.035,
      dir?-dir*s*.6:s*.785);
  }
}

export function makeHazard(type,opens){
  const root=new THREE.Group(),motion=new THREE.Group();
  root.add(motion);motion.name='moving';
  if(type==='roller'){
    motion.position.y=.72;
    part(motion,dark,0,0,0,.68,1.94,.68,Math.PI/2,drum);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const bar=part(motion,i%2?steel:orange,0,.66*Math.sin(a),.66*Math.cos(a),1.64,.21,.08);
      bar.rotation.x=-a;
    }
    for(const s of [-1,1]){
      part(motion,orange,.89*s,0,0,.72,.22,.72,Math.PI/2,drum);
      part(motion,white,.82*s,0,0,.73,.055,.73,Math.PI/2,drum);
    }
    marker(root,1.77,.05,1,orange);
  }else if(type==='drone'){
    part(motion,steel,0,2.53,0,1.32,1.05,.94);
    part(motion,dark,0,2.53,.5,1.18,.84,.14);
    marker(motion,2.58,.6,-1,white);
    part(motion,'#ff5284',0,2.01,0,2.04,.16,.89);
    part(motion,white,0,1.94,.46,1.96,.045,.045);
    for(const s of [-1,1]){
      part(motion,steel,s*.78,2.67,0,.68,.23,.54,s*.43);
      part(motion,dark,s*.89,2.94,0,.39,.21,.39,0,drum);
      part(motion,'#ff5284',s*.89,2.95,0,.41,.105,.41,0,drum);
      part(motion,white,s*.89,2.94,.41,.24,.065,.035);
      const rotor=part(motion,'#94d8fd',s*.89,3.07,0,.81,.065,.15);
      rotor.name='rotor';
      part(root,'#ff5284',s*.91,.04,0,.05,.04,2.4);
    }
    marker(root,3.6,0,-1,'#ffe5e7');
  }else if(type==='cargo'){
    for(const y of [.82,2.46]){
      part(root,'#b84e32',0,y,0,2.12,1.62,2.2);
      for(let i=-3;i<=3;i++)part(root,'#ff8841',i*.27,y,1.13,.13,1.39,.08);
      for(const s of [-1,1]){
        part(root,dark,s, y,1.18,.13,1.64,.14);
        part(root,steel,0,y+s*.74,1.19,2.19,.16,.16);
        part(root,white,s*.81,y+s*.74,1.28,.34,.07,.04);
      }
    }
    part(root,dark,0,1.64,1.29,1.37,1.37,.06,Math.PI/4);
    marker(root,1.64,1.34,0,'#ffdc64',1.15);
  }else if(type==='shutter'){
    const signal=opens?'#41ffc2':red;
    for(const s of [-1,1]){
      part(root,steel,s*1.12,2.18,0,.21,4.36,1);
      part(root,signal,s*1.12,2.18,.52,.08,4.2,.06);
    }
    part(root,dark,0,3.99,0,2.45,1.19,1.08);
    if(opens){
      part(root,signal,-.34,3.86,.58,.64,.17,.05,-.76);
      part(root,signal,.19,4,.58,1.06,.17,.05,.79);
    }else marker(root,3.97,.58,0,signal,.93);
    for(let i=0;i<7;i++)part(motion,i%2?dark:steel,0,.24+i*.48,0,2.04,.48,.62);
    part(motion,signal,0,.12,.33,2.03,.18,.06);
    if(!opens)marker(motion,1.75,.35,0,red,1.43);
  }
  return root;
}

// Advance faster than the scenery while keeping the exact planned encounter distance.
export function rollerZ(trackZ){
  // Start at 120 m of track travel, maintain the old speed at the jump itself.
  const d=THREE.MathUtils.clamp(trackZ-PLAYER_Z,-120,120);
  return trackZ+d*(.11+.27/Math.hypot(1,d/11));
}

export function animateHazard(o,speed,time){
  const part=o.mesh.children[0];
  if(o.type==='roller'){
    part.rotation.x=(o.z-PLAYER_Z)*.51;
    return;
  }
  const seconds=(PLAYER_Z-o.z)/speed;
  const approach=1-THREE.MathUtils.smoothstep(seconds,1,1.85);
  if(o.type==='drone'){
    // Approach from outside each rail, leaving neighbouring drones and trains clear.
    part.position.set((o.lane-1)*2.3*(1-approach),3.4*(1-approach),0);
    for(const child of part.children)if(child.name==='rotor')child.rotation.y=time*32;
  }else if(o.type==='shutter'){
    // Roll up into the housing, leaving the signal visible throughout.
    const lift=o.opens?.74+.26*approach:.25*(1-approach);
    part.position.y=lift*3.32;
    part.scale.y=1-lift*.98;
  }
}
