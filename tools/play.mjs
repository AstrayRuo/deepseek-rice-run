import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {createInterface} from 'node:readline';
import {readFile, readdir} from 'node:fs/promises';
import {homedir} from 'node:os';
import {extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createApiHandler} from '../backend/dev.mjs';
import {createFileJournal} from '../backend/file-store.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const dataDir=join(process.env.LOCALAPPDATA||homedir(),'deepseek-rice-run');
const journal=createFileJournal(join(dataDir,'events.ndjson'));
const host='127.0.0.1';
const gameId='deepseek-rice-run-v1.21';
const files=new Map();
const contentTypes={
  '.html':'text/html; charset=utf-8', '.js':'application/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.webp':'image/webp',
  '.mp3':'audio/mpeg', '.m4a':'audio/mp4', '.glb':'model/gltf-binary',
  '.txt':'text/plain; charset=utf-8'
};

async function indexFiles(dir,prefix){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    if(entry.name.startsWith('.'))continue;
    const file=join(dir,entry.name);
    const route=prefix+'/'+entry.name;
    if(entry.isDirectory())await indexFiles(file,route);
    else if(entry.isFile()&&contentTypes[extname(file)])files.set(route,file);
  }
}

async function serveFile(req,res,route){
  const file=files.get(route);
  if(!file||!['GET','HEAD'].includes(req.method)){
    res.writeHead(404).end();
    return;
  }
  try{
    const data=await readFile(file);
    const headers={'Content-Type':contentTypes[extname(file)],'Cache-Control':'no-cache','Accept-Ranges':'bytes'};
    let status=200,body=data;
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    if(range&&req.method==='GET'){
      const start=Number(range[1]);
      const end=range[2]?Math.min(Number(range[2]),data.length-1):data.length-1;
      if(start>end){
        res.writeHead(416,{'Content-Range':'bytes */'+data.length}).end();
        return;
      }
      body=data.subarray(start,end+1);
      headers['Content-Range']='bytes '+start+'-'+end+'/'+data.length;
      status=206;
    }
    headers['Content-Length']=body.length;
    res.writeHead(status,headers);
    res.end(req.method==='HEAD'?undefined:body);
  }catch{
    res.writeHead(500).end('Game file unavailable');
  }
}

function openGame(url){
  console.log('游戏地址  '+url);
  if(process.env.RICE_RUN_NO_BROWSER==='1')return;
  const browser=spawn('explorer.exe',[url],{windowsHide:true,stdio:'ignore',detached:true});
  browser.on('error',()=>console.log('请复制上面的地址到浏览器打开。'));
  browser.unref();
}

async function launch(){
  await indexFiles(join(root,'public'),'');
  await indexFiles(join(root,'play'),'');
  const index=await readFile(files.get('/index.html'),'utf8');
  for(const path of ['/models/xiaofeiyu-v8.glb','/models/xiaofeiyu-portrait.webp','/models/whale-maid.glb','/models/whale-girl.glb','/models/pursuer.webp',
    ...Array.from(index.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),m=>m[1])]){
    if(!files.has(path))throw new Error('游戏文件缺失 '+path+'，请完整解压。');
  }
  files.set('/',files.get('/index.html'));
  for(let port=17823;port<17833;port++){
    const origin='http://'+host+':'+port;
    const api=createApiHandler(journal,{allowedOrigins:[origin]});
    const server=createServer((req,res)=>{
      if(req.headers.host!==host+':'+port||(req.headers.origin&&req.headers.origin!==origin)){
        res.writeHead(403).end();
        return;
      }
      const route=req.url.split('?')[0];
      if(route==='/local-game-id'){
        res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'}).end(gameId);
      }else if(route.startsWith('/api/')){
        api(req,res);
      }else{
        void serveFile(req,res,route);
      }
    });
    try{
      await new Promise((resolve,reject)=>{
        server.once('error',reject);
        server.listen(port,host,resolve);
      });
    }catch(error){
      if(error.code==='EACCES')continue;
      if(error.code!=='EADDRINUSE')throw error;
      try{
        const status=await fetch(origin+'/local-game-id',{redirect:'error',signal:AbortSignal.timeout(1200)});
        if(status.ok&&await status.text()===gameId){
          console.log('游戏已在运行，正在重新打开。');
          openGame(origin+'/');
          return;
        }
      }catch{ /* Unrelated local service. Try the next port. */ }
      continue;
    }
    try{
      await journal.readSnapshot();
    }catch(error){
      server.close();
      throw error;
    }
    console.log('游戏已启动。游玩时请保留这个窗口，按回车或关闭窗口即可停止服务。');
    openGame(origin+'/');
    const consoleInput=createInterface({input:process.stdin});
    consoleInput.once('line',()=>{
      consoleInput.close();
      server.close();
    });
    return;
  }
  throw new Error('本地端口暂时不可用，请稍后重试。');
}

launch().catch(error=>{
  console.error('启动失败，'+error.message);
  process.exitCode=1;
});
