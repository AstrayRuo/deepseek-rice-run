import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const materials = new Map();
export function mat(color, roughness = .7, metalness = 0) {
  const key = `${color}/${roughness}/${metalness}`;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  return materials.get(key);
}
const sphere = new THREE.SphereGeometry(1, 16, 12);
const box = new THREE.BoxGeometry(1, 1, 1);
export function ball(parent, color, x, y, z, sx, sy = sx, sz = sx) {
  const m = new THREE.Mesh(sphere, mat(color));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m;
}
export function block(parent, color, x, y, z, sx, sy, sz) {
  const m = new THREE.Mesh(box, mat(color));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function tube(parent, points, radius, color) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, radius, 7, false), mat(color));
  m.castShadow = true; parent.add(m); return m;
}
function ring(parent, color, radius, thickness, y, z = 0, x = 0) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 6, 32), mat(color));
  m.rotation.x = Math.PI / 2; m.position.set(x, y, z); parent.add(m); return m;
}
function bow(parent, x, y, z, color, scale = 1) {
  for (const side of [-1, 1]) {
    const part = ball(parent, color, x + side * .13 * scale, y, z, .16 * scale, .105 * scale, .06 * scale);
    part.rotation.z = side * .3;
  }
  ball(parent, '#f9dc81', x, y, z + .02, .052 * scale);
}

export function whaleGirl() {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const blue = '#313a85', hair = '#6279e2', cyan = '#84dcff', white = '#fffdf6';
  const head = new THREE.Group(); head.position.y = 2.15; body.add(head);
  ball(head, hair, 0, .08, -.14, .69, .72, .58);
  ball(head, '#fff0df', 0, -.06, .12, .58, .57, .5);
  // Large blue eyes, layered highlights, and a tiny smile on the rounded face.
  for (const side of [-1, 1]) {
    ball(head, '#29274c', side * .23, -.055, .551, .166, .207, .05);
    ball(head, '#ffffff', side * .23, -.068, .586, .139, .173, .027);
    ball(head, '#247ec8', side * .235, -.09, .611, .094, .137, .02);
    ball(head, '#7de9ff', side * .235, -.13, .63, .075, .086, .013);
    ball(head, '#123978', side * .235, -.061, .637, .046, .078, .012);
    ball(head, '#fff', side * .235 - .036, -.015, .65, .038, .036, .012);
    ball(head, '#fff', side * .235 + .032, -.125, .65, .018, .018, .009);
    ball(head, '#f2afba', side * .41, -.23, .488, .079, .037, .015);
    const lash = block(head, '#252842', side * .25, .108, .576, .28, .026, .025); lash.rotation.z = side * -.13;
  }
  tube(head, [[-.052,-.29,.59],[0,-.315,.605],[.052,-.29,.59]], .013, '#a76971');
  // Swept bangs and side locks leave the eyes uncovered.
  for (let i = -2; i <= 2; i++) {
    const strand = ball(head, hair, i * .19, .34 - Math.abs(i) * .026, .4, .145, .39 - Math.abs(i) * .027, .17);
    strand.rotation.z = i * -.12;
  }
  ball(head, '#9bacff', -.26, .54, .5, .025, .08, .01);
  ball(head, '#b5c8ff', -.19, .56, .5, .04, .07, .01);
  const ahoge = tube(head, [[-.08,.7,0],[-.31,.9,0],[-.24,1.02,0],[.04,.94,0],[.13,.74,0]], .027, hair);
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * i / 12;
    ball(head, white, Math.cos(a) * .66, Math.sin(a) * .66 + .08, -.02, .095, .105, .1);
  }
  for (const side of [-1,1]) {
    const fin = ball(head, hair, side * .74, -.01, -.02, .25, .11, .2); fin.rotation.z = side * -.3;
    const tip = ball(head, white, side * .87, -.05, .02, .12, .046, .16); tip.rotation.z = side * -.3;
  }
  bow(head, .58, .2, .33, cyan, .7);
  const locks = [];
  for (const side of [-1,1]) {
    const lock = new THREE.Group(); lock.position.set(side * .52, 2.34, -.18); body.add(lock); locks.push(lock);
    tube(lock, [[0,0,0],[side*.2,-.45,-.02],[side*.17,-.96,.02],[side*.38,-1.4,.02],[side*.28,-1.62,.12]], .175, hair);
    tube(lock, [[side*.11,-1.01,.12],[side*.29,-1.36,.18],[side*.19,-1.58,.18],[side*.34,-1.48,.17]], .11, cyan);
    tube(lock, [[-side*.06,-.4,.14],[-side*.05,-.8,.17],[side*.1,-1.07,.16]], .11, hair);
  }
  ball(body, blue, 0, 1.45, 0, .4, .43, .28);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(.34, .72, .75, 20), mat(blue));
  skirt.position.y = .91; skirt.castShadow = true; body.add(skirt);
  ring(body, '#eed59c', .694, .018, .575);
  for (let i = 0; i < 20; i++) {
    const a = i * Math.PI * 2 / 20;
    ball(body, white, Math.cos(a)*.64, .51, Math.sin(a)*.64, .13, .09, .105);
    if(i%2===0) ball(body,'#edd192',Math.cos(a)*.68,.64,Math.sin(a)*.68,.028);
  }
  ball(body, white, 0, 1.01, .42, .42, .4, .08);
  block(body, white, 0, 1.52, .267, .37, .38, .035);
  for(const side of [-1,1]) {
    const strap = block(body, white, side * .21, 1.5, .275, .07, .55, .035); strap.rotation.z = side * .12;
    for(let i=0;i<4;i++) ball(body,white,side*.275,1.32+i*.1,.3,.045);
  }
  bow(body, 0, 1.79, .3, blue, 1.05);
  ball(body, '#7edfff', 0, 1.79, .37, .052);
  // A small blue whale applique on the white apron.
  ball(body,'#6cbbff',0,.98,.509,.15,.09,.018);
  ball(body,white,0,.954,.524,.12,.045,.009);
  for(const side of [-1,1]) { const f=ball(body, '#78d5f7', .16+side*.037,1.02,.513,.075,.028,.009); f.rotation.z=side*.6; }
  ball(body,blue,-.075,1.005,.532,.013);
  const arms = [], legs = [];
  for(const side of [-1,1]) {
    const arm = new THREE.Group(); arm.position.set(side*.47,1.65,0); body.add(arm); arms.push(arm);
    ball(arm,blue,side*.065,-.12,0,.17,.22,.18);
    ball(arm,blue,side*.11,-.34,0,.12,.23,.13);
    ball(arm,white,side*.12,-.51,0,.125,.07,.135);
    ball(arm,'#fff0df',side*.12,-.63,.01,.102,.125,.09);
    const leg = new THREE.Group(); leg.position.set(side*.22,.66,0); body.add(leg); legs.push(leg);
    ball(leg,white,0,-.25,0,.116,.31,.12);
    ball(leg,blue,0,-.53,.085,.16,.095,.23);
    ball(leg,white,0,-.49,.22,.09,.024,.05);
    bow(leg,0,-.475,.13,blue,.38);
  }
  const tail = new THREE.Group(); tail.position.set(.1,.83,-.27); body.add(tail);
  tube(tail,[[0,0,0],[.31,-.1,-.42],[.59,.06,-.65],[.73,.28,-.72]],.1,hair);
  for(const side of [-1,1]) {
    const fluke=ball(tail,cyan,.73+side*.17,.36,-.74,.28,.095,.17);fluke.rotation.z=side*.5;
  }
  return { root, body, head, arms, legs, locks, tail, ahoge };
}

