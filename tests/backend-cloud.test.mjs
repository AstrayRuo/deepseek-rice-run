import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, appendFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createFileJournal } from '../backend/file-store.mjs';
import { createFcHandler, handler } from '../backend/index.mjs';

const playerId='10000000-0000-4000-8000-000000000001';
const auth=`Bearer ${playerId}.${'d'.repeat(64)}`;
const scores={played:10,maxDistance:900,maxRice:40,totalRice:70,totalTokens:7};
function event(method,path,body,base64=false,queryParameters={}) {
  return Buffer.from(JSON.stringify({version:'v1',rawPath:path,requestContext:{http:{method}},headers:{Authorization:auth,Origin:'https://deepseek-rice-run.xyz'},body:base64?Buffer.from(JSON.stringify(body)).toString('base64'):body===undefined?'':JSON.stringify(body),isBase64Encoded:base64,queryParameters}));
}
test('FC capitalized headers and base64 body register and publish actual disk-backed scores',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'whale-fc-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  const invoke=createFcHandler(createFileJournal(join(dir,'events')));
  const registered=await invoke(event('POST','/api/profiles',{nickname:'函数鱼'},true));
  assert.equal(registered.statusCode,200);
  assert.deepEqual(JSON.parse(registered.body),{playerId,nickname:'函数鱼'});
  assert.equal((await invoke(event('POST','/scores',scores,true))).statusCode,200);
  const ranked=await invoke(event('GET','/api/leaderboard',undefined,false,{board:'rice'}));
  assert.equal(ranked.isBase64Encoded,false);
  assert.deepEqual(JSON.parse(ranked.body).entries,[{rank:1,playerId,nickname:'函数鱼',value:40}]);
  assert.equal((await invoke(Buffer.from('{'))).statusCode,400);
  const oversized=JSON.parse(event('POST','/profiles',{nickname:'鱼'.repeat(1400)},true));
  assert.equal((await invoke(oversized)).statusCode,413);
});

test('FC gateway CORS stays single-valued while the service still rejects unlisted origins',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'whale-fc-cors-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  const invoke=createFcHandler(createFileJournal(join(dir,'events')));
  for(const method of ['GET','OPTIONS']){
    const response=await invoke(event(method,'/api/health'));
    assert.equal(response.statusCode,200);
    // FC's custom-domain gateway appends its own CORS headers to the handler's.
    const wireHeaders=[['Access-Control-Allow-Origin','https://deepseek-rice-run.xyz'],...Object.entries(response.headers)];
    assert.equal(wireHeaders.filter(([key])=>key.toLowerCase()==='access-control-allow-origin').length,1);
    assert.equal(Object.keys(response.headers).some(key=>key.toLowerCase().startsWith('access-control-')),false);
  }
  const denied=JSON.parse(event('POST','/api/profiles',{nickname:'不允许的来源'}));
  denied.headers.Origin='https://unlisted.example';
  assert.equal((await invoke(denied)).statusCode,403);
  const ranked=await invoke(event('GET','/api/leaderboard',undefined,false,{board:'distance'}));
  assert.equal(JSON.parse(ranked.body).total,0);
});

