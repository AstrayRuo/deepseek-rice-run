import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { createHttpService } from '../backend/http.mjs';
import { createFileJournal } from '../backend/file-store.mjs';

const ids = ['00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000003'];
const tokens = ['a'.repeat(64),'b'.repeat(64),'c'.repeat(64)];
const snapshot = (overrides={}) => ({played:1,maxDistance:100,maxRice:3,totalRice:3,totalTokens:1,...overrides});
async function setup(t) {
  const dir = await mkdtemp(join(tmpdir(),'whale-board-'));
  t.after(() => rm(dir,{recursive:true,force:true}));
  const path=join(dir,'events.ndjson');
  const make = () => createHttpService(createFileJournal(path));
  let service=make();
  return {path, restart(){service=make();}, async call(method,path,body,index=0,headers={}) {
    const response=await service({method,path,body:body===undefined?'':JSON.stringify(body),headers:{Authorization:`Bearer ${ids[index]}.${tokens[index]}`,...headers}});
    return {...response,data:JSON.parse(response.body)};
  }, get service(){return service;}};
}

test('independent distance and rice rankings allow identical nicknames and omit unplayed players',async t=>{
  const f=await setup(t);
  for(let i=0;i<3;i++) assert.equal((await f.call('POST','/api/profiles',{nickname:'  肥鱼  '},i)).statusCode,200);
  await f.call('POST','/scores',snapshot({maxDistance:400,maxRice:2}),0);
  await f.call('POST','/scores',snapshot({maxDistance:200,maxRice:9}),1);
  const distance=(await f.call('GET','/leaderboard?board=distance')).data;
  const rice=(await f.call('GET','/api/leaderboard?board=rice')).data;
  assert.deepEqual(distance,{board:'distance',page:1,pageSize:50,total:2,entries:[{rank:1,playerId:ids[0],nickname:'肥鱼',value:400},{rank:2,playerId:ids[1],nickname:'肥鱼',value:200}]});
  assert.deepEqual(rice.entries.map(x=>[x.playerId,x.value]),[[ids[1],9],[ids[0],2]]);
  assert.equal(JSON.stringify(distance).includes('Hash'),false);
  assert.equal(JSON.stringify(rice).includes(tokens[0]),false);
});

test('credentials isolate rename, score and deletion; only SHA256 token persisted',async t=>{
  const f=await setup(t);
  await f.call('POST','/profiles',{nickname:'甲'});
  const wrong={Authorization:`Bearer ${ids[0]}.${tokens[1]}`};
  for(const [method,path,body] of [['POST','/profiles',{nickname:'冒名'}],['POST','/scores',snapshot()],['DELETE','/profiles',undefined]]) assert.equal((await f.call(method,path,body,0,wrong)).statusCode,401);
  assert.equal((await f.call('POST','/scores',snapshot(),1)).statusCode,401);
  const disk=await readFile(f.path,'utf8');
  assert.equal(disk.includes(tokens[0]),false);
  assert.match(disk,/[a-f0-9]{64}/);
});

test('registration and cumulative snapshots are idempotent across restart and older values never regress',async t=>{
  const f=await setup(t);
  await f.call('POST','/profiles',{nickname:'甲'});
  await f.call('POST','/scores',snapshot({played:8,maxDistance:1234,maxRice:27,totalRice:91,totalTokens:18}));
  const before=await readFile(f.path,'utf8');
  await f.call('POST','/scores',snapshot({played:8,maxDistance:1234,maxRice:27,totalRice:91,totalTokens:18}));
  await f.call('POST','/scores',snapshot());
  await f.call('POST','/profiles',{nickname:'甲'});
  assert.equal(await readFile(f.path,'utf8'),before);
  f.restart();
  assert.equal((await f.call('GET','/leaderboard?board=distance')).data.entries[0].value,1234);
  assert.equal((await f.call('GET','/leaderboard?board=rice')).data.entries[0].value,27);
  const renamed=await f.call('POST','/profiles',{nickname:'乙'});
  assert.deepEqual(renamed.data,{playerId:ids[0],nickname:'乙'});
  assert.equal((await f.call('GET','/leaderboard?board=distance')).data.entries[0].value,1234);
});

