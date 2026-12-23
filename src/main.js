import './style.css';
import * as THREE from 'three';
import { LANES, newRun, stepRun, takeHit,collectPickup,escapeChase } from './game-state.mjs';
import { userPerson, riceBasin } from './models.js';
import {createRunWorld,TUNNEL_ENTRY} from './run-world.js';
import {makeJetpackPickup,makeFlightGear,jetpackSchedule,launchFlight,flightStep,flightSpeed,flightTilt,airTokens,FLIGHT_DISTANCE} from './jetpack.js';
import {createBufferedVoicePlayer} from './voices.js';
import {createActionSounds} from './action-sounds.js';
import {createTrainImpactStars} from './train-impact-stars.js';
import {shieldBasin} from './shield-basin.js';
import {makeMagnetPickup} from './magnet-pickup.js';
import {collectMagnetLoot,isRegularPickup,magnetTimeRemaining,startMagnet,MAGNET_RADIUS} from './magnet.js';
import {oncomingPlacement,updateOncoming,isTrainSurface,carriedPickupPosition} from './traffic.js';
import {createCharacterPicker} from './character-picker.js';
import { finishRun } from './records.js';
import {PLAYER_Z,surfaceAt,stepVertical,stepRunnerOnTrack,jumpRunner,terrainCollision,isTrainObstacle} from './terrain.js';
import {SEGMENT_LENGTH} from './course.js';
import {createRunCourseSession,FIRST_NEON_SEGMENT,NEON_DISTANCE} from './preset-course.js';
import {animateHazard,rollerZ} from './night-hazards.js';
import {requestRoofLaneChange} from './roof-transfer.js';
import {createAccountClient} from './account-client.js';
import {createHomeUI} from './home-ui.js';

const $=id=>document.getElementById(id);
const IMPACT_STARS_HEAD_OFFSET=1.45;
const ranking=createAccountClient();
const homeUI=createHomeUI(ranking);
const canvas=$('world');
let renderer;
try {
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
} catch(e) {
  $('loading').classList.add('hidden');$('error').classList.remove('hidden');
  $('error-message').textContent='浏览器未能启用 3D 图形，请开启硬件加速后刷新。';
}
$('reload').onclick=()=>location.reload();
if(renderer) boot().catch(error=>{
  $('loading').classList.add('hidden');$('error').classList.remove('hidden');
  $('error-message').textContent='角色加载失败，请刷新重试。'+(error?.message||'');
});

