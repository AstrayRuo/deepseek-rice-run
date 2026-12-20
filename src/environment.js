import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, block } from './models.js';
import {makeStreetBuilding,makeStreetTree} from './city-details.js';
import {makeHighRise} from './highrise.js';

const STREET_LENGTH=270;
const SLEEPER_SPACING=1.1;
const SLEEPER_SHADE_ROWS=[[0,3,2],[1,0,3],[2,1,0]];
const SIDES=[-1,1];
const TOWERS=new Map([
  ['4,1',4],['7,-1',1],['10,1',5],['13,-1',3],['16,1',2],['18,-1',0]
]);
const streetBox=new THREE.BoxGeometry(1,1,1).toNonIndexed();
const postGeometry=new THREE.CylinderGeometry(.84,1,1,10).toNonIndexed();
const blossomGeometry=new THREE.IcosahedronGeometry(1,0);
const streetMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});

function surfaceTexture(tiled){
  const size=64;
  const pixels=new Uint8Array(size*size*4);
  const base=tiled?[196,181,158]:[137,129,117];
  let seed=2659;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const grain=((seed>>>24)-128)*(tiled?.035:.10);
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

function streetFixtures(index){
  const pieces=[];
  const color=new THREE.Color();
  const add=(geometry,tint,x,y,z,sx,sy,sz)=>{
    const piece=geometry.clone().scale(sx,sy,sz).translate(x,y+.205,z);
    color.set(tint);
    const colors=new Float32Array(piece.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3){colors[i]=color.r;colors[i+1]=color.g;colors[i+2]=color.b;}
    piece.setAttribute('color',new THREE.BufferAttribute(colors,3));
    pieces.push(piece);
  };
  const box=(...args)=>add(streetBox,...args);
  for(const side of SIDES){
    if(index%2===0){
      const x=side*5.85;
      const pole='#315261',brass='#b89056';
      add(postGeometry,pole,x,2.83,1,.064,5.66,.064);
      add(postGeometry,pole,x,.15,1,.16,.30,.16);
      add(postGeometry,brass,x,.36,1,.084,.065,.084);
      box(pole,x-side*.34,5.60,1,.80,.095,.10);
      box(pole,x-side*.72,5.53,1,.42,.13,.29);
      box('#ffebae',x-side*.72,5.448,1,.34,.045,.24);
    }
    const x=side*6.83;
    if(index%3!==1){
      box('#7c6957',x,.025,3,1.32,.05,1.34);
      for(const sign of SIDES){
        box('#b1a08b',x+sign*.66,.07,3,.10,.12,1.4);
        box('#b1a08b',x,.07,3+sign*.65,1.3,.12,.10);
      }
      // Flowers and foliage break up the street stone around the tree pits.
      const petals=['#ffc65e','#f07276','#e9b6f6','#fff0c4'];
      for(let flower=0;flower<6;flower++){
        const angle=flower*Math.PI/3+index*.09;
        const flowerX=x+Math.cos(angle)*.51;
        const flowerZ=3+Math.sin(angle)*.51;
        add(blossomGeometry,'#5c8c55',flowerX,.13,flowerZ,.16,.11,.16);
        add(blossomGeometry,petals[(index+flower)%petals.length],flowerX,.24+(flower%2)*.06,flowerZ,.085,.07,.085);
      }
    }
    if(index%4===1){
      const standX=side*6.32;
      box('#2d5263',standX,1.24,2.25,.09,2.48,.90);
      box('#287b91',standX,2.46,2.25,.16,.14,1.01);
      box('#dbece5',standX+side*.055,1.35,2.25,.025,1.72,.70);
      box('#d67459',standX-side*.055,1.88,2.25,.025,.24,.70);
      box('#dbece5',standX-side*.059,1.13,2.25,.025,1.25,.70);
      for(let route=0;route<3;route++){
        box(['#4886a7','#d7a848','#458974'][route],standX-side*.076,1.46-route*.26,2.25,.018,.085,.47+route*.035);
      }
    }
    if(index%4===2||index%4===3){
      const benchX=side*6.93;
      const benchZ=index%4===2?.8:-.6;
      for(const sign of SIDES){
        box('#354c51',benchX,.24,benchZ+sign*.61,.38,.48,.075);
        box('#354c51',benchX+side*.19,.56,benchZ+sign*.61,.068,.58,.075);
      }
      for(let slat=0;slat<4;slat++){
        const cedar=slat%2?'#be805b':'#a76448';
        box(cedar,benchX-.18+slat*.116,.47,benchZ,.103,.055,1.55);
        box(cedar,benchX+side*.21,.57+slat*.073,benchZ,.047,.062,1.55);
      }
    }
  }
  const geometry=mergeGeometries(pieces);
  for(const piece of pieces)piece.dispose();
  geometry.computeBoundingSphere();
  const mesh=new THREE.Mesh(geometry,streetMaterial);
  mesh.name='street-furniture';
  mesh.castShadow=true;
  mesh.receiveShadow=true;
  return mesh;
}

export function buildCity(scene) {
  const fixed = new THREE.Group(); scene.add(fixed);
  block(fixed, '#7ea179', 0, -.23, -130, 600, .3, 600).castShadow=false;
  const ballast=surfaceTexture(false),paving=surfaceTexture(true);
  const ground=block(fixed,'#ffffff',0,-.025,-105,9.8,.16,STREET_LENGTH);
  ground.material=new THREE.MeshStandardMaterial({map:ballast,roughness:.98});
  ground.castShadow=false;
  const sidewalkMaterial=new THREE.MeshStandardMaterial({map:paving,roughness:.86});
  for(const side of SIDES){
    const path=block(fixed,'#ffffff',side*6.25,.08,-105,2.68,.25,STREET_LENGTH);
    path.material=sidewalkMaterial;path.castShadow=false;
    block(fixed,'#ded2bb',side*4.88,.155,-105,.20,.22,STREET_LENGTH).castShadow=false;
    block(fixed,'#eee1c7',side*5.0,.215,-105,.13,.05,STREET_LENGTH).castShadow=false;
  }
  for(const lane of [-2.6,0,2.6])for(const offset of [-.65,.65]) {
    const rail=block(fixed,'#667785',lane+offset,.12,-105,.105,.15,STREET_LENGTH);
    rail.material=mat('#667785',.33,.54);
  }
  for(const [i,lane] of [-2.6,0,2.6].entries()){
    const wire=block(fixed,'#617b8b',lane,18.1,-105,.03,.03,270);
    wire.name=`overhead-wire-${i}`;wire.castShadow=false;wire.receiveShadow=false;
  }
  const count=237+SLEEPER_SHADE_ROWS.length-1;
  const sleepers=new THREE.InstancedMesh(new THREE.BoxGeometry(1.86,.105,.19),mat('#ffffff',.92),count*3);
  const sleeperShades=['#706361','#7c706d','#746762','#81736a'].map(tint=>new THREE.Color(tint));
  sleepers.receiveShadow=true;scene.add(sleepers);
  const dummy=new THREE.Object3D();
  let instance=0;
  for(let row=0;row<count;row++)for(const [lane,x] of [-2.6,0,2.6].entries()){
    dummy.position.set(x,.035,20-row*SLEEPER_SPACING);dummy.updateMatrix();
    sleepers.setMatrixAt(instance,dummy.matrix);
    const shade=SLEEPER_SHADE_ROWS[row%SLEEPER_SHADE_ROWS.length][lane];
    sleepers.setColorAt(instance++,sleeperShades[shade]);
  }
  const props=[],trees=[];
  let travel=0;
  for(let i=0;i<20;i++) {
    const g=new THREE.Group();g.position.z=22-i*13;scene.add(g);props.push(g);
    g.add(streetFixtures(i));
    for(const side of SIDES) {
      const tower=TOWERS.get(`${i},${side}`);
      g.add(tower===undefined?makeStreetBuilding(i+(side<0?3:0),side):makeHighRise(tower,side));
      const treeX=side*6.8;
      if(i%3!==1){
        const tree=makeStreetTree(i+(side<0?5:0));tree.position.set(treeX,.23,3);g.add(tree);trees.push(tree);
      }
    }
    if(i===5||i===11) {
      const clearance=18.5;
      for(const side of SIDES)block(g,'#606d79',side*5.3,clearance/2,0,.2,clearance,.25);
      const beam=block(g,'#606d79',0,clearance,0,10.8,.2,.25);beam.name='overhead-gantry';
      for(const lane of [-2.6,0,2.6]){
        const hanger=block(g,'#748fa0',lane,18.3,0,.035,.4,.035);hanger.name='overhead-hanger';
      }
    }
  }
  // Step back from sharply detailed shops to softer, varied silhouettes.
  const silhouetteColors=['#7894a6','#819fb1','#89a8a0','#9d98b0','#b5a5a0'].map(tint=>new THREE.Color(tint));
  const skyline=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat('#ffffff',.92),44);
  let skylinePart=0;
  for(let i=0;i<22;i++){
    const side=i%2?1:-1,h=13+(i*7%19), x=side*(19+(i%5)*6),z=-155-(i%6)*8;
    const width=5+(i%3)*2,depth=7+(i%4)*2,tint=silhouetteColors[i%silhouetteColors.length];
    const tier=3+(i%4)*1.4;
    for(const [tx,ty,tz,w,height,d] of [[x,h/2,z,width,h,depth],[x+side*.5,h+tier/2,z-.35,width*.63,tier,depth*.74]]){
      dummy.position.set(tx,ty,tz);dummy.scale.set(w,height,d);dummy.updateMatrix();
      skyline.setMatrixAt(skylinePart,dummy.matrix);skyline.setColorAt(skylinePart++,tint);
    }
  }
  skyline.castShadow=false;scene.add(skyline);dummy.scale.set(1,1,1);
  const clouds=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),
    new THREE.MeshBasicMaterial({toneMapped:false}),32);
  const cloudColors=['#fcf6ec','#e9f2f5','#fffbf2','#f2f7f6'].map(tint=>new THREE.Color(tint));
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){
    const side=i%2?1:-1;
    dummy.position.set(side*(19+i*5)+(j-1.5)*(2.05+i*.07),24+(i%3)*4+Math.sin(j*1.1)*(1.1+.1*i),-34-i*18-j*.7);
    dummy.scale.set(3.4+(j%3)*.5,1.05+(j%2)*.43,2.3);dummy.updateMatrix();
    clouds.setMatrixAt(i*4+j,dummy.matrix);clouds.setColorAt(i*4+j,cloudColors[j]);
  }
  scene.add(clouds);dummy.scale.set(1,1,1);
  return {
    update(delta) {
      travel+=delta;
      // Move by a complete shade pattern at each wrap so visible ties keep their colors.
      sleepers.position.z=travel%(SLEEPER_SPACING*SLEEPER_SHADE_ROWS.length);
      ballast.offset.y=(travel/STREET_LENGTH*ballast.repeat.y)%1;
      paving.offset.y=(travel/STREET_LENGTH*paving.repeat.y)%1;
      for(const g of props){g.position.z+=delta;if(g.position.z>35)g.position.z-=260;}
      trees.forEach((tree,i)=>{tree.rotation.z=Math.sin(travel*.035+i*1.7)*.014;tree.rotation.x=Math.sin(travel*.024+i)*.006;});
    }
  };
}
