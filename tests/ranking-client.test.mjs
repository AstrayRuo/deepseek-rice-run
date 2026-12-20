import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
const storage=()=>{const data=new Map();return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value),removeItem:key=>data.delete(key)};};
async function endpoint(t,respond){
  const received=[];
  const server=createServer(async(req,res)=>{
    let text='';for await(const part of req)text+=part;
    const request={path:req.url,method:req.method,headers:req.headers,body:text?JSON.parse(text):null};received.push(request);
    const answer=await respond(request);
    res.writeHead(answer?.status??200,{'Content-Type':'application/json'});
    res.end(JSON.stringify(answer?.body??{}));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));
  return {received,baseUrl:'http://127.0.0.1:'+server.address().port+'/api'};
}
const a={played:1,maxDistance:100,maxRice:3,totalRice:5,totalTokens:15};
const b={played:2,maxDistance:70,maxRice:6,totalRice:9,totalTokens:8};

test('nickname registration uses a persistent player proof without putting it into the public name',async t=>{
  const {createRankingClient}=await import('../src/ranking-client.js');
  const wire=await endpoint(t,()=>({body:{nickname:'小鲸鱼'}}));
  const store=storage(),client=createRankingClient({baseUrl:wire.baseUrl,storage:store});
  const profile=client.setNickname('小鲸鱼');await client.flush();
  assert.deepEqual(wire.received[0].body,{nickname:'小鲸鱼'});
  assert.equal(wire.received[0].headers.authorization,'Bearer '+profile.id+'.'+profile.token);
  const reloaded=createRankingClient({baseUrl:wire.baseUrl,storage:store});
  assert.deepEqual(reloaded.getProfile(),profile);
});

test('a failed score upload survives reload and retries one merged best snapshot',async t=>{
  const {createRankingClient}=await import('../src/ranking-client.js');
  let online=false;
  const wire=await endpoint(t,()=>online?{body:{ok:true}}:{status:503,body:{error:'暂时不可用'}});
  const store=storage(),client=createRankingClient({baseUrl:wire.baseUrl,storage:store});
  client.setNickname('饭盆大王');
  await client.submit(a);await client.submit(b);
  online=true;
  const recovered=createRankingClient({baseUrl:wire.baseUrl,storage:store});
  await recovered.flush();
  const uploaded=wire.received.filter(r=>r.path==='/api/scores').at(-1);
  assert.deepEqual(uploaded.body,{played:2,maxDistance:100,maxRice:6,totalRice:9,totalTokens:15});
  assert.equal(recovered.hasPending(),false);
});

test('an older upload completion cannot clear a newer queued personal best',async t=>{
  const {createRankingClient}=await import('../src/ranking-client.js');
  let release,arrived;const firstArrived=new Promise(resolve=>arrived=resolve);
  const wire=await endpoint(t,async req=>{
    if(req.path==='/api/scores'&&req.body.played===1){arrived();await new Promise(resolve=>release=resolve);}
    return {body:{ok:true}};
  });
  const client=createRankingClient({baseUrl:wire.baseUrl,storage:storage()});
  client.setNickname('鲸鱼');await client.flush();
  const first=client.submit(a);await firstArrived;
  const newer=client.submit(b);release();
  await Promise.all([first,newer]);
  assert.deepEqual(wire.received.filter(r=>r.path==='/api/scores').at(-1).body,{played:2,maxDistance:100,maxRice:6,totalRice:9,totalTokens:15});
  assert.equal(client.hasPending(),false);
});

test('board pagination reads the selected shared board and propagates server failures',async t=>{
  const {createRankingClient}=await import('../src/ranking-client.js');
  const wire=await endpoint(t,req=>req.path.includes('page=3')?{status:503,body:{error:'暂时不可用'}}:{body:{board:'rice',page:2,pageSize:50,total:51,entries:[{rank:51,playerId:'p',nickname:'饭王',value:8}]}});
  const client=createRankingClient({baseUrl:wire.baseUrl,storage:storage()});
  const result=await client.getLeaderboard('rice',2);
  assert.equal(result.entries[0].value,8);
  const url=new URL(wire.received[0].path,'http://local');
  assert.equal(url.searchParams.get('board'),'rice');assert.equal(url.searchParams.get('page'),'2');
  await assert.rejects(client.getLeaderboard('rice',3));
});