async function boot() {
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  const scene=new THREE.Group();
  const world=createRunWorld(renderer,scene);
  const visibilityDistance=world.scene.fog.far;
  const camera=new THREE.PerspectiveCamera(52,1,.1,230);
  const audioContext=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
  const voices=createBufferedVoicePlayer(audioContext),actionSounds=createActionSounds(audioContext);
  const unlockAudio=()=>{if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});};
  $('start').disabled=true;$('loading').textContent='鲸鱼娘正在赶来…';
  let girl;
  const picker=await createCharacterPicker(renderer,scene,model=>{girl=model;},ranking,showRecords);
  await voices.ready;
  const user=userPerson();
  const catchScene=new THREE.Scene();
  const catchCamera=new THREE.OrthographicCamera(-1,1,1,-1,.1,30);
  catchCamera.position.z=8;
  const keyLight=new THREE.DirectionalLight('#fff3e4',2.05);
  const rimLight=new THREE.DirectionalLight('#c2deff',2.15);
  keyLight.position.set(-4,5,6);
  rimLight.position.set(3,3,-5);
  catchScene.add(keyLight,rimLight,new THREE.HemisphereLight('#f7faff','#c8d3fa',1.55));
  function framePursuer(){
    const screen=canvas.getBoundingClientRect();
    const card=$('over-panel').getBoundingClientRect();
    const beside=innerWidth>=740;
    const figureHeight=beside
      ? Math.min(screen.height*.75,card.left*1.32,675)
      : Math.min(screen.width*.96,Math.max(0,card.top-53)*1.55);
    const center=beside?card.left-figureHeight*.34-24:screen.width/2;
    const floor=beside?screen.height*.54+figureHeight*.5:card.top+figureHeight*.36;
    const unit=3.12/Math.max(figureHeight,1);
    catchCamera.left=-center*unit;
    catchCamera.right=(screen.width-center)*unit;
    catchCamera.top=floor*unit;
    catchCamera.bottom=(floor-screen.height)*unit;
    catchCamera.updateProjectionMatrix();
  }
  const contact=new THREE.Mesh(new THREE.CircleGeometry(.65,32),new THREE.MeshBasicMaterial({color:'#354f67',transparent:true,opacity:.17,depthWrite:false}));contact.rotation.x=-Math.PI/2;contact.position.set(0,.15,3);scene.add(contact);
  const shieldAura=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:'#82dfff',transparent:true,opacity:.04,depthWrite:false}));
  shieldAura.scale.set(1.05,1.7,1.05);shieldAura.visible=false;scene.add(shieldAura);
  let state='ready',run=newRun(),lane=1,height=0,slideTime=0,rows=0,toastTimer=0,nextSegment=0,cameraBase=0,pendingLane=null,shieldFlash=0;
  let returnLane=lane;
  const runner={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'};
  const chaser={height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'};
  let course;
  const startCourse=createRunCourseSession();
  const objects=[],particles=[],magnetFlights=[];
  const gear=makeFlightGear();
  let jetFlight=null,nextJetpack;
  let muted=false,uiTime=0,musicStarted=false;
  const music=$('bgm');music.volume=.25;
  const tracks=[
    {id:'b-robo',title:'おさんぽ、ビーロボ三悪',src:'/audio/background.mp3'},
    {id:'let-me-go',title:'大肥鱼 · Let Me Go',src:'/audio/let-me-go.m4a'}
  ];
  const musicKey='deepseek-rice-run.music.v1';
  let trackIndex=0;
  try{trackIndex=Math.max(0,tracks.findIndex(track=>track.id===localStorage.getItem(musicKey)));}catch{}
  function selectMusic(index,remember=false){
    trackIndex=index;const track=tracks[trackIndex],next=tracks[(trackIndex+1)%tracks.length];
    music.pause();music.src=track.src;music.load();
    $('music-title').textContent=track.title;$('music-title').title=track.title;
    $('next-music').title=`下一首：${next.title}`;
    $('next-music').setAttribute('aria-label',`切换背景音乐，下一首：${next.title}`);
    if(remember){try{localStorage.setItem(musicKey,track.id);}catch{}}
  }
  selectMusic(trackIndex);
  $('next-music').onclick=()=>{
    selectMusic((trackIndex+1)%tracks.length,true);playMusic();
    if(state==='playing')canvas.focus({preventScroll:true});
  };
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const impactStars=createTrainImpactStars({reducedMotion:reduced});
  const impactAnchor=new THREE.Vector3();
  scene.add(impactStars.root);
  const aim=new THREE.Vector3(),cameraTarget=new THREE.Vector3();
  function resize(){
    renderer.setSize(innerWidth,Math.max(innerHeight,innerWidth<=600?580:540),false);
    camera.aspect=canvas.clientWidth/canvas.clientHeight;
    camera.updateProjectionMatrix();
    if(state==='over')framePursuer();
  }
  window.addEventListener('resize',resize);resize();

  function playMusic(){
    if(muted||state==='paused'||document.hidden)return;
    musicStarted=true;music.play()?.catch(()=>{});
  }
  $('sound').onclick=()=>{
    muted=!muted;$('sound').textContent=muted?'♪':'♫';
    $('sound').setAttribute('aria-label',muted?'开启声音':'关闭声音');
    $('sound').setAttribute('aria-pressed',String(!muted));
    $('sound').title=muted?'开启背景音乐和音效':'关闭背景音乐和音效';
    voices.setMuted(muted);actionSounds.setMuted(muted);
    if(muted)music.pause();else{unlockAudio();playMusic();}
  };
  function toast(message,duration=2){$('toast').textContent=message;$('toast').classList.remove('hidden');toastTimer=duration;}
  function addObstacle(type,obstacleLane,z,options={}){const mesh=world.obstacle(type,rows,options);mesh.position.set(LANES[obstacleLane],.17+(options.base??0),z);mesh.visible=z+(options.length??8)/2>-visibilityDistance;scene.add(mesh);objects.push({mesh,type,lane:obstacleLane,z,previousZ:z,checked:false,...options});}
  function addRice(riceLane,z,y=.9,carrier=null,carrierOffset=0){const mesh=riceBasin();mesh.position.set(LANES[riceLane],y,z);scene.add(mesh);objects.push({mesh,type:'rice',lane:riceLane,z,y,carrier,carrierOffset,phase:Math.random()*6.28});}
  function addToken(tokenLane,z,y=.9){const mesh=world.coin();mesh.position.set(LANES[tokenLane],y,z);scene.add(mesh);objects.push({mesh,type:'token',lane:tokenLane,z,y,phase:Math.random()*6.28});}
  function addShield(shieldLane,z,y=.9){const mesh=shieldBasin();mesh.position.set(LANES[shieldLane],y,z);scene.add(mesh);objects.push({mesh,type:'shield',lane:shieldLane,z,y,phase:Math.random()*6.28});}
  function addMagnet(magnetLane,z,y=.9){const mesh=makeMagnetPickup();mesh.position.set(LANES[magnetLane],y,z);scene.add(mesh);objects.push({mesh,type:'magnet',lane:magnetLane,z,y,phase:Math.random()*6.28});}
  function addJetpack(lane,z){
    const mesh=makeJetpackPickup();
    mesh.position.set(LANES[lane],1.14,z);scene.add(mesh);
    objects.push({type:'jetpack',mesh,lane,z,previousZ:z,y:1.14});
  }
  function spawnSegment(index,distance=run.distance){
    const segment=course.next(),anchor=PLAYER_Z+distance-index*SEGMENT_LENGTH;
    rows=index;
    const jet=nextJetpack(segment);
    if(jet)addJetpack(jet.lane,anchor-jet.offset);
    if(jetFlight?.landingIndex===index)jetFlight.landingLane=segment.entryLane;
    for(const o of segment.obstacles){
      if(o.type==='oncoming'){const placement=oncomingPlacement(o,index*SEGMENT_LENGTH,distance);addObstacle(o.type,o.lane,placement.z,placement);}
      else addObstacle(o.type,o.lane,anchor-o.offset,o);
    }
    for(const r of segment.rice){
      const carrier=r.carrierId?objects.find(o=>o.trainId===r.carrierId):null;
      const position=carrier?carriedPickupPosition(r,carrier):{lane:r.lane,z:anchor-r.offset,y:r.y};
      addRice(position.lane,position.z,position.y,carrier,r.carrierOffset);
    }
    for(const t of segment.tokens)addToken(t.lane,anchor-t.offset,t.y);
    for(const s of segment.shields)addShield(s.lane,anchor-s.offset,s.y);
    for(const m of segment.magnets??[])addMagnet(m.lane,anchor-m.offset,m.y);
  }
  function releaseObject(obj){
    scene.remove(obj.mesh);
  }
  function removeObject(i){releaseObject(objects[i]);objects.splice(i,1);}
  function clearObjects(){
    gear.clear();jetFlight=null;
    document.body.classList.remove('flying','pursued');
    user.root.visible=false;
    contact.visible=true;
    girl.root.rotation.x=0;
    for(const obj of objects)releaseObject(obj);
    objects.length=0;
    for(const flight of magnetFlights)scene.remove(flight.mesh);
    magnetFlights.length=0;
    for(const p of particles){scene.remove(p.mesh);p.mesh.geometry.dispose();p.mesh.material.dispose();}
    particles.length=0;
  }
  function setStats(){
    $('distance').innerHTML=`${Math.floor(run.distance)} <small>m</small>`;$('rice').innerHTML=`${run.rice} <small>盆</small>`;
    $('tokens').innerHTML=`${run.tokens} <small>枚</small>`;
    $('shields').textContent=`${run.shields}/3`;$('shield-stock').classList.toggle('full',run.shields===3);
    const magnetSeconds=Math.ceil(magnetTimeRemaining(run));
    $('magnet-status').classList.toggle('hidden',magnetSeconds===0);
    if(magnetSeconds>0)$('magnet-countdown').textContent=`${magnetSeconds} 秒`;
    if(jetFlight){
      const remaining=Math.max(0,jetFlight.end-run.distance);
      $('chase-text').textContent=remaining<=48?'准备降落':'喷气火箭';
      $('chase-gap').textContent=Math.ceil(remaining)+' m';
      $('chase-fill').style.width=(remaining/FLIGHT_DISTANCE*100)+'%';
    }else if(run.chaseUntil>run.time){
      const left=run.chaseUntil-run.time;
      $('chase-gap').textContent='再坚持 '+Math.ceil(left)+' 秒';
      $('chase-fill').style.width=(100*left/run.chaseDuration)+'%';
    }
  }
  function showRecords(){
    const records=ranking.getScores();
    $('best-distance').innerHTML=`${records.maxDistance} <small>米</small>`;
    $('best-rice').innerHTML=`${records.maxRice} <small>盆</small>`;
    $('record-status').textContent=records.played?'个人最佳':'等待第一局';
    const rice=records.totalRice.toLocaleString('zh-CN');
    const tokens=records.totalTokens.toLocaleString('zh-CN');
    const wallet=ranking.getWallet();
    $('total-rice').textContent=wallet.rice.toLocaleString('zh-CN');
    $('total-tokens').textContent=wallet.tokens.toLocaleString('zh-CN');
    $('end-total-rice').textContent=rice;
    $('end-total-tokens').textContent=tokens;
  }
  function homeCamera(){
    const landscape=innerWidth>innerHeight&&innerHeight<=530;
    const mobile=innerWidth<=600&&!landscape;
    const shift=landscape?-1.38:!mobile&&innerWidth<=1000?-1.05:0;
    cameraTarget.set(shift,mobile?2.2:1.95,mobile?10:9.1);
    aim.set(shift,mobile ? .3 : 1.6,3);
  }
  function showHome(){
    world.reset();
    voices.reset();actionSounds.setEnabled(false);actionSounds.reset();
    impactStars.reset();
    shieldFlash=0;shieldAura.visible=false;
    clearObjects();state='ready';run=newRun();run.status='ready';lane=1;height=0;slideTime=0;toastTimer=0;cameraBase=0;pendingLane=null;
    returnLane=lane;
    Object.assign(runner,{height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground',roofTransfer:null});Object.assign(chaser,{height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'});
    girl.root.visible=true;girl.root.position.set(0,.17,3);girl.root.rotation.set(0,0,0);
    girl.body.position.set(0,0,0);girl.body.rotation.set(0,0,0);girl.body.scale.set(1,1,1);girl.resetPose?.();
    user.root.visible=false;user.root.position.set(0,.16,8.1);
    contact.position.set(0,.15,3);contact.scale.setScalar(1);contact.material.opacity=.17;
    for(const id of ['over-panel','pause-panel','toast'])$(id).classList.add('hidden');
    $('start-panel').classList.remove('hidden');$('pause').disabled=true;
    document.body.classList.remove('playing','game-over','hit');document.body.classList.add('is-home');
    setStats();showRecords();
    for(let i=0;i<5;i++)addToken(1,-9-i*2.5);
    addRice(1,-28);
    addObstacle('train',0,-22);addObstacle('barrier',2,-15);
    homeCamera();camera.position.copy(cameraTarget);camera.lookAt(aim);
  }
  function startRun(){
    if(picker.isOpen||!picker.canPlay()||!homeUI.requireNickname())return;
    world.reset();
    unlockAudio();voices.reset();actionSounds.reset();actionSounds.setEnabled(true);
    impactStars.reset();
    shieldFlash=0;shieldAura.visible=false;
    clearObjects();run=newRun({openingChase:true});state='playing';lane=1;height=0;slideTime=0;rows=0;nextSegment=2;cameraBase=0;pendingLane=null;
    returnLane=lane;
    course=startCourse();
    nextJetpack=jetpackSchedule(TUNNEL_ENTRY);
    Object.assign(runner,{height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground',roofTransfer:null});Object.assign(chaser,{height:0,velocity:0,grounded:true,surface:'ground',base:0,supportHeight:0,supportType:'ground'});
    girl.root.position.set(0,.17,3);girl.root.rotation.set(0,Math.PI,0);girl.body.rotation.set(0,0,0);girl.body.scale.set(1,1,1);girl.head.rotation.set(0,0,0);
    girl.resetPose?.();
    scene.add(user.root);
    user.root.visible=false;
    user.root.rotation.y=Math.PI;
    user.root.position.set(0,.16,11);
    for(const id of ['start-panel','over-panel','pause-panel'])$(id).classList.add('hidden');
    document.body.classList.remove('is-home','game-over');document.body.classList.add('playing');$('pause').disabled=false;$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label','暂停游戏');
    setStats();
    spawnSegment(0);spawnSegment(1);beginChase(true);
    voices.say('start');playMusic();canvas.focus({preventScroll:true});
  }
  $('start').onclick=startRun;$('restart').onclick=startRun;
  $('home').onclick=()=>{showHome();$('start').focus({preventScroll:true});};
  function pause(){if(state==='playing'){state='paused';run.status='paused';music.pause();voices.setPaused(true);actionSounds.setEnabled(false);$('pause-panel').classList.remove('hidden');$('pause').textContent='▷';$('pause').setAttribute('aria-label','继续游戏');}else if(state==='paused'){state='playing';run.status='playing';unlockAudio();voices.setPaused(false);actionSounds.setEnabled(true);playMusic();$('pause-panel').classList.add('hidden');$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label','暂停游戏');canvas.focus({preventScroll:true});}}
  $('pause').onclick=pause;$('resume').onclick=pause;
  document.addEventListener('visibilitychange',()=>{if(document.hidden){music.pause();voices.setPaused(true);actionSounds.setEnabled(false);if(state==='playing')pause();}else if(state!=='paused'){unlockAudio();voices.setPaused(false);actionSounds.setEnabled(state==='playing');if(musicStarted)playMusic();}});
  window.addEventListener('blur',()=>{if(state==='playing')pause();});
  async function playMovementSound(play){
    if(muted)return;
    if(audioContext.state==='suspended'){
      const triggeredAt=performance.now(),currentRun=run;
      try{await audioContext.resume();}catch{return;}
      // A late unlock must not replay an old input in a later action or run.
      if(state!=='playing'||run!==currentRun||performance.now()-triggeredAt>180)return;
    }
    play();
  }
  function act(action){
    if(state!=='playing')return;
    if(jetFlight){
      if(jetFlight.end-run.distance>48){
        if(action==='left')lane=Math.max(0,lane-1);
        if(action==='right')lane=Math.min(2,lane+1);
      }
      return;
    }
    if(action==='left'||action==='right'){
      const target=Math.max(0,Math.min(2,lane+(action==='left'?-1:1)));
      pendingLane=null;
      if(target!==lane){const request=requestRoofLaneChange(runner,objects,lane,target,PLAYER_Z,run.speed,girl.root.position.x);lane=request.lane;pendingLane=request.pending;}
    }
    if(action==='jump'&&jumpRunner(runner)){
      if(pendingLane!==null){lane=pendingLane;pendingLane=null;}
      slideTime=0;
      void playMovementSound(actionSounds.jump);
    }
    if(action==='slide'&&(runner.grounded||runner.roofTransfer)){
      if(slideTime<=0)void playMovementSound(actionSounds.roll);
      slideTime=.8;
    }
    if(action==='slide'&&!runner.grounded&&!runner.roofTransfer)runner.velocity=-12;
  }
  const keyMap={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'jump',w:'jump',W:'jump',' ':'jump',ArrowDown:'slide',s:'slide',S:'slide'};
  window.addEventListener('keydown',e=>{
    if(picker.isOpen||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target.isContentEditable||homeUI.modalOpen())return;
    if(e.target instanceof HTMLButtonElement&&[' ','Enter'].includes(e.key))return;
    if(keyMap[e.key]){e.preventDefault();if(e.repeat)return;if(state==='ready'&&(e.key===' '||e.key==='ArrowUp'))startRun();else act(keyMap[e.key]);}
    if((e.key==='p'||e.key==='P'||e.key==='Escape')&&!e.repeat)pause();
    if(e.key==='Enter'&&state==='over')startRun();
  });
  for(const btn of document.querySelectorAll('[data-action]'))btn.addEventListener('pointerdown',e=>{e.preventDefault();act(btn.dataset.action);});
  let pointer;
  canvas.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointerup',e=>{if(!pointer)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.max(Math.abs(dx),Math.abs(dy))>24)act(Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'jump':'slide');else if(state==='playing')act('jump');});
  canvas.addEventListener('pointercancel',()=>{pointer=null;});

  function burst(x,y,z){
    if(reduced)return;
    for(let i=0;i<7;i++){const mesh=new THREE.Mesh(new THREE.SphereGeometry(.06,5,4),new THREE.MeshBasicMaterial({color:i%2?'#fff5d6':'#8adfff'}));mesh.position.set(x,y,z);scene.add(mesh);particles.push({mesh,vx:(Math.random()-.5)*3,vy:2+Math.random()*2,vz:(Math.random()-.5)*3,life:.5});}
  }
  function touchesPickup(pickup,x){
    return pickup.previousZ<PLAYER_Z+.55&&pickup.z>=PLAYER_Z-.55&&
      Math.abs(x-LANES[pickup.lane])<1&&Math.abs(height+.88-pickup.y)<.83;
  }
  function activateMagnet(index){
    const magnet=objects[index];
    burst(magnet.mesh.position.x,magnet.mesh.position.y,magnet.z);
    removeObject(index);
    startMagnet(run);
    actionSounds.token();
    setStats();
  }
  function launch(index){
    removeObject(index);
    escapeChase(run);
    document.body.classList.remove('pursued');
    jetFlight=launchFlight(run.distance,lane);
    slideTime=0;pendingLane=null;
    runner.roofTransfer=null;
    gear.wear(girl);
    contact.visible=false;user.root.visible=false;
    $('chase-fill').style.background='#ffc067';
    document.body.classList.add('flying');
    void playMovementSound(actionSounds.jump);
    toast('喷气火箭点火！左右换道收集银币',1.65);
    setStats();
  }
  function land(){
    gear.clear();jetFlight=null;
    user.root.visible=false;contact.visible=true;
    girl.root.rotation.x=0;
    returnLane=lane;
    document.body.classList.remove('flying');
    setStats();
  }
  function pullNearbyLoot(x){
    const center={x,y:height+.88,z:PLAYER_Z};
    const collected=collectMagnetLoot(run,objects,center);
    if(!collected.length)return;
    const pulled=new Set(collected);
    for(let i=objects.length-1;i>=0;i--){
      const pickup=objects[i];
      if(!pulled.has(pickup))continue;
      const mesh=pickup.mesh;
      const from=mesh.position.clone();
      const distance=Math.hypot(from.x-center.x,from.y-center.y,from.z-center.z);
      // Leave the original mesh in the scene until it actually reaches the runner.
      const duration=reduced?.24:.32+.19*Math.min(1,distance/MAGNET_RADIUS);
      const lift=reduced?0:Math.min(2.35,.42+distance*.13);
      magnetFlights.push({mesh,from,scale:mesh.scale.clone(),time:0,duration,lift});
      objects.splice(i,1);
    }
    if(collected.some(pickup=>pickup.type==='rice'))voices.say('laugh');
    setStats();
  }
  function updateMagnetFlights(dt){
    for(let i=magnetFlights.length-1;i>=0;i--){
      const flight=magnetFlights[i];
      flight.time+=dt;
      const progress=Math.min(1,flight.time/flight.duration);
      const easing=reduced?progress:progress*(.64+.36*progress);
      const arc=4*progress*(1-progress)*flight.lift;
      flight.mesh.position.set(
        THREE.MathUtils.lerp(flight.from.x,girl.root.position.x,easing),
        THREE.MathUtils.lerp(flight.from.y,girl.root.position.y+(slideTime>0?.65:1.35)*girl.root.scale.y,easing)+arc,
        THREE.MathUtils.lerp(flight.from.z,PLAYER_Z,easing)
      );
      if(!reduced)flight.mesh.rotation.y+=dt*5;
      flight.mesh.scale.copy(flight.scale).multiplyScalar(1-.68*THREE.MathUtils.smoothstep(progress,.72,1));
      if(progress===1){
        scene.remove(flight.mesh);
        magnetFlights.splice(i,1);
      }
    }
  }
  function beginChase(opening=false){
    // The collision handler has already resolved the runner's recovery lane.
    const x=LANES[lane],z=opening?7.8:10.8;
    const floor=surfaceAt(objects,x,z);
    Object.assign(chaser,{height:floor.height,velocity:0,grounded:true,surface:floor.type,
      base:floor.height,supportHeight:floor.height,supportType:floor.type});
    user.root.position.set(x,.16+floor.height,z);
    user.material.opacity=0;
    user.material.depthWrite=false;
    user.root.visible=true;
    document.body.classList.add('pursued');
    $('chase-text').textContent=opening?'梁武峰正在追你！':'梁武峰追上来了！';
    $('chase-fill').style.background='#ffb291';
    setStats();
  }
  function updateChase(dt){
    const remaining=run.chaseUntil-run.time;
    if(remaining<=0||jetFlight){
      if(user.root.visible){
        user.root.visible=false;
        document.body.classList.remove('pursued');
      }
      return;
    }
    const opening=run.hits===0;
    const enter=THREE.MathUtils.smoothstep(run.chaseDuration-remaining,0,opening?.45:.95);
    const retreat=THREE.MathUtils.smoothstep(remaining,0,opening?1.25:1.8);
    const presence=enter*retreat;
    const position=user.root.position;
    position.z=THREE.MathUtils.lerp(10.8,7.95,opening?retreat:presence);
    position.x=THREE.MathUtils.damp(position.x,LANES[lane],9,dt);
    if(chaser.grounded&&chaser.surface==='train'&&surfaceAt(objects,position.x,position.z-3).height<chaser.height-.5)jumpRunner(chaser);
    stepVertical(chaser,objects,position.x,position.z,dt);
    position.y=.16+chaser.height;
    user.animate(run.time,true,dt);
    const insideTrain=objects.some(o=>isTrainSurface(o)&&Math.abs(position.x-LANES[o.lane])<1.04&&
      Math.abs(position.z-o.z)<(o.length??8)/2&&chaser.height<(o.roof??3)-.015);
    const separation=THREE.MathUtils.smoothstep(Math.abs(position.x-girl.root.position.x),.3,1.3);
    const opacity=insideTrain?0:presence*(chaser.height>height+.4?.16:.62+.27*separation);
    user.material.opacity=opacity;
    user.material.depthWrite=false;
  }
  function hit(keepTrainImpact=false){
    const result=takeHit(run);
    if(result==='ignored')return;
    voices.damage(result);
    if(result==='shielded'){shieldFlash=.5;setStats();toast(`铁盆挡住了！还剩 ${run.shields} 个`,1.5);return;}
    document.body.classList.add('hit');setTimeout(()=>document.body.classList.remove('hit'),450);
    if(result==='caught'){
      state='over';actionSounds.setEnabled(false,{keepTrainImpact});$('pause').disabled=true;$('toast').classList.add('hidden');toastTimer=0;
      document.body.classList.remove('playing','pursued');document.body.classList.add('game-over');
      setStats();
      const result=finishRun(ranking.getScores(),run.distance,run.rice);
      void ranking.submitRun({distance:result.distance,rice:result.rice,tokens:run.tokens}).then(showRecords);
      showRecords();
      $('end-distance').textContent=result.distance;$('end-rice').textContent=result.rice;
      $('end-tokens').textContent=run.tokens;
      for(const [id,fresh] of [['distance-record',result.distanceRecord],['rice-record',result.riceRecord]]){
        $(id).textContent=fresh?'✦ 新纪录':'未破纪录';$(id).classList.toggle('new-record',fresh);
      }
      $('over-title').textContent=result.distanceRecord||result.riceRecord?'新纪录，饭没白吃！':'这顿饭，值了。';
      $('over-panel').classList.remove('hidden');$('restart').focus({preventScroll:true});
      catchScene.add(user.root);
      user.root.position.set(0,0,0);
      user.root.rotation.y=.6;
      user.root.visible=true;
      user.material.opacity=1;
      user.material.depthWrite=true;
      framePursuer();
      $('chase-text').textContent='梁武峰抓到你了';$('chase-gap').textContent='再来一局';$('chase-fill').style.width='100%';
    }else beginChase();
  }
  function animateCharacter(character,t,running,air=0,sliding=false,dt=1/60,flying=false){
    if(character.animate){character.animate(t,running,air,sliding,dt,flying);return;}
    const pace=t*(running?13:2),stride=running?.72:.07;
    character.arms.forEach((arm,i)=>arm.rotation.x=Math.sin(pace+i*Math.PI)*stride);
    character.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(pace+i*Math.PI)*stride);
    character.body.position.y=running?Math.abs(Math.sin(pace))*.048:Math.sin(pace)*.035;
    if(character.head){
      character.body.rotation.x=sliding?-.75:air>0?-.1:running?.07:0;
      character.body.scale.y=sliding?.49:1;
      if(air>0){character.legs[0].rotation.x=-.63;character.legs[1].rotation.x=.36;character.arms[0].rotation.x=-1;character.arms[1].rotation.x=-.85;}
      character.locks.forEach((l,i)=>{l.rotation.x=Math.sin(pace*.72+i)*.08+(running?.12:0);l.rotation.z=Math.sin(pace*.55+i*2)*.06;});
      character.tail.rotation.x=Math.sin(pace*.65)*.14;character.tail.rotation.z=Math.sin(pace*.6)*.18;
      character.head.rotation.z=Math.sin(pace*.4)*.022;
    }
  }
  // The imported model keeps its own bone animation and appearance.
  const clock=new THREE.Clock();let elapsed=0;
  function frame(){
    const frameTime=clock.getDelta(),dt=Math.min(frameTime,.04);elapsed+=dt;
    if(picker.isOpen){
      picker.render(elapsed,dt);
      requestAnimationFrame(frame);
      return;
    }
    let trainCollision=false;
    if(state==='playing'){
      stepRun(run,dt,flightSpeed(jetFlight,run.distance));const motion=run.speed*dt;
      if(world.update(run.distance,motion,objects))setStats();
      // Do not show any of the new hazards while the old neighbourhood is visible.
      if((nextSegment<FIRST_NEON_SEGMENT||run.distance>=NEON_DISTANCE)&&
        run.distance+visibilityDistance+30>=nextSegment*SEGMENT_LENGTH)spawnSegment(nextSegment++,run.distance-motion);
      if(pendingLane!==null){const request=requestRoofLaneChange(runner,objects,lane,pendingLane,PLAYER_Z,run.speed,girl.root.position.x);lane=request.lane;pendingLane=request.pending;}
      for(const o of objects){
        o.previousZ=o.z;
        if(o.type==='oncoming')updateOncoming(o,run.distance);
        else if(o.type==='roller'){
          o.trackZ=(o.trackZ??o.z)+motion;
          o.z=rollerZ(o.trackZ);
        }else if(o.carrier)o.z=carriedPickupPosition(o,o.carrier,run.distance).z;
        else o.z+=motion;
        if(o.type==='drone'||o.type==='roller'||o.type==='shutter')animateHazard(o,run.speed,run.time);
        o.mesh.position.z=o.z;o.mesh.visible=o.z+(o.length??1)/2>-visibilityDistance;
      }
      slideTime=Math.max(0,slideTime-dt);
      if(jetFlight){
        if(jetFlight.end-run.distance<=48)lane=jetFlight.landingLane;
        airTokens(jetFlight,run.distance,addToken);
        gear.burn(run.time,reduced);
      }
      const oldX=girl.root.position.x;
      const intendedX=THREE.MathUtils.damp(oldX,LANES[lane],16,dt);
      const {x,lane:resolvedLane,support,impact}=jetFlight?
        flightStep(jetFlight,runner,run.distance,intendedX,lane):
        stepRunnerOnTrack(runner,objects,{x:intendedX,lane,returnLane,dt});
      if(jetFlight&&run.distance>=jetFlight.end)land();
      lane=resolvedLane;
      girl.root.position.x=x;height=runner.height;
      if(impact||Math.abs(x-LANES[lane])<.04)returnLane=lane;
      if(impact){
        pendingLane=null;slideTime=0;
        trainCollision=true;
        impactStars.trigger();
        actionSounds.trainImpact();
        if(!impact.checked){impact.checked=true;hit(true);}
      }
      girl.root.position.y=.17+height;girl.root.rotation.z=THREE.MathUtils.damp(girl.root.rotation.z,(oldX-LANES[lane])*.07,10,dt);
      if(jetFlight)cameraBase=height;
      girl.root.visible=Boolean(impact)||run.invulnerable<=0||Math.floor(elapsed*14)%2===0;
      contact.position.set(girl.root.position.x,.15+support.height,PLAYER_Z);contact.scale.setScalar(Math.max(.4,1-(height-support.height)*.13));contact.material.opacity=Math.max(.03,.17-(height-support.height)*.05);
      animateCharacter(girl,run.time,true,runner.grounded?0:.1,slideTime>0,dt,!!jetFlight);
      if(jetFlight)gear.pose(girl,flightTilt(jetFlight,run.distance));
      if(state==='playing'){
        updateChase(dt);
        const magnet=objects.findIndex(o=>o.type==='magnet'&&touchesPickup(o,x));
        if(magnet>=0)activateMagnet(magnet);
        const pack=objects.findIndex(o=>o.type==='jetpack'&&touchesPickup(o,x));
        if(pack>=0&&!jetFlight)launch(pack);
        if(magnetTimeRemaining(run)>0)pullNearbyLoot(x);
      }
      for(let i=objects.length-1;i>=0&&state==='playing';i--){
        const o=objects[i],previous=o.previousZ;
        const regularPickup=isRegularPickup(o.type);
        if(o.type==='jetpack'){
          o.mesh.rotation.y=Math.sin(elapsed*2)*.48;
          o.mesh.position.y=o.y+Math.sin(elapsed*3)*.09;
        }else if(regularPickup||o.type==='magnet'){
          o.mesh.rotation.y+=dt*(o.type==='token'?1.8:1.2);o.mesh.position.y=o.y+Math.sin(elapsed*3+o.phase)*.06;
          if(regularPickup&&touchesPickup(o,x)&&collectPickup(run,o.type)){
            if(o.type==='rice')voices.say('laugh');else actionSounds.token();
            if(o.type==='shield')setStats();
            burst(o.mesh.position.x,o.mesh.position.y,o.z);removeObject(i);continue;
          }
        }else if(!jetFlight&&!isTrainObstacle(o)){
          const depth=(o.length??.7)/2,crossed=previous<=PLAYER_Z+depth&&o.z>=PLAYER_Z-depth;
          const sampled=o.z>PLAYER_Z+depth?{...o,z:PLAYER_Z}:o;
          if(!o.checked&&crossed&&terrainCollision({x:girl.root.position.x,height,sliding:slideTime>0},sampled)){o.checked=true;hit();}
        }
        if(o.z-(o.length??1)/2>24)removeObject(i);
      }
      uiTime+=dt;if(uiTime>.1){setStats();uiTime=0;}
      if(state==='playing')actionSounds.update(dt,{running:true,grounded:runner.grounded,sliding:slideTime>0,speed:run.speed,surface:runner.surface});
    }else if(state==='ready'){
      animateCharacter(girl,elapsed,false,0,false,dt);
      girl.root.rotation.y=0;
    }else if(state==='over'){
      girl.root.visible=true;
      girl.head.rotation.y=THREE.MathUtils.damp(girl.head.rotation.y,-.65,3,dt);
      user.root.rotation.y=THREE.MathUtils.damp(user.root.rotation.y,.29,7,dt);
      user.animate(elapsed,false,dt);
    }
    if(state!=='paused')shieldFlash=Math.max(0,shieldFlash-dt);
    if(impactStars.root.visible){
      girl.head.getWorldPosition(impactAnchor);
      impactStars.update(trainCollision||state==='paused'?0:frameTime,
        impactAnchor.x,impactAnchor.y+(girl.impactHeadOffset??IMPACT_STARS_HEAD_OFFSET),impactAnchor.z);
    }
    shieldAura.visible=state!=='ready'&&(run.shields>0||shieldFlash>0);
    shieldAura.scale.set(1.05,1.7,1.05).multiplyScalar(girl.root.scale.y);
    shieldAura.position.copy(girl.root.position);shieldAura.position.y+=1.55*girl.root.scale.y;shieldAura.material.opacity=.04+shieldFlash*.3;
    if(state!=='paused'){
      updateMagnetFlights(dt);
      for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt;p.vy-=5*dt;p.mesh.position.x+=p.vx*dt;p.mesh.position.y+=p.vy*dt;p.mesh.position.z+=p.vz*dt;p.mesh.scale.setScalar(Math.max(.01,p.life*2));if(p.life<=0){scene.remove(p.mesh);p.mesh.geometry.dispose();p.mesh.material.dispose();particles.splice(i,1);}}
      if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').classList.add('hidden');}
    }
    const mobile=innerWidth<=600;
    if(state==='ready'){
      homeCamera();
    }else {
      const tilt=flightTilt(jetFlight,run.distance);
      cameraBase=THREE.MathUtils.damp(cameraBase,runner.base??0,4,dt);
      // Keep the rear runner in frame on an outer rail in portrait mode.
      const follow=(camera.aspect<.85&&run.chaseUntil>run.time&&!jetFlight) ? .64 : .22;
      cameraTarget.set(girl.root.position.x*follow,6.3+cameraBase+tilt*1.15,14.3);
      aim.set(girl.root.position.x*.18,1.15+cameraBase-tilt*2.8,-13);
    }
    camera.position.lerp(cameraTarget,1-Math.exp(-dt*3));camera.lookAt(aim);
    renderer.render(world.scene,camera);
    if(state==='over'){
      renderer.autoClear=false;
      renderer.clearDepth();
      renderer.render(catchScene,catchCamera);
      renderer.autoClear=true;
    }
    requestAnimationFrame(frame);
  }
  showHome();
  void world.prepareNight(camera).catch(error=>console.warn('Night scene precompile failed',error));
  homeUI.setReady(true);
  homeUI.setProfileCallback(()=>{
    showRecords();
    if(state==='ready')void picker.syncProfile(ready=>homeUI.setReady(ready));
  });
  $('loading').classList.add('hidden');requestAnimationFrame(frame);
}
