import * as THREE from 'three';

// A shared atlas for each facade, with light spill on the pavement.
const cyan='#54f5ff',rose='#ff66bf',iris='#aa89ff',amber='#ffbd72';
const accents=[cyan,rose,iris,cyan,amber,iris,cyan,rose,cyan,rose,amber,iris];
const panels=new Map(),unit=new THREE.PlaneGeometry(),cube=new THREE.BoxGeometry();
function canvasMaterial(key,w,h,draw,glow=false){
  if(panels.has(key))return panels.get(key);
  const material=new THREE.MeshBasicMaterial({color:'#253459',toneMapped:false});
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    draw(canvas.getContext('2d'),w,h);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
    material.map=map;material.color.set(0xffffff);
  }
  if(glow){
    material.transparent=true;material.blending=THREE.AdditiveBlending;
    material.depthWrite=false;material.opacity=.68;
  }
  panels.set(key,material);
  return material;
}
function plane(group,material,x,y,z,w,h,angle=0){
  const mesh=new THREE.Mesh(unit,material);
  mesh.position.set(x,y,z);mesh.rotation.y=angle;mesh.scale.set(w,h,1);
  group.add(mesh);return mesh;
}
function glowMap(color,reflection=false){
  return canvasMaterial('aura'+color+reflection,128,256,(ctx,w,h)=>{
    ctx.scale(1,2);
    const gradient=ctx.createRadialGradient(64,64,0,64,64,64);
    gradient.addColorStop(0,color+'ae');gradient.addColorStop(.38,color+'54');
    gradient.addColorStop(1,color+'00');
    ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
    if(reflection){
      ctx.globalCompositeOperation='destination-out';
      for(let i=0;i<125;i++){
        ctx.globalAlpha=.28+.22*Math.sin(i*71);
        ctx.fillRect(0,i*1.03,128,.68);
      }
    }
  },true);
}
export function glow(group,color,x,y,z,width,height,ground=false){
  const mesh=plane(group,glowMap(color,ground),x,y,z,width,height);
  mesh.raycast=()=>{}; // Light spill is transparent and has no physical surface.
  if(ground)mesh.rotation.x=-Math.PI/2;
  return mesh;
}
function facade(i){
  return canvasMaterial('facade'+i,512,1024,(c,w,h)=>{
    let state=i+307;
    const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
    const tint=accents[i];
    const wash=c.createLinearGradient(0,0,w,h);
    wash.addColorStop(0,['#30315d','#282c50','#153253'][i%3]);
    wash.addColorStop(.6,'#101733');wash.addColorStop(1,'#252249');
    c.fillStyle=wash;c.fillRect(0,0,w,h);
    const cols=4+i%3,dx=472/cols;
    for(let r=0;r<8;r++){
      const y=16+109*r;
      c.fillStyle='#0c122d';c.fillRect(0,y+87,w,11);
      c.fillStyle='#374369';c.fillRect(0,y+86,w,2);
      for(let j=0;j<cols;j++){
        const x=25+j*dx,b=dx-12;
        const hot=rand()>.45;
        c.fillStyle='#080e22';c.fillRect(x-4,y-3,b+8,80);
        const light=hot?['#ffcd93','#ffddb0','#81c1e7','#ffad85','#a2a3f2'][Math.floor(rand()*5)]:'#233759';
        const glass=c.createLinearGradient(0,y,0,y+68);
        glass.addColorStop(0,light);glass.addColorStop(.68,light+'ab');glass.addColorStop(1,'#1a2544');
        c.fillStyle=glass;c.fillRect(x,y,b,70);
        if(hot){
          c.fillStyle='#ffedcd';c.fillRect(x+b*.35,y+4,b*.35,3);
          c.fillStyle='#19193662';c.fillRect(x,y,b*(.13+.4*rand()),70);
          c.fillStyle='#141732a9';c.fillRect(x+b*.28,y+46,b*.6,24);
          if(rand()>.67)for(let k=0;k<5;k++)c.fillRect(x,y+k*5,b,2);
        }
        c.fillStyle='#101430';c.fillRect(x+b*.53,y,4,70);
        c.fillRect(x,y+21,b,3);
        if(rand()>.6){
          c.fillStyle='#495276';c.fillRect(x+4,y+56,29,20);
          c.fillStyle='#1a223f';for(let k=0;k<4;k++)c.fillRect(x+8,y+60+k*3,20,2);
        }
      }
    }
    // Bronze-framed apartment lobbies and recessed double doors.
    c.fillStyle='#0b112c';c.fillRect(0,885,w,139);
    const lobby=c.createLinearGradient(0,907,0,1024);
    lobby.addColorStop(0,i%2?'#f7c78b':'#afcbea');
    lobby.addColorStop(.47,i%2?'#935570':'#375176');
    lobby.addColorStop(1,'#12213b');
    for(let k=0;k<8;k++){
      const x=12+k*62;
      c.fillStyle=lobby;c.fillRect(x,911,56,104);
      c.fillStyle='#f8dfae';c.fillRect(x+11,915,34,3);
      c.fillStyle='#171d38';
      if(k===3||k===4)c.fillRect(x+(k===3?47:6),955,3,27);
      else {
        c.fillRect(x,949,56,4);
        c.fillRect(x+(k%2?7:36),913,6,102);
        c.fillRect(x+4,990,48,24);
      }
    }
    c.fillStyle=tint;c.fillRect(10,896,492,4);
    const edge=c.createLinearGradient(0,0,w,0);
    edge.addColorStop(0,tint+'72');edge.addColorStop(.19,tint+'00');
    edge.addColorStop(.86,tint+'00');edge.addColorStop(1,tint+'39');
    c.fillStyle=edge;c.fillRect(0,0,w,h);
  });
}