export {userPerson} from './pursuer.js';

let riceTemplate;
export function riceBasin() {
  if(!riceTemplate) {
    const g=new THREE.Group();
    const steel=mat('#969a9d',.24,1),polished=mat('#e0e2e3',.13,1);
    steel.envMapIntensity=1.7;polished.envMapIntensity=1.7;
    const brushing=new Uint8Array(128*64*4);
    for(let y=0;y<64;y++)for(let x=0;x<128;x++){
      const p=(y*128+x)*4,v=190+Math.round(25*Math.sin(x*.23)+11*Math.sin(x*1.7+y*.04));
      brushing[p]=brushing[p+1]=brushing[p+2]=v;brushing[p+3]=255;
    }
    steel.roughnessMap=new THREE.DataTexture(brushing,128,64,THREE.RGBAFormat);steel.roughnessMap.needsUpdate=true;
    const profile=[[.235,-.055],[.267,-.025],[.312,.032],[.369,.12],[.4,.179],[.392,.188],[.357,.122],[.301,.043],[.253,-.018],[.235,-.024]];
    const bowl=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x,y)),32),steel);g.add(bowl);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.397,.018,8,40),polished);rim.rotation.x=Math.PI/2;rim.position.y=.184;g.add(rim);
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.239,.23,.024,24),steel);foot.position.y=-.057;g.add(foot);
    ball(g,'#fffdf4',0,.22,0,.35,.18,.35);
    const rng=(n)=>((Math.sin(n*77.7)*43758.5453)%1+1)%1;
    const grainShape=new THREE.SphereGeometry(1,8,6);
    for(let i=0;i<28;i++){
      const a=rng(i+1)*6.28,r=Math.sqrt(rng(i+23))*.31;
      const grain=new THREE.Mesh(grainShape,mat('#ffffff',.85));
      grain.position.set(Math.cos(a)*r,.22+.18*Math.sqrt(1-(r/.35)**2)+.008,Math.sin(a)*r);
      grain.scale.set(.043,.014,.019);grain.rotation.y=a+i*.8;g.add(grain);
    }
    // Share four merged parts instead of drawing every rice grain separately.
    g.updateMatrixWorld(true);const groups=new Map();
    g.traverse(n=>{if(n.isMesh){if(!groups.has(n.material))groups.set(n.material,[]);groups.get(n.material).push(n.geometry.clone().applyMatrix4(n.matrixWorld));}});
    riceTemplate=new THREE.Group();
    for(const [material,geometries] of groups){const part=new THREE.Mesh(mergeGeometries(geometries),material);part.castShadow=true;riceTemplate.add(part);for(const geo of geometries)geo.dispose();}
    grainShape.dispose();
  }
  return riceTemplate.clone();
}

