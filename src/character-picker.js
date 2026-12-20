import * as THREE from 'three';
import {characters, loadSelection, saveSelection} from './characters.js';
import './character-picker.css';

function paintStage(texture,width,height,centerY,span){
  const canvas=texture.image;
  const density=Math.min(2,window.devicePixelRatio,2048/Math.max(width,height));
  const pixelWidth=Math.round(width*density),pixelHeight=Math.round(height*density);
  // WebGL allocates fixed-size storage for a canvas texture on the first draw.
  if(canvas.width!==pixelWidth||canvas.height!==pixelHeight)texture.dispose();
  canvas.width=pixelWidth;
  canvas.height=pixelHeight;
  const ctx=canvas.getContext('2d');
  ctx.scale(density,density);
  const x=width/2;
  const base=centerY+span*.48;
  const gradient=ctx.createLinearGradient(0,0,0,height);
  gradient.addColorStop(0,'#103869');
  gradient.addColorStop(.48,'#176e9c');
  gradient.addColorStop(1,'#081c3c');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,width,height);
  const halo=ctx.createRadialGradient(x,centerY,0,x,centerY,span*.74);
  halo.addColorStop(0,'#aaf5ffcf');
  halo.addColorStop(.57,'#5bd6ef62');
  halo.addColorStop(1,'#48ccff00');
  ctx.fillStyle=halo;
  ctx.fillRect(0,0,width,height);
  function ellipse(y,rx,ry,fill,stroke){
    ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}
  }
  for(let i=0;i<60;i++){
    const bx=width*((i*.61803399)%1),by=height*((i*.40731)%1);
    const radius=i%6===0?4+i%7:1+i%3*.5;
    ctx.beginPath();
    ctx.arc(bx,by,radius,0,Math.PI*2);
    ctx.strokeStyle='#d3f8ff40';
    ctx.stroke();
    ctx.fillStyle='#c3fbff1c';
    ctx.fill();
  }
  const radius=Math.min(width*.38,span*.36);
  ellipse(base+span*.018,radius,span*.065,'#082e51ad','#89e5ff4d');
  ellipse(base,radius,span*.065,'#2380a5','#9aeaff');
  ellipse(base,radius*.93,span*.056,'#69c8e4','#c4f8ffb0');
  ellipse(base,radius*.66,span*.041,null,'#e4fbff77');
  ellipse(base,radius*.40,span*.023,'#17447655');
  texture.needsUpdate=true;
}

function createStage(){
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(32,1,.1,50);
  const backdrop=new THREE.CanvasTexture(document.createElement('canvas'));
  backdrop.colorSpace=THREE.SRGBColorSpace;
  scene.background=backdrop;
  const key=new THREE.DirectionalLight('#fff3e5',1.85);
  const rim=new THREE.DirectionalLight('#c7e5ff',2.1);
  key.position.set(-3,6,8);
  rim.position.set(3,3,-5);
  scene.add(key,rim,new THREE.HemisphereLight('#ffffff','#d5e1ff',2.08));
  const stage=document.getElementById('character-stage');
  function resize(){
    const rect=stage.getBoundingClientRect();
    const width=window.innerWidth,height=window.innerHeight;
    const centerY=rect.top+rect.height*.495;
    const portrait=window.matchMedia('(max-width:700px) and (orientation:portrait)').matches;
    const span=Math.max(1,Math.min(rect.height*.83,width*(portrait?1.22:.68),690));
    const halfFov=THREE.MathUtils.degToRad(camera.fov/2);
    const distance=height*1.575/(span*Math.tan(halfFov));
    camera.setViewOffset(width,height,0,height/2-centerY,width,height);
    camera.position.set(0,1.62,distance);
    camera.lookAt(0,1.56,0);
    paintStage(backdrop,width,height,centerY,span);
  }
  return {scene,camera,resize};
}

