import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdir,mkdtemp,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mode=process.argv[2]??'desktop';
const runtime=path.join(root,'.sites-runtime');
const origin='http://127.0.0.1:5174';
const nickname='鲸'+randomBytes(5).toString('hex');
const activeKey='deepseek-rice-run.account-active.v2';
await mkdir(runtime,{recursive:true});
const profile=await mkdtemp(path.join(runtime,'account-profile-check-'));
const browser=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',[
  '--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions','--mute-audio','--no-proxy-server',
  '--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'
],{windowsHide:true,stdio:'ignore'});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let socket;const errors=[];
try{
  let port;
  for(let i=0;i<100&&!port;i++){
    try{port=Number((await readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);}catch{}
    if(!port)await sleep(100);
  }
  if(!port)throw Error('browser did not start');
  const pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
  let next=0;const pending=new Map();
  socket.onmessage=e=>{
    const r=JSON.parse(e.data);
    if(r.id){const p=pending.get(r.id);if(p){pending.delete(r.id);r.error?p.reject(Error(r.error.message)):p.resolve(r.result);}}
    if(r.method==='Runtime.exceptionThrown')errors.push(r.params.exceptionDetails.exception?.description??r.params.exceptionDetails.text);
  };
  const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
  const js=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
  const wait=async(expression,timeout=20000)=>{
    const end=Date.now()+timeout;
    while(Date.now()<end){
      try{if(await js(expression))return;}
      catch(error){if(!/context was destroyed|Cannot find context/.test(error.message))throw error;}
      await sleep(150);
    }
    throw Error(['timeout: '+expression,...errors].join('\n'));
  };
  const visible=id=>`document.getElementById('${id}')&&!document.getElementById('${id}').classList.contains('hidden')`;
  const profileValue=`localStorage.getItem('${activeKey}')`;
  const nicknameValue="document.getElementById('player-name').textContent";
  const statsValue="['best-distance','best-rice','total-rice','total-tokens'].map(id=>document.getElementById(id).textContent).join('|')";
  const ready="document.getElementById('loading').classList.contains('hidden')";
  const startEnabled="!document.getElementById('start').disabled";
  const reload=async()=>{
    const time=await js('performance.timeOrigin');
    await call('Page.reload');
    await wait(`performance.timeOrigin!==${time}&&document.readyState==='complete'`,30000);
  };
  const click=async id=>{
    const {nodes}=await call('Accessibility.getFullAXTree');
    const dom=await call('DOM.getDocument');
    const match=await call('DOM.querySelector',{nodeId:dom.root.nodeId,selector:'#'+id});
    const node=await call('DOM.describeNode',{nodeId:match.nodeId});
    const accessible=nodes.find(n=>n.backendDOMNodeId===node.node.backendNodeId&&!n.ignored);
    if(!accessible)throw Error('inaccessible: '+id);
    const box=(await call('DOM.getBoxModel',{backendNodeId:accessible.backendDOMNodeId})).model.content;
    const x=(box[0]+box[2]+box[4]+box[6])/4,y=(box[1]+box[3]+box[5]+box[7])/4;
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  };
  const shot=async name=>{const r=await call('Page.captureScreenshot',{format:'png'});await writeFile(path.join(profile,name+'.png'),Buffer.from(r.data,'base64'));};
  await Promise.all([call('Page.enable'),call('Runtime.enable'),call('Network.enable')]);
  await call('Network.setBlockedURLs',{urls:['https://api.deepseek-rice-run.xyz/*']});
  await call('Emulation.setDeviceMetricsOverride',{width:mode==='mobile'?390:1440,height:mode==='mobile'?844:900,deviceScaleFactor:1,mobile:mode==='mobile'});
  await call('Page.navigate',{url:origin+'/'});
  await wait(`location.origin===${JSON.stringify(origin)}&&document.readyState==='complete'`,10000);
  await wait(visible('nickname-panel'),10000);
  await wait(ready,30000);
  await click('nickname-input');await call('Input.insertText',{text:nickname});
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowUp',code:'ArrowUp',windowsVirtualKeyCode:38});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowUp',code:'ArrowUp',windowsVirtualKeyCode:38});
  if(await js("document.body.classList.contains('playing')"))throw Error('nickname typing triggered gameplay');
  await click('nickname-save');
  await wait("document.getElementById('nickname-panel').classList.contains('hidden')");
  if(await js(nicknameValue)!==nickname)throw Error('nickname not shown at home');
  const savedProfile=await js(profileValue);
  if(!savedProfile)throw Error('player was not saved');
  await shot('home');
  await click('leaderboard-toggle');await wait(visible('leaderboard-panel'));
  await wait("document.getElementById('leaderboard-status').textContent!=='正在加载排行榜…'");
  await click('leaderboard-close');
  await click('start');
  await wait("document.body.classList.contains('playing')&&parseInt(document.getElementById('distance').textContent)>35");
  if(await js(`document.body.innerText.includes(${JSON.stringify(nickname)})`))throw Error('nickname leaked into playing view');
  if(await js("getComputedStyle(document.getElementById('home-totals')).display!=='none'"))throw Error('lifetime totals shown during run');
  await shot('play');
  await wait(visible('over-panel'),60000);
  await click('home');await wait("document.body.classList.contains('is-home')");
  await click('leaderboard-toggle');
  await wait(`document.querySelector('#leaderboard-list .is-me')?.innerText.includes(${JSON.stringify(nickname)})`,15000);
  await shot('leaderboard');
  await click('leaderboard-rice');
  await wait("document.getElementById('leaderboard-list').innerText.includes('吃白饭数：')",15000);
  await click('leaderboard-close');
  const savedStats=await js(statsValue);
  await reload();
  await wait(`${ready}&&${startEnabled}`,30000);
  if(await js(visible('nickname-panel')))throw Error('nickname was not restored');
  if(await js(profileValue)!==savedProfile)throw Error('reloading changed the player');
  if(await js(statsValue)!==savedStats)throw Error('reloading changed the player stats');
  await call('Storage.clearDataForOrigin',{origin,storageTypes:'local_storage'});
  if(await js(profileValue))throw Error('the isolated profile was not cleared');
  await reload();
  await wait(`${ready}&&${visible('nickname-panel')}`,30000);
  await click('nickname-input');await call('Input.insertText',{text:nickname});
  await click('nickname-save');
  await wait("document.getElementById('nickname-error').textContent==='此昵称已占用'");
  if(!await js(visible('nickname-panel')))throw Error('registration accepted an occupied nickname');
  await click('nickname-mode');
  if(await js("document.getElementById('nickname-input').value")!==nickname)throw Error('nickname changed when switching to login');
  await click('nickname-save');
  await wait(startEnabled,30000);
  if(await js(profileValue)!==savedProfile)throw Error('login did not restore the same player');
  if(await js(statsValue)!==savedStats)throw Error('login did not restore the server scores');
  if(await js('document.documentElement.scrollWidth>innerWidth'))throw Error('horizontal overflow');
  if(errors.length)throw Error(errors.join('\n'));
  console.log(JSON.stringify({mode,firstNickname:true,typingSafe:true,homeOnly:true,rankingsLoaded:true,recordUploaded:true,reloadPersists:true,duplicateRejected:true,loginAfterStorageReset:true,serverScoresRestored:true,errors}));
}finally{socket?.close();browser.kill();}
