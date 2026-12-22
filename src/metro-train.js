import * as THREE from 'three';
import {railPanels} from './rail-panels.js';
import {REFLECTION_LAYER} from './wet-railway.js';

// Normalized cab and car shells use metres in X/Y. Only the passenger section
// stretches along Z; the end caps each keep a one-metre footprint.
const liveries=[
  ['#3ff6ff','#117db8','鲸湾'],['#ff66c6','#a12d79','夜航'],
  ['#ffc362','#dc6328','金港'],['#51ffd0','#089990','海风'],
  ['#bf91ff','#6546c3','星环'],['#68baff','#225bd9','极光']
];
const surfaces=new Map(),shells=new Map();
const sides=[-1,1];

// [height, half-width, depth of the centre line behind the nose]
const profile=[
  [.045,.75,.26],[.23,.82,.25],[.32,.92,.18],[.51,.98,.055],
  [.78,1,0],[1.14,1,.02],[1.32,.995,.09],[1.47,.99,.12],
  [2.48,.982,.45],[2.69,.97,.54],[2.81,.955,.5],[2.94,.95,.42],[3,.95,.4]
];
const columns=[-1,-.97,-.89,-.75,-.5,0,.5,.75,.89,.97,1];
function cabPoint(row,u){
  const [y,w,d]=row;
  const t=Math.abs(u);
  const curve=y===3?Math.pow(t,8):.24*t*t+.76*Math.pow(t,9);
  return [u*w,y,-d-(1-d)*curve];
}

