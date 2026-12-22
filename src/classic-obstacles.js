import * as THREE from 'three';
import {mat,ball,block} from './models.js';

const TRAIN_PALETTES=[
  {body:'#e5eef2',band:'#4db0c6',roof:'#6191a1'},
  {body:'#f1e7e6',band:'#cb6978',roof:'#92777d'},
  {body:'#f0eadf',band:'#dba064',roof:'#a3947c'},
  {body:'#e5efe8',band:'#78a68c',roof:'#698b7d'},
  {body:'#eee8f3',band:'#9583b6',roof:'#857695'},
  {body:'#e6eaf1',band:'#6585ae',roof:'#6a7f9b'}
];

export function classicObstacle(type, seed=0, options={}) {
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
