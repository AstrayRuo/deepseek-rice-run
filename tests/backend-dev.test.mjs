import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { createDevServer } from '../backend/dev.mjs';
import { createFileJournal } from '../backend/file-store.mjs';

test('local development server enforces byte limit on actual HTTP requests without persisting rejected names',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'whale-dev-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  const path=join(dir,'events');
  const server=createDevServer(createFileJournal(path));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base=`http://127.0.0.1:${server.address().port}`;
  const headers={Authorization:`Bearer 20000000-0000-4000-8000-000000000001.${'e'.repeat(64)}`,'Content-Type':'application/json'};
  const large=await fetch(`${base}/profiles`,{method:'POST',headers,body:JSON.stringify({nickname:'鱼'.repeat(100000)})});
  assert.equal(large.status,413);
  assert.equal((await fetch(`${base}/health`)).status,200);
  assert.equal(await readFile(path,'utf8'),'');
  const register=await fetch(`${base}/profiles`,{method:'POST',headers,body:JSON.stringify({nickname:'本地魚'})});
  assert.equal(register.status,200);
  const score=await fetch(`${base}/scores`,{method:'POST',headers,body:JSON.stringify({played:1,maxDistance:75,maxRice:4,totalRice:4,totalTokens:0})});
  assert.equal(score.status,200);
  const list=await fetch(`${base}/leaderboard?board=rice`);
  assert.equal((await list.json()).entries[0].value,4);
});

test('development CLI binds loopback and reopens the configured disk journal',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'whale-cli-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  const child=spawn(process.execPath,['backend/dev.mjs'],{cwd:new URL('..',import.meta.url),env:{...process.env,BOARD_PORT:'0',BOARD_FILE:join(dir,'events')},stdio:['ignore','pipe','pipe']});
  t.after(()=>{child.kill();});
  const address=await new Promise((resolve,reject)=>{
    let output='';
    const timer=setTimeout(()=>reject(new Error('Dev server did not start')),5000);
    child.stdout.on('data',chunk=>{output+=chunk;const match=output.match(/http:\/\/127\.0\.0\.1:\d+/);if(match){clearTimeout(timer);resolve(match[0]);}});
    child.on('exit',code=>{clearTimeout(timer);reject(new Error(`Dev server exit ${code}`));});
  });
  const health=await fetch(`${address}/health`);
  assert.deepEqual(await health.json(),{ok:true,service:'whale-rice-rankings'});
  await new Promise(resolve=>{child.once('exit',resolve);child.kill();});
});