test('all cumulative counters survive restart and repeat import without being added twice',async t=>{
  const f=await setup(t);
  await f.call('POST','/profiles',{nickname:'历史鱼'});
  const imported=snapshot({played:12,maxDistance:1200,maxRice:30,totalRice:200,totalTokens:24});
  const first=await f.call('POST','/scores',imported);
  assert.deepEqual(first.data,{playerId:ids[0],...imported});
  f.restart();
  const older=await f.call('POST','/scores',snapshot({played:3,totalRice:20,totalTokens:2}));
  assert.deepEqual(older.data,{playerId:ids[0],...imported});
  const same=await f.call('POST','/scores',imported);
  assert.deepEqual(same.data,{playerId:ids[0],...imported});
  assert.equal((await readFile(f.path,'utf8')).trim().split('\n').length,2);
});

test('concurrent transactions reread after conflict and retain independent maxima',async t=>{
  const f=await setup(t);
  await f.call('POST','/profiles',{nickname:'并发鱼'});
  const second=createHttpService(createFileJournal(f.path));
  const requests=Array.from({length:20},(_,i)=>({method:'POST',path:'/scores',headers:{authorization:`Bearer ${ids[0]}.${tokens[0]}`},body:JSON.stringify(snapshot({played:i+1,maxDistance:i===0?7777:100,maxRice:i===19?88:3,totalRice:i+1,totalTokens:i+1}))}));
  const responses=await Promise.all(requests.map((req,i)=>(i%2?second:f.service)(req)));
  assert.equal(responses.every(x=>x.statusCode===200),true);
  f.restart();
  assert.equal((await f.call('GET','/leaderboard?board=distance')).data.entries[0].value,7777);
  assert.equal((await f.call('GET','/leaderboard?board=rice')).data.entries[0].value,88);
  const current=await f.call('POST','/scores',snapshot({played:0,maxDistance:0,maxRice:0,totalRice:0,totalTokens:0}));
  assert.deepEqual(current.data,{playerId:ids[0],played:20,maxDistance:7777,maxRice:88,totalRice:20,totalTokens:20});
  const disk=await readFile(f.path,'utf8');
  assert.doesNotThrow(()=>disk.trim().split('\n').map(JSON.parse));
});

test('ties keep competition ranks across page boundaries and deletion isolates caller',async t=>{
  const f=await setup(t);
  for(let i=0;i<3;i++) {
    await f.call('POST','/profiles',{nickname:`鱼${i}`},i);
    await f.call('POST','/scores',snapshot({maxDistance:i<2?500:100}),i);
  }
  assert.deepEqual((await f.call('GET','/leaderboard?board=distance&pageSize=1&page=2')).data.entries,[{rank:1,playerId:ids[1],nickname:'鱼1',value:500}]);
  assert.equal((await f.call('GET','/leaderboard?board=distance&pageSize=1&page=3')).data.entries[0].rank,3);
  assert.equal((await f.call('DELETE','/profiles',undefined,1)).statusCode,200);
  assert.equal((await f.call('GET','/leaderboard?board=distance')).data.total,2);
  assert.deepEqual((await f.call('GET','/leaderboard?board=distance')).data.entries.map(x=>x.playerId),[ids[0],ids[2]]);
  f.restart();
  assert.equal((await f.call('GET','/leaderboard?board=distance')).data.total,2);
});

