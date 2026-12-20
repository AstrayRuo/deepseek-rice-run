import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHttpService} from '../backend/http.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mode=process.argv[2]??'desktop',base='http://127.0.0.1:5173',api=base+'/api';
const runtime=path.join(root,'.sites-runtime');await mkdir(runtime,{recursive:true});
const profile=await mkdtemp(path.join(runtime,'random-map-browser-'));
const browser=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--no-first-run','--disable-extensions','--mute-audio','--no-proxy-server','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const courseProbe=`
  const qaSegments=[];
  function findOpeningRamp(obstacles){
    const start=o=>o.offset-(o.length??.7)/2;
    const ramps=[];
    for(const stairs of obstacles){
      if(stairs.type!=='stairs')continue;
      const train=obstacles.find(o=>o.type==='train'&&o.trainId===stairs.trainId&&o.lane===stairs.lane);
      if(!train||Math.abs(stairs.offset+stairs.length/2-start(train))>1e-6)continue;
      const approach=start(stairs);
      const blocked=obstacles.some(o=>o.lane===stairs.lane&&o.trainId!==stairs.trainId&&start(o)<approach&&
        (o.type==='train'||o.type==='oncoming'||o.type==='stairs'||((o.type==='barrier'||o.type==='gate')&&(o.base??0)<2.6)));
      if(approach>=10&&!blocked)ramps.push({lane:stairs.lane,trainId:train.trainId,approach,roofStart:start(train),roofHeight:train.roof});
    }
    return ramps.sort((a,b)=>a.approach-b.approach)[0];
  }
  function recordCourseSegment(segment){
    if(segment.index===0)qaSegments.length=0;
    if(segment.index>=2)return;
    // Compare the materialized layout, excluding IDs, paint and pickup schedules.
    const obstacles=segment.obstacles.map(({type,lane,offset,length,roof,base,activateOffset,approachSpeed})=>
      ({type,lane,offset,length,roof,base,activateOffset,approachSpeed}));
    qaSegments[segment.index]={
      templateId:segment.templateId,
      safeLane:segment.safeLane,
      geometry:JSON.stringify(obstacles.map(obstacle=>JSON.stringify(obstacle)).sort()),
      ramp:segment.index===0?findOpeningRamp(segment.obstacles):null
    };
  }
  function openingMeshVisible(type){
    const ramp=qaSegments[0]?.ramp;
    return Boolean(ramp&&objects.some(o=>o.type===type&&o.trainId===ramp.trainId&&o.mesh.visible));
  }
  window.__randomMapQA={
    get:()=>({
      state,lane,distance:run.distance,openingId:course?.openingId,segments:qaSegments,
      height:runner.height,surface:runner.surface,hits:run.hits,
      roofTrainId:runner.surface==='train'?surfaceAt(objects,girl.root.position.x).object?.trainId:null,
      openingTrainVisible:openingMeshVisible('train'),
      openingStairsVisible:openingMeshVisible('stairs')
    }),
    finish:()=>{run.hits=1;run.shields=0;run.invulnerable=0;hit();}
  };
`;
let journalText='',journalPosition=0;
const mockApi=createHttpService({
  async readSnapshot(){return {position:journalPosition,text:journalText};},
  async append(position,line){
    if(position!==journalPosition)return false;
    journalText+=line;
    journalPosition+=Buffer.byteLength(line);
    return true;
  }
});
let socket,registered=false,report;
const errors=[],cloudRequests=[];
try{
  let port;for(let i=0;i<100&&!port;i++){try{port=Number((await readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);}catch{}if(!port)await sleep(100);}
  if(!port)throw Error('Isolated test browser did not start');
  const pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
  let next=0;const pending=new Map();
  const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
  socket.onmessage=e=>{
    const r=JSON.parse(e.data);
    if(r.id){const p=pending.get(r.id);if(p){pending.delete(r.id);r.error?p.reject(Error(r.error.message)):p.resolve(r.result);}}
    if(r.method==='Runtime.exceptionThrown')errors.push(r.params.exceptionDetails.exception?.description??r.params.exceptionDetails.text);
    if(r.method==='Fetch.requestPaused')void (async()=>{
      const {requestId,request}=r.params;
      if(request.url.startsWith('https://api.deepseek-rice-run.xyz/')){
        cloudRequests.push(request.url);
        await call('Fetch.fulfillRequest',{requestId,responseCode:503,responseHeaders:[{name:'Content-Type',value:'application/json'}],body:Buffer.from('{"error":"Cloud requests are blocked in this local test"}').toString('base64')});
      }else if(request.url.startsWith(api+'/')){
        const url=new URL(request.url);
        const response=await mockApi({method:request.method,path:url.pathname+url.search,headers:request.headers,body:request.postData});
        if(url.pathname==='/api/accounts/register'&&request.method==='POST'&&response.statusCode===201)registered=true;
        await call('Fetch.fulfillRequest',{
          requestId,responseCode:response.statusCode,
          responseHeaders:Object.entries(response.headers).map(([name,value])=>({name,value})),
          body:Buffer.from(response.body).toString('base64')
        });
      }else{
        const response=await fetch(request.url);
        const code=await response.text();
        const marker='  let course;';
        const spawn=/(?:const\s+segment\s*=\s*course\.next\(\))(?:\s*,[^;]*)?\s*;/;
        if(!response.ok||!code.includes(marker)||!spawn.test(code))throw Error('Course QA hook insertion point changed');
        // Inject probes only in the isolated browser's response.
        const observed=code.replace(marker,marker+courseProbe)
          .replace(spawn,statement=>statement+'\n    recordCourseSegment(segment);');
        await call('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'application/javascript'}],body:Buffer.from(observed).toString('base64')});
      }
    })().catch(error=>errors.push(error.message));
  };
  const js=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
  const wait=async(expression,timeout=20000)=>{
    const end=Date.now()+timeout;
    while(Date.now()<end){
      if(errors.length)throw Error(errors.join('\n'));
      if(await js(expression))return;
      await sleep(100);
    }
    throw Error('Timed out: '+expression);
  };
  const click=async id=>{
    const {root:document}=await call('DOM.getDocument');
    const {nodeId}=await call('DOM.querySelector',{nodeId:document.nodeId,selector:'#'+id});
    const {node}=await call('DOM.describeNode',{nodeId});
    const {nodes}=await call('Accessibility.getFullAXTree');
    if(!nodes.some(n=>n.backendDOMNodeId===node.backendNodeId&&!n.ignored))throw Error('Control not visible: '+id);
    const q=(await call('DOM.getBoxModel',{backendNodeId:node.backendNodeId})).model.content,x=(q[0]+q[2]+q[4]+q[6])/4,y=(q[1]+q[3]+q[5]+q[7])/4;
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  };
  const changeLane=async lane=>{
    if(lane===1)return;
    const key=lane===0?'ArrowLeft':'ArrowRight',windowsVirtualKeyCode=lane===0?37:39;
    await call('Input.dispatchKeyEvent',{type:'keyDown',key,code:key,windowsVirtualKeyCode});
    await call('Input.dispatchKeyEvent',{type:'keyUp',key,code:key,windowsVirtualKeyCode});
  };
  const shot=async name=>{const r=await call('Page.captureScreenshot',{format:'png'});await writeFile(path.join(runtime,mode+'-'+name+'.png'),Buffer.from(r.data,'base64'));};
  await Promise.all([call('Page.enable'),call('Runtime.enable')]);
  await call('Fetch.enable',{patterns:[{urlPattern:base+'/src/main.js*',requestStage:'Request'},{urlPattern:api+'/*',requestStage:'Request'},{urlPattern:'https://api.deepseek-rice-run.xyz/*',requestStage:'Request'}]});
  await call('Emulation.setDeviceMetricsOverride',{width:mode==='mobile'?390:1440,height:mode==='mobile'?844:900,deviceScaleFactor:1,mobile:mode==='mobile'});
  await call('Page.navigate',{url:base+'/'});
  await wait("document.getElementById('nickname-input')&&document.getElementById('loading').classList.contains('hidden')",30000);
  if(await js("!document.getElementById('error').classList.contains('hidden')"))throw Error('Model failed to load');
  await click('nickname-input');await call('Input.insertText',{text:mode==='mobile'?'随机地图手机测试':'随机地图桌面测试'});await click('nickname-save');
  await wait("document.getElementById('nickname-panel').classList.contains('hidden')");
  if(!registered)throw Error('Test account did not register');
  const seenLayouts=new Set(),starts=[];
  for(const [attempt,button] of ['start','restart','restart'].entries()){
    await click(button);
    await wait("window.__randomMapQA?.get().state==='playing'&&window.__randomMapQA.get().distance>4");
    const opening=await js('window.__randomMapQA.get()');
    const [first,second]=opening.segments;
    if(opening.openingId==null||first?.templateId!==opening.openingId||second?.templateId==null)throw Error('The run did not spawn the expected pair of presets');
    if(!first.ramp||!opening.openingTrainVisible||!opening.openingStairsVisible){
      throw Error('Opening preset lacks a reachable, visible train and stairs: '+first.templateId);
    }
    if(seenLayouts.has(first.geometry))throw Error('First segment geometry repeated within three starts');
    if(first.templateId===second.templateId||first.geometry===second.geometry)throw Error('Two adjacent segments used the same layout');
    seenLayouts.add(first.geometry);
    await changeLane(first.ramp.lane);
    if(attempt===0)await shot('opening-train');
    const roofReached=`(()=>{const p=window.__randomMapQA.get();return p.roofTrainId===${JSON.stringify(first.ramp.trainId)}&&p.height>=${first.ramp.roofHeight-.05};})()`;
    await wait(roofReached);
    const roof=await js('window.__randomMapQA.get()');
    if(roof.lane!==first.ramp.lane||roof.hits!==0||roof.distance>first.ramp.roofStart+6){
      throw Error('Did not reach the selected opening roof safely: '+JSON.stringify({preset:first.templateId,ramp:first.ramp,roof}));
    }
    await shot('preset-roof-'+(attempt+1));
    starts.push({openingId:opening.openingId,templateIds:[first.templateId,second.templateId],safeLanes:[first.safeLane,second.safeLane],
      rampLane:first.ramp.lane,roofHeight:roof.height,roofDistance:Math.round(roof.distance*100)/100,hits:roof.hits});
    await js('window.__randomMapQA.finish()');
    await wait("!document.getElementById('over-panel').classList.contains('hidden')");
  }
  await click('home');
  if(await js("!!document.querySelector('.route-hud,.stage-track,#stage-progress,#route-mode')"))throw Error('Movement status box still exists');
  if(await js("!!document.getElementById('stage-name')||/登车练习|车顶接力|错位飞跃|高低穿行|双列会车|第 \\d+ 段/.test(document.body.innerText)"))throw Error('Fixed map names still visible');
  if(await js('document.documentElement.scrollWidth>innerWidth'))throw Error('Horizontal overflow');
  if(errors.length||cloudRequests.length)throw Error(JSON.stringify({errors,cloudRequests}));
  report={mode,starts,distinctOpeningLayouts:seenLayouts.size,mapNamesRemoved:true,movementStatusRemoved:true,visibleOpeningTrains:true,actualRoofClimbs:true,mockedBackend:true,cloudRequests:0,errors};
}finally{
  socket?.close();browser.kill();
  if(report){await writeFile(path.join(runtime,mode+'-random-map-check.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));}
}