export async function createCharacterPicker(renderer,gameScene,onSelect){
  const $=id=>document.getElementById(id);
  const dialog=$('character-panel');
  const options=[...dialog.querySelectorAll('input[name="character"]')];
  const confirm=$('character-confirm');
  const message=$('character-message');
  const cache=new Map();
  let stage,preview,selected=loadSelection(),player;
  let request=0,angle=0,drag=null;

  function load(id,progress){
    if(!cache.has(id)){
      const pending=characters[id].load(progress).catch(error=>{
        cache.delete(id);
        throw error;
      });
      cache.set(id,pending);
    }
    return cache.get(id);
  }

  function placePlayer(){
    const spec=characters[selected];
    player.root.position.set(0,.17,3);
    player.root.rotation.set(0,0,0);
    player.root.visible=true;
    player.resetPose();
    gameScene.add(player.root);
    onSelect(player);
    $('current-portrait').src='/models/'+selected+'-portrait.webp';
    $('current-character').textContent=spec.name;
    $('model-credit').textContent=spec.credit;
  }

  async function choose(id){
    const ticket=++request;
    const spec=characters[id];
    confirm.disabled=true;
    confirm.textContent='确认选择';
    angle=0;
    message.textContent='正在加载'+spec.name+'…';
    $('character-credit').textContent=spec.credit;
    $('character-notice').href=id==='maid'?'/models/whale-maid-NOTICE.txt':'/models/MODEL-NOTICE.txt';
    if(preview)stage.scene.remove(preview.root);
    preview=null;
    try{
      const model=await load(id);
      if(ticket!==request)return;
      preview=model;
      model.root.position.set(0,0,0);
      model.root.rotation.set(0,0,0);
      model.resetPose();
      stage.scene.add(model.root);
      message.textContent='左右拖动，旋转查看';
      confirm.disabled=false;
    }catch{
      if(ticket!==request)return;
      message.textContent='角色加载失败，请重试或选择另一个角色。';
      confirm.textContent='重新加载';
      confirm.disabled=false;
    }
  }

  function open(){
    stage??=createStage();
    gameScene.remove(player.root);
    document.body.classList.add('selecting-character');
    dialog.showModal();
    stage.resize();
    const current=options.find(option=>option.value===selected);
    current.checked=true;
    current.focus({preventScroll:true});
    void choose(selected);
  }
  function close(){
    ++request;
    drag=null;
    if(preview)stage.scene.remove(preview.root);
    preview=null;
    document.body.classList.remove('selecting-character');
    placePlayer();
    dialog.close();
    $('character-open').focus({preventScroll:true});
  }

  $('character-close').onclick=close;
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  for(const option of options)option.onchange=()=>void choose(option.value);
  confirm.onclick=()=>{
    const option=options.find(option=>option.checked);
    if(!preview){
      option.focus({preventScroll:true});
      void choose(option.value);
      return;
    }
    selected=option.value;
    player=preview;
    saveSelection(selected);
    close();
  };

  const area=$('character-stage');
  // A fast rotation can otherwise suppress the next tap as a scroll gesture.
  area.addEventListener('touchmove',event=>{
    if(event.cancelable)event.preventDefault();
  },{passive:false});
  area.onpointerdown=event=>{
    if(!event.isPrimary||!preview)return;
    area.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,start:event.clientX,angle};
  };
  area.onpointermove=event=>{
    if(drag?.id===event.pointerId)angle=drag.angle+(event.clientX-drag.start)*.013;
  };
  area.onlostpointercapture=()=>{drag=null;};
  window.addEventListener('resize',()=>{if(dialog.open)stage.resize();});

  try{
    player=await load(selected,event=>{
      if(event.total)$('loading').textContent='正在加载'+characters[selected].name+'… '+Math.round(event.loaded/event.total*100)+'%';
    });
  }catch(error){
    if(selected==='classic')throw error;
    selected='classic';
    player=await load(selected);
  }
  placePlayer();
  $('character-open').onclick=open;
  $('character-open').disabled=false;
  return {
    get isOpen(){return dialog.open;},
    render(time,dt){
      if(preview){
        preview.root.rotation.y=angle;
        preview.animate(time,false,0,false,dt);
      }
      renderer.render(stage.scene,stage.camera);
    }
  };
}