test('invalid numbers, nickname, credentials, query and malformed JSON receive controlled errors',async t=>{
  const f=await setup(t);
  for(const nickname of ['',null,5,'x'.repeat(17)]) assert.equal((await f.call('POST','/profiles',{nickname})).statusCode,400);
  await f.call('POST','/profiles',{nickname:'合法'});
  for(const bad of [-1,0.1,Number.MAX_SAFE_INTEGER+1,'3',null]) assert.equal((await f.call('POST','/scores',snapshot({maxRice:bad}))).statusCode,400);
  for(const body of [{},[],null]) assert.equal((await f.call('POST','/scores',body)).statusCode,400);
  for(const url of ['/leaderboard?board=no','/leaderboard?board=distance&page=0','/leaderboard?board=rice&page=1.1','/leaderboard?board=rice&pageSize=-1']) assert.equal((await f.call('GET',url)).statusCode,400);
  assert.equal((await f.call('GET','/absent')).statusCode,404);
  assert.equal((await f.call('POST','/profiles',{nickname:'甲'},0,{Authorization:'Bearer invalid'})).statusCode,401);
  assert.equal((await f.service({method:'POST',path:'/profiles',headers:{authorization:`Bearer ${ids[0]}.${tokens[0]}`},body:'{'})).statusCode,400);
});

test('malformed request paths receive 400 instead of a persistence error',async t=>{
  const f=await setup(t);
  assert.equal((await f.service({method:'GET',path:'http://[',headers:{}})).statusCode,400);
});

test('CORS denies unexpected origin and accepts capitalized headers, preflight and page-size cap',async t=>{
  const f=await setup(t);
  assert.equal((await f.call('GET','/health',undefined,0,{Origin:'https://bad.example'})).statusCode,403);
  const r=await f.call('OPTIONS','/profiles',undefined,0,{Origin:'https://deepseek-rice-run.xyz'});
  assert.equal(r.statusCode,200);
  assert.equal(r.headers['Access-Control-Allow-Origin'],'https://deepseek-rice-run.xyz');
  assert.match(r.headers['Access-Control-Allow-Headers'],/Authorization/);
  assert.match(r.headers['Access-Control-Allow-Methods'],/DELETE/);
  assert.equal(r.headers['Cache-Control'],'no-store');
  assert.equal(r.headers.Vary,'Origin');
  assert.equal((await f.call('GET','/leaderboard?board=rice&pageSize=1000')).data.pageSize,100);
  const health=await f.call('GET','/health');
  assert.deepEqual(health.data,{ok:true,service:'whale-rice-rankings'});
});

test('oversized UTF8 bodies return 413 and corrupt or inaccessible persistence returns 503 without internals',async t=>{
  const f=await setup(t);
  assert.equal((await f.call('POST','/profiles',{nickname:'鱼'.repeat(1400)})).statusCode,413);
  await writeFile(f.path,'{"partial":');
  const broken=await f.call('GET','/health');
  assert.equal(broken.statusCode,503);
  assert.equal(broken.body.includes(f.path),false);
  assert.equal((await f.call('GET','/leaderboard?board=distance')).statusCode,503);
  const inaccessible=createHttpService(createFileJournal(join(f.path,'cannot','events')));
  assert.equal((await inaccessible({method:'GET',path:'/health',headers:{}})).statusCode,503);
});

test('real local HTTP roundtrip exposes shared scores across clients',async t=>{
  const f=await setup(t);
  const server=createServer(async(req,res)=>{
    const chunks=[];for await(const chunk of req) chunks.push(chunk);
    const r=await f.service({method:req.method,path:req.url,headers:req.headers,body:Buffer.concat(chunks).toString('utf8')});
    res.writeHead(r.statusCode,r.headers);res.end(r.body);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const url=`http://127.0.0.1:${server.address().port}`;
  const headers={Authorization:`Bearer ${ids[0]}.${tokens[0]}`,'Content-Type':'application/json'};
  assert.equal((await fetch(`${url}/profiles`,{method:'POST',headers,body:JSON.stringify({nickname:'联网鱼'})})).status,200);
  assert.equal((await fetch(`${url}/scores`,{method:'POST',headers,body:JSON.stringify(snapshot({maxDistance:321}))})).status,200);
  const r=await fetch(`${url}/leaderboard?board=distance`);
  assert.equal((await r.json()).entries[0].value,321);
});