const TRAIN_PALETTES=[
  {body:'#e5eef2',band:'#4db0c6',roof:'#6191a1'},
  {body:'#f1e7e6',band:'#cb6978',roof:'#92777d'},
  {body:'#f0eadf',band:'#dba064',roof:'#a3947c'},
  {body:'#e5efe8',band:'#78a68c',roof:'#698b7d'},
  {body:'#eee8f3',band:'#9583b6',roof:'#857695'},
  {body:'#e6eaf1',band:'#6585ae',roof:'#6a7f9b'}
];

export function obstacleModel(type, seed=0, options={}) {
  const g=new THREE.Group();
  if(type==='train'||type==='oncoming') {
    const oncoming=type==='oncoming';
    const palette=TRAIN_PALETTES[(options.paint??seed)%TRAIN_PALETTES.length];
    block(g,palette.body,0,1.6,0,1.95,2.55,8);
    block(g,palette.band,0,1.05,0,1.97,.57,8.02);
    block(g,'#b9d4db',0,2.92,0,1.83,.14,7.7);
    block(g,'#244d65',0,2.15,4.018,1.51,.85,.04);
    for(const x of [-.995,.995])for(let z=-3;z<=3;z+=1.25) block(g,'#326077',x,2.13,z,.025,.79,.85);
    for(const side of [-1,1]) {
      const lamp=ball(g,oncoming?'#fff5c6':'#fff2b8',side*.66,1.14,4.06,oncoming?.19:.14,oncoming?.13:.1,.025);
      if(oncoming){lamp.material.emissive.set('#ffe5a1');lamp.material.emissiveIntensity=1.5;}
      block(g,'#9ac0c7',side*.82,.36,0,.14,.18,7.1);
    }
    if(oncoming){const signal=ball(g,'#ef7369',0,2.76,4.05,.08,.045,.025);signal.material.emissive.set('#ef493e');signal.material.emissiveIntensity=1.3;}
    block(g,'#3c5363',0,.43,4,1.05,.15,.11);
    const length=options.length??8,roof=options.roof??3;
    g.scale.set(1,roof/3,length/8);
    const deck=block(g,palette.roof,0,2.96,0,1.72,.08,7.65);
    deck.castShadow=false;
    if(!oncoming){
      for(const x of [-.76,.76])block(g,'#fbe6a3',x,3.005,0,.05,.025,7.45).castShadow=false;
      for(let z=-3.4;z<3.7;z+=.8)block(g,'#b5d6dc',0,3.012,z,1.4,.012,.025).castShadow=false;
    }
  } else if(type==='stairs') {
    const length=options.length??10,roof=options.roof??3,steps=20;
    for(let i=0;i<steps;i++){
      const depth=length/steps,top=roof*(i+1)/steps,z=length/2-depth*(i+.5);
      block(g,i%2?'#2786b8':'#359cd0',0,top/2,z,1.87,top,depth);
      block(g,'#fff1b6',0,top+.012,z+depth/2-.035,1.86,.025,.07).castShadow=false;
    }
    for(const side of [-1,1]){
      for(let i=0;i<=4;i++){const progress=i/4;block(g,'#a6d5df',side*.99,roof*progress+.34,length/2-length*progress,.06,.7,.06);}
      const rail=block(g,'#d7f9fa',side*.99,roof/2+.69,0,.065,.065,Math.hypot(length,roof));rail.rotation.x=Math.atan2(roof,length);
    }
  } else if(type==='barrier') {
    block(g,'#e37568',0,.69,0,1.82,.91,.23);
    for(let x=-.68;x<.8;x+=.36){const stripe=block(g,'#fff6db',x,.69,.127,.14,.91,.02);stripe.rotation.z=-.35;}
    block(g,'#3d5265',-.67,.25,0,.09,.5,.36);block(g,'#3d5265',.67,.25,0,.09,.5,.36);
    block(g,'#f8c063',0,1.19,0,1.95,.13,.33);
  } else {
    for(const side of [-1,1])block(g,'#507b94',side*.94,1.55,0,.1,3.1,.16);
    block(g,'#f0ad5c',0,2.35,0,1.99,.65,.23);
    for(let x=-.75;x<=.8;x+=.4){const stripe=block(g,'#fff9df',x,2.35,.13,.17,.64,.02);stripe.rotation.z=.28;}
    block(g,'#507b94',0,2.95,0,2.1,.14,.18);
  }
  return g;
}