// An HTTP OSS protocol fixture replaces only the unavailable external service.
// The production SDK signs and issues real requests; state is stored on real disk.
async function ossFixture(t) {
  const dir=await mkdtemp(join(tmpdir(),'whale-oss-'));const path=join(dir,'events');
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const observations=[];let conflicts=0;let queue=Promise.resolve();let unavailable=false;
  const server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const chunks=[];for await(const chunk of req)chunks.push(chunk);
    const data=Buffer.concat(chunks);
    const error=(code,status)=>{res.writeHead(status,{'Content-Type':'application/xml'});res.end(`<Error><Code>${code}</Code><Message>fixture service error</Message><RequestId>test</RequestId><HostId>localhost</HostId></Error>`);};
    if(unavailable) {error('AccessDenied',403);return;}
    if(url.pathname !== '/events.ndjson'){error('NoSuchKey',404);return;}
    if(req.method==='GET') {
      try {const bytes=await readFile(path);res.writeHead(200,{'Content-Length':bytes.length});res.end(bytes);}
      catch(errorValue) {if(errorValue.code==='ENOENT')error('NoSuchKey',404);else error('InternalError',500);}
      return;
    }
    if(req.method !== 'POST' || !url.searchParams.has('append')){error('MethodNotAllowed',405);return;}
    const operation=queue.then(async()=>{
      const previous=await readFile(path).catch(errorValue=>{if(errorValue.code==='ENOENT')return Buffer.alloc(0);throw errorValue;});
      if(Number(url.searchParams.get('position')) !== previous.length){conflicts++;error('PositionNotEqualToLength',409);return;}
      observations.push({position:previous.length,acl:req.headers['x-oss-object-acl'],authorization:req.headers.authorization,sts:req.headers['x-oss-security-token']});
      await appendFile(path,data);
      res.writeHead(200,{'x-oss-next-append-position':String(previous.length+data.length)});res.end();
    });
    queue=operation.catch(()=>{});await operation;
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  return {endpoint:`http://127.0.0.1:${server.address().port}`,path,observations,get conflicts(){return conflicts;},deny(){unavailable=true;}};
}
test('real ali-oss append protocol persists FC state, retries conflicts, never uses PutObject, and hides persistence errors',async t=>{
  const fixture=await ossFixture(t);
  const envNames=['BOARD_BUCKET','BOARD_KEY','BOARD_REGION','BOARD_ENDPOINT'];
  const old=Object.fromEntries(envNames.map(name=>[name,process.env[name]]));
  t.after(()=>{for(const name of envNames)if(old[name]===undefined)delete process.env[name];else process.env[name]=old[name];});
  Object.assign(process.env,{BOARD_BUCKET:'test-whale-board',BOARD_KEY:'events.ndjson',BOARD_REGION:'oss-cn-hongkong',BOARD_ENDPOINT:fixture.endpoint});
  const context={credentials:{accessKeyId:'test-access-id',accessKeySecret:'test-access-secret',securityToken:'test-temporary-token'}};
  assert.equal((await handler(event('POST','/profiles',{nickname:'云鱼'}),context)).statusCode,200);
  const responses=await Promise.all([
    handler(event('POST','/scores',{...scores,maxDistance:5000,maxRice:1}),context),
    handler(event('POST','/scores',{...scores,maxDistance:1,maxRice:99}),context)
  ]);
  assert.equal(responses.every(r=>r.statusCode===200),true);
  assert.ok(fixture.conflicts>0);
  for(const board of ['distance','rice']){
    const r=await handler(event('GET','/leaderboard',undefined,false,{board}),context);
    assert.equal(JSON.parse(r.body).entries[0].value,board==='distance'?5000:99);
  }
  const before=await readFile(fixture.path,'utf8');
  await handler(event('POST','/scores',{...scores,maxDistance:5000,maxRice:99}),context);
  assert.equal(await readFile(fixture.path,'utf8'),before);
  assert.equal(fixture.observations[0].acl,'private');
  assert.ok(fixture.observations.every(o=>o.authorization.startsWith('OSS4-HMAC-SHA256 ')));
  assert.ok(fixture.observations.every(o=>o.sts==='test-temporary-token'));
  fixture.deny();
  const failure=await handler(event('GET','/health'),context);
  assert.equal(failure.statusCode,503);
  assert.equal(failure.body.includes('test-access'),false);
  assert.equal(failure.body.includes('AccessDenied'),false);
});

test('missing FC role credentials produces safe 503 and malformed event produces 400',async()=>{
  assert.equal((await handler(event('GET','/health'),{})).statusCode,503);
  assert.equal((await handler(Buffer.from('{'),{})).statusCode,400);
});