function tower(group,i,s,x,z,w,h,d){
  const mesh=new THREE.Mesh(cube,facade(i));
  mesh.scale.set(w,h,d);mesh.position.set(s*(x+w/2),h/2,z);
  group.add(mesh);
}
export function nightBlock(group,index,batch,unlit,backdrop=false){
  const frame=batch(unlit),ink='#10172e',beam='#364065';
  for(const s of [-1,1]){
    const id=(index*5+(s>0?3:8))%accents.length;
    const color=accents[id],trim=id%2?cyan:rose;
    const height=[20,31,17,24,34,21,26,19,31,18,24,28][id];
    const setback=(backdrop?13.7:7.9)+(id%3)*.62;
    const depth=11.6,w=7+id%4;
    const box=(t,x,y,z,a,b,c,r=0)=>frame.box(t,s*x,y,z,a,b,c,s*r);
    const floor=height*109/1024;
    tower(group,id,s,setback,0,w,height,depth);
    if(backdrop)continue;
    tower(group,(id+5)%12,s,19+(id%3)*3,3,11,37+index%5*5,13.4);
    // Mechanical penthouse, aerial and alternating lit corner strips.
    box(ink,setback+w/2,height+.2,0,w+.44,.48,12);
    box(color,setback+w/2,height+.07,5.99,w+.39,.105,.13);
    box(beam,setback+w*.6,height+1.5,-1,w*.6,2.58,6.4);
    box(ink,setback+w*.62,height+3,-1,w*.68,.4,7);
    box(beam,setback+w*.23,height+2.8,3,.15,5.6,.15);
    box(rose,setback+w*.23,height+5.61,3,.26,.28,.26);
    for(const edge of [-1,1]){
      box(ink,setback,height/2,5.67*edge,.38,height,.43);
      box(color,setback-.205,height*.58,5.66*edge,.08,height*.76,.095);
    }
    for(let j=0;j<7;j++){
      const y=height*(1-103/1024)-floor*j;
      const half=(j+id)%2?2.63:-2.63;
      if(id%3===1){
        box(beam,setback-.28,y,0,.65,.22,11.7);
        if(j%2===0)box(color,setback-.62,y,0,.055,.075,11.55);
      }else{
        box(ink,setback-.46,y,half,.98,.19,5.45);
        box(beam,setback-.88,y+.32,half,.12,.68,5.41);
        box(j%3===0?color:'#7382ac',setback-.9,y+.68,half,.17,.068,5.41);
        for(const side of [-1,1])box(ink,setback-.46,y+.27,half+side*2.65,.95,.53,.09);
      }
      if(id%4===0)box(ink,setback+w*.48,y,5.89,w*.96,.28,.25);
    }
    const lip=height*.14;
    box(ink,setback-.54,lip,0,1.6,.4,12);
    box(color,setback-1.36,lip,0,.065,.115,11.95);
    box(ink,setback-.57,.33,0,1.6,.27,11.5);
    // Keep the street frontage free of billboards. Use the building's
    // structural fins, projecting lobby canopy and roofline as light sources.
    for(const side of [-1,1]){
      box(beam,setback-.34,lip*.5,side*1.52,.74,lip,.21);
      box(color,setback-.73,lip*.53,side*1.53,.055,lip*.82,.065);
      box(ink,setback+w*.5,height*.55,side*5.81,.38,height*.82,.2);
      if(id%2===0)box(color,setback+w*.5,height*.65,side*5.93,.082,height*.52,.07);
    }
    box(beam,setback-1.03,lip-.28,0,2.3,.17,3.54);
    box('#ffdb9a',setback-2.15,lip-.37,0,.07,.045,3.16);
    if(id%3===2){
      for(let level=1;level<=3;level++){
        const x=setback+w*.38+level*.61;
        box(beam,x,height+level*.86,0,w*.58,.87,8-level*1.2);
        box(trim,x,height+level*.86+.4,0,w*.6,.052,8.2-level*1.2);
      }
    }
    glow(group,color,s*(setback-.32),lip,5.64,2.6,4);
    glow(group,color,s*6.45,.293,1.4,3.6,8,true);
    // Trackside drainage, power cabinets and guidance lights.
    box(ink,5.68,.57,-3.46,.55,.76,1.14);
    box(beam,5.68,.96,-3.46,.59,.09,1.21);
    box(trim,5.37,.76,-3.46,.06,.065,.84);
    box('#192446',5.22,.28,0,.49,.17,13.3);
    for(let n=0;n<4;n++)box(n===0?color:'#5374a2',5.23,.38,n*3.32-5,.18,.04,2.95);
    if(index%2===0){
      box(beam,5.73,2.7,-4.76,.115,5,.15);
      box(beam,5.3,5.15,-4.76,.97,.1,.14,-.27);
      box('#aafffc',4.69,5.27,-4.76,.67,.075,.38);
      glow(group,cyan,s*4.71,5.2,-4.53,1.92,.96);
    }
  }
  if(!backdrop)group.add(frame.finish());
}

export function distantCity(scene){
  const backdrop=new THREE.Group();
  backdrop.name='neon-skyline';
  for(let i=0;i<22;i++){
    const side=i%2?1:-1;
    tower(backdrop,i%12,side,5+(i%6)*8,-130-5*(i%8),8+(i%3)*4,26+i*17%39,11);
  }
  scene.add(backdrop);
}