// One strip per shell surface; duplicated edges keep the panel folds sharp.
function surface(rows){
  const positions=[],uv=[],indices=[];
  const width=rows[0].length;
  for(const [j,row] of rows.entries())for(const [i,[x,y,z,u,v]] of row.entries()){
    positions.push(x,y,z);uv.push(u,v);
    if(i&&j){
      const end=j*width+i;
      indices.push(end-width-1,end-width,end,end-width-1,end,end-1);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}
const nose=surface(profile.map(row=>columns.map(u=>[...cabPoint(row,u),(u+1)/2,row[0]/3])));
const cap=surface([columns.map(u=>[...cabPoint(profile.at(-1),u),(u+1)/2,0]),
  columns.map(u=>[u*.95,3,-1,(u+1)/2,1])]);

function flank(count){
  // Model one 9 m module per car. Window pillars, skirts and joint collars
  // follow the same cadence as the painted passenger cabins.
  const {plate,mesh}=railPanels();
  for(let i=0;i<count;i++){
    const center=(i-(count-1)/2)*9;
    const p=(color,offset,y,z,w,h,d,k=0)=>plate(color,center+offset,y,z,w,h,d,k);
    for(const sign of sides){
      p('#1a2642',sign*4.38,1.47,.966,.17,2.48,.113,.05);
      p('#7387ad',sign*4.29,1.49,.987,.035,2.53,.052);
      p('#0b192e',sign*3.46,.44,.964,1.66,.17,.117,.067);
      p('#7794ac',sign*3.46,.51,.988,1.45,.033,.09);
      p('#374767',sign*3.46,2.75,.956,1.46,.075,.071,.024);
    }
    p('#13213d',0,2.49,.978,5.49,.067,.079,.024);
    p('#465a78',0,1.39,.991,5.51,.058,.069);
    for(let j=-2;j<=2;j++)p('#111c32',j*.916,1.94,.982,.072,1.05,.061);
    p('#273751',0,.381,.92,5.36,.242,.18,.082);
    for(let j=-5;j<=5;j++)p('#122338',j*.43,.36,1.014,.31,.087,.02,.022);
  }
  return mesh('car-frame');
}

function carShell(count){
  if(!shells.has(count)){
    const side=surface(profile.map(([y,w])=>[[w,y,0,0,y/3],[w,y,-1,count,y/3]]));
    const roof=surface([[[-.95,3,0,0,0],[.95,3,0,1,0]],
      [[-.95,3,-1,0,count],[.95,3,-1,1,count]]]);
    shells.set(count,{side,roof,frame:flank(count)});
  }
  return shells.get(count);
}

function texture(key,width,height,draw,repeat=false){
  if(surfaces.has(key))return surfaces.get(key);
  const m=new THREE.MeshStandardMaterial({color:'#64779a',roughness:.39,metalness:.44,envMapIntensity:.48});
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    draw(canvas.getContext('2d'));
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=8;
    if(repeat)map.wrapS=map.wrapT=THREE.RepeatWrapping;
    m.map=m.emissiveMap=map;
    m.color.set('#dedff7');m.emissive.set('#ffffff');m.emissiveIntensity=.74;
    m.toneMapped=false;
  }
  surfaces.set(key,m);
  return m;
}

function gradient(c,x,y,endX,endY,...colors){
  const fill=c.createLinearGradient(x,y,endX,endY);
  colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
  return fill;
}
function path(c,points){
  c.beginPath();c.moveTo(...points[0]);
  for(const p of points.slice(1))c.lineTo(...p);
}
function panel(c,color,points){
  path(c,points);c.closePath();c.fillStyle=color;c.fill();
}
function strip(c,color,width,points,glow=0){
  path(c,points);c.strokeStyle=color;c.lineWidth=width;
  c.shadowBlur=glow;c.shadowColor=color;c.stroke();c.shadowBlur=0;
}
function rect(c,color,x,y,w,h,r=0){
  c.fillStyle=color;
  if(!r)c.fillRect(x,y,w,h);
  else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
}
function label(c,text,x,y,size,color){
  c.font='900 '+size+'px "Microsoft YaHei",Arial,sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y);
}
function mirror(c,draw){
  c.save();draw();c.translate(512,0);c.scale(-1,1);draw();c.restore();
}

// The same livery wraps the cab shoulders, doors and deck edge lights.
// The approaching express has a dedicated red visor and white twin headlights.
function cabArt(c,id,express){
  const [accent,band,destination]=liveries[id];
  const light=express?'#ff394c':accent;
  const ink='#050e21',steel='#526587',ice='#f4ffff';
  rect(c,gradient(c,0,0,512,0,'#385881','#bcd6f2','#f3f7ff','#abc1e5','#344569'),0,0,512,768);
  // Armoured lower apron with a recessed magnetic coupler.
  panel(c,ink,[[0,540],[512,540],[512,768],[0,768]]);
  panel(c,band,[[0,510],[512,510],[512,609],[416,654],[96,654],[0,609]]);
  panel(c,'#182945',[[0,624],[77,651],[435,651],[512,624],[512,687],[411,709],[101,709],[0,687]]);
  rect(c,'#071124',141,630,230,74,21);
  rect(c,steel,176,643,160,48,11);
  rect(c,ink,184,650,144,34,8);
  for(let x=196;x<320;x+=19)rect(c,'#425575',x,657,9,21);
  // Panoramic, raked windscreen with reflections and a recessed route display.
  panel(c,ink,[[0,71],[56,47],[456,47],[512,71],[512,359],[436,421],
    [323,450],[189,450],[76,421],[0,359]]);
  panel(c,gradient(c,0,110,35,408,'#0b1a34','#214582','#10254b','#060d22'),
    [[26,146],[486,146],[486,331],[421,381],[309,407],[203,407],[91,381],[26,331]]);
  panel(c,'#87e8ff26',[[32,149],[208,149],[74,365],[26,325]]);
  panel(c,'#c3ebff19',[[222,149],[262,149],[116,384],[85,369]]);
  panel(c,'#ff80ec15',[[368,150],[483,150],[484,264],[302,348]]);
  strip(c,'#71badd',4,[[29,179],[79,158],[433,158],[483,179]]);
  rect(c,'#030a18',251,157,10,245);
  for(let x=74;x<459;x+=88)rect(c,'#56cbe779',x,308,45,6,3);
  rect(c,'#080f22',82,59,348,80,19);
  label(c,express?'快 线   EXPRESS':'0'+(id+1)+'  '+destination,256,98,express?42:53,express?'#ffb189':ice);
  strip(c,light,10,[[22,89],[61,52],[451,52],[490,89]],21);
  mirror(c,()=>{
    // Swept cheek, split boomerang headlamps and air intakes.
    panel(c,band,[[0,335],[104,412],[238,459],[227,476],[92,451],[0,408]]);
    panel(c,ink,[[0,403],[92,462],[227,491],[198,555],[86,539],[24,596],[0,593]]);
    const blade=[[12,433],[90,487],[205,507]];
    strip(c,light,29,blade,40);strip(c,ice,10,blade,12);
    strip(c,light,13,[[91,486],[25,569]],18);
    panel(c,ink,[[34,611],[91,553],[170,569],[136,616],[80,629]]);
    for(let n=0;n<3;n++)strip(c,express?ice:steel,8,[[72+n*24,604],[100+n*24,572]],express?13:0);
    strip(c,light,9,[[16,649],[111,680],[133,680]],10);
    strip(c,'#748aa8',5,[[82,725],[207,725]]);
    if(express){
      rect(c,light,28,97,47,38,9);
      strip(c,ice,8,[[33,116],[66,116]],18);
    }
  });
  // Split tail insignia.
  panel(c,ink,[[214,490],[256,471],[298,490],[279,548],[233,548]]);
  strip(c,light,9,[[226,496],[244,502],[256,520],[268,502],[286,496]],10);
  label(c,express?'RAPID':'W  •  0'+(id+1),256,585,26,'#1a3050');
}

function carArt(c,id,express){
  const [accent,band]=liveries[id],light=express?'#ff5c4b':accent;
  const ink='#071225';
  rect(c,gradient(c,0,0,0,384,'#536b90','#e3e9ff','#94add2','#435577'),0,0,1024,384);
  rect(c,ink,0,0,1024,34);
  rect(c,light,0,15,1024,5);
  rect(c,ink,0,62,1024,143);
  rect(c,band,0,224,1024,70);
  rect(c,light,0,225,1024,6);
  rect(c,'#202d48',0,296,1024,50);
  rect(c,ink,0,346,1024,38);
  // Repeating cars have discrete doors, lit passenger cabins and dark pillars.
  for(let i=0;i<6;i++){
    const x=205+104*i;
    const glass=gradient(c,x,78,x+26,187,'#63bcde','#284d7d','#182b52','#0a1939');
    rect(c,glass,x,78,94,111,12);
    rect(c,i%3===0?'#ffe3ab':'#b2faff',x+7,82,80,6,2);
    rect(c,'#0e1f40',x+41,90,4,97);
    rect(c,'#162440',x+9,156,27,31,6);
    rect(c,'#152747',x+55,151,32,36,6);
    panel(c,'#dcf8ff37',[[x+50,90],[x+86,90],[x+26,179],[x+8,179]]);
    rect(c,'#2e4867',x,315,87,16,4);
  }
  for(const x of [43,824]){
    rect(c,ink,x,39,155,268,10);
    for(const dx of [6,79]){
      rect(c,'#536a92',x+dx,45,69,256,6);
      rect(c,ink,x+dx+6,74,57,122,10);
      rect(c,'#254a77',x+dx+10,80,49,105,6);
      rect(c,light,x+dx+7,214,56,10);
      rect(c,ink,x+dx+7,276,55,6);
    }
    rect(c,light,x+10,49,134,7);
    rect(c,ink,x+9,304,136,12,3);
  }
  strip(c,light,6,[[280,285],[355,237],[675,237],[753,285]]);
  label(c,express?'EXPRESS   //   R':'WHALE   /   0'+(id+1),512,265,32,'#edfaff');
  for(const x of [0,997]){
    rect(c,'#0b162e',x,0,27,384);
    for(let j=0;j<3;j++)rect(c,'#435572',x+j*8,3,3,325);
  }
  for(const x of [136,890]){
    rect(c,'#09132b',x-104,331,208,41,9);
    for(const offset of [-62,62]){
      rect(c,'#2a4160',x+offset-27,338,54,37,15);
      rect(c,light,x+offset-11,347,22,8,3);
    }
  }
}

function deckArt(c,id,express){
  const [accent,band]=liveries[id],edge=express?'#ff6453':accent;
  rect(c,'#09142b',0,0,256,1024);
  for(let row=0;row<4;row++){
    const y=row*256;
    rect(c,gradient(c,0,y,256,y,'#263a5c','#637da2','#526a8c','#314966'),27,y+4,202,248,14);
    strip(c,'#a2b6cb',3,[[43,y+10],[213,y+10]]);
    // Matte traction panels leave the centre clear for silver coins and rice.
    for(let n=0;n<10;n++)rect(c,'#263b595c',63,y+36+n*20,130,5,2);
    for(const x of [38,206]){
      rect(c,'#152b48',x,y+26,12,194,5);
      for(let n=0;n<8;n++)rect(c,'#7793ac',x+2,y+39+n*22,8,6);
    }
  }
  for(const x of [0,229]){
    rect(c,band,x,0,27,1024);
    rect(c,edge,x+9,0,9,1024);
    for(let i=0;i<4;i++){
      rect(c,'#122540',x,i*256,27,24);
      rect(c,'#e4fcff',x+9,i*256+24,9,31);
    }
  }
  for(const y of [0,1004])rect(c,'#192842',0,y,256,20);
}

function piece(group,name,geometry,material,x=0,y=0,z=0,rotation=0){
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name=name;mesh.position.set(x,y,z);mesh.rotation.y=rotation;
  mesh.castShadow=mesh.receiveShadow=true;
  group.add(mesh);
  return mesh;
}

export function metroTrain(express,paint,length=8,roof=3){
  const id=paint%liveries.length,key=(express?'express':'metro')+id;
  const train=new THREE.Group();
  const count=Math.max(1,Math.round((length-2)/9));
  const span=length-2,{side,roof:deck,frame}=carShell(count);
  const front=texture('cab'+key,512,768,c=>cabArt(c,id,express));
  const coach=texture('car'+key,1024,384,c=>carArt(c,id,express),true);
  const top=texture('deck'+key,256,1024,c=>deckArt(c,id,express),true);
  const trim=texture('trim'+key,128,32,c=>{
    rect(c,'#263953',0,0,128,32);
    rect(c,express?'#ff6152':liveries[id][0],4,12,120,8);
  });
  for(const s of sides){
    const facing=s>0?0:Math.PI;
    piece(train,s>0?'front-cab':'rear-cab',nose,front,0,0,s*length/2,facing);
    piece(train,'cab-roof',cap,trim,0,0,s*length/2,facing);
    piece(train,'car-side',side,coach,0,0,s*span/2,facing).scale.z=span;
    const detail=frame.clone();
    detail.rotation.y=s*Math.PI/2;
    detail.scale.x=span/(count*9);
    train.add(detail);
  }
  piece(train,'running-deck',deck,top,0,0,span/2).scale.z=span;
  train.scale.y=roof/3;
  for(const part of train.children)part.layers.enable(REFLECTION_LAYER);
  train.userData.cars=count;
  return train;
}

// Fold one continuous tread surface over the twenty steps. The last step
// is flush with the train, including the illuminated guide strips.
function boardingShape(){
  const rows=[];
  for(let i=0;i<20;i++){
    const y=(i+1)/20,z=.5-i/20;
    for(const [dy,dz,t] of [[-.05,0,0],[0,0,.22],[0,-.05,1]]){
      rows.push([[-.97,y+dy,z+dz,0,(i+t)/20],[.97,y+dy,z+dz,1,(i+t)/20]]);
    }
  }
  return surface(rows);
}
const stairs=boardingShape();
const skirt=surface([[[.97,0,.5,0,0],[.97,0,-.5,1,0]],
  [[.97,.05,.5,0,1],[.97,1,-.5,1,1]]]);
export function boardingRamp(length=10,roof=3){
  const g=new THREE.Group();
  const steps=texture('steps',256,1280,c=>{
    for(let i=0;i<20;i++){
      const y=i*64;
      rect(c,'#25538b',0,y,256,64);
      rect(c,'#0d203d',0,y+48,256,16);
      rect(c,'#86c0f3',0,y+42,256,6);
      for(const x of [7,236])rect(c,'#61ffff',x,y,13,64);
      if(i%4===2)strip(c,'#fff5b3',12,[[75,y+36],[128,y+9],[181,y+36]]);
    }
  });
  const wall=texture('ramp-wall',256,128,c=>{
    rect(c,'#192c51',0,0,256,128);
    rect(c,'#3ef2ff',0,0,256,6);
    rect(c,'#385c79',0,91,256,16);
  });
  piece(g,'treads',stairs,steps);
  piece(g,'support',skirt,wall);
  piece(g,'support',skirt,wall).scale.x=-1;
  g.scale.set(1,roof,length);
  return g;
}
