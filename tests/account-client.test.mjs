import assert from 'node:assert/strict';
import test from 'node:test';
import {createAccountClient} from '../src/account-client.js';

const alice={id:'00000000-0000-4000-8000-000000000001',nickname:'鲸鱼'};
const bob={id:'00000000-0000-4000-8000-000000000002',nickname:'白饭'};
const empty={played:0,maxDistance:0,maxRice:0,totalRice:0,totalTokens:0};
const one={played:1,maxDistance:135,maxRice:2,totalRice:2,totalTokens:7};
const run={distance:135,rice:2,tokens:7};

function createStorage(){
  const data=new Map();
  return {
    get length(){return data.size;},
    key:index=>[...data.keys()][index]??null,
    getItem:key=>data.get(key)??null,
    setItem:(key,value)=>data.set(key,value),
    removeItem:key=>data.delete(key)
  };
}

function createClient(storage,respond){
  return createAccountClient({storage,baseUrl:'/api',fetcher:(url,options)=>{
    assert.equal(options.credentials,'omit');
    return respond(url,options.body?JSON.parse(options.body):null,options.method);
  }});
}

const json=(data,status=200)=>Response.json(data,{status});
const account=(profile,scores=empty,status=200)=>json({profile,scores},status);

test('registers and restores an account and only changes the saved profile after successful login',async()=>{
  const storage=createStorage();
  storage.setItem('deepseek-rice-run.player.v1',JSON.stringify({id:bob.id,nickname:bob.nickname}));
  const respond=(url,body,method)=>{
    if(url==='/api/accounts/register'){
      assert.equal(method,'POST');
      assert.deepEqual(body,{nickname:alice.nickname});
      return account(alice,empty,201);
    }
    if(url==='/api/accounts/login'){
      assert.equal(method,'POST');
      return body.nickname===bob.nickname?account(bob):json({error:'找不到此昵称'},404);
    }
    assert.equal(url,`/api/accounts/${alice.id}`);
    assert.equal(method,'GET');
    return account(alice,one);
  };
  const client=createClient(storage,respond);
  assert.equal(client.getProfile(),null);
  assert.deepEqual(await client.register('  鲸鱼  '),alice);
  assert.equal(client.isRemembered(),true);
  const reloaded=createClient(storage,respond);
  assert.deepEqual(reloaded.getProfile(),alice);
  assert.deepEqual(await reloaded.restore(),alice);
  assert.deepEqual(reloaded.getScores(),one);
  await assert.rejects(reloaded.login('不存在'),{status:404,message:'找不到此昵称'});
  assert.deepEqual(reloaded.getProfile(),alice);
  assert.deepEqual(await reloaded.login(bob.nickname),bob);
  assert.deepEqual(createClient(storage,respond).getProfile(),bob);
  assert.deepEqual(createClient(storage,respond).getScores(),empty);
});

test('temporary recovery failures retain the local session and only account-not-found clears it',async()=>{
  const storage=createStorage();
  const client=createClient(storage,()=>account(alice,one,201));
  await client.register(alice.nickname);

  let status=503;
  const respond=()=>json({error:'暂时不可用'},status);
  const reloaded=createClient(storage,respond);
  await assert.rejects(reloaded.restore(),{status:503});
  assert.deepEqual(reloaded.getProfile(),alice);
  assert.deepEqual(reloaded.getScores(),one);
  status=404;
  assert.equal(await reloaded.restore(),null);
  assert.equal(reloaded.getProfile(),null);
  assert.equal(createClient(storage,respond).getProfile(),null);
});

test('an account remains playable when Edge blocks writing the selected profile',async()=>{
  const storage=createStorage();
  storage.setItem=()=>{throw Error('blocked');};
  const client=createClient(storage,()=>account(alice));
  await client.login(alice.nickname);
  assert.deepEqual(client.getProfile(),alice);
  assert.equal(client.isRemembered(),false);
});

test('a failed run upload remains visible after reload and retries the same run ID',async()=>{
  const storage=createStorage();
  const uploads=[];
  let online=false;
  const respond=(url,body)=>{
    if(url.endsWith('/register'))return account(alice,empty,201);
    assert.equal(url,`/api/accounts/${alice.id}/runs`);
    uploads.push(body);
    return online?account(alice,one):json({error:'暂时不可用'},503);
  };
  const client=createClient(storage,respond);
  await client.register(alice.nickname);
  const first=client.submitRun(run);
  assert.deepEqual(client.getScores(),one);
  assert.equal(await first,false);
  online=true;
  const reloaded=createClient(storage,respond);
  assert.deepEqual(reloaded.getScores(),one);
  assert.equal(await reloaded.flush(),true);
  assert.equal(uploads.length,2);
  assert.match(uploads[0].runId,/^[\da-f-]{36}$/);
  assert.deepEqual(uploads[0],uploads[1]);
  assert.deepEqual(reloaded.getScores(),one);
  assert.deepEqual(createClient(storage,respond).getScores(),one);
  assert.equal(await reloaded.flush(),true);
  assert.equal(uploads.length,2);
});

test('account switch leaves a late run response in the original account',async()=>{
  const storage=createStorage();
  let completeUpload;
  const respond=(url,body)=>{
    if(url.endsWith('/login'))return body.nickname===alice.nickname?account(alice):account(bob);
    assert.equal(url,`/api/accounts/${alice.id}/runs`);
    return new Promise(resolve=>{completeUpload=resolve;});
  };
  const client=createClient(storage,respond);
  await client.login(alice.nickname);
  const upload=client.submitRun(run);
  await client.login(bob.nickname);
  completeUpload(account(alice,one));
  assert.equal(await upload,true);
  assert.deepEqual(client.getProfile(),bob);
  assert.deepEqual(client.getScores(),empty);
  const reloaded=createClient(storage,respond);
  assert.deepEqual(reloaded.getProfile(),bob);
  assert.deepEqual(reloaded.getScores(),empty);
});

test('same-account tabs can queue different runs while their writes overlap',async()=>{
  const storage=createStorage();
  const respond=url=>url.endsWith('/register')?account(alice,empty,201):json({error:'暂时不可用'},503);
  const tabA=createClient(storage,respond);
  await tabA.register(alice.nickname);
  const tabB=createClient(storage,respond);
  const write=storage.setItem;
  let otherUpload;
  storage.setItem=(key,value)=>{
    storage.setItem=write;
    otherUpload=tabB.submitRun({distance:170,rice:3,tokens:4});
    write(key,value);
  };
  assert.equal(await tabA.submitRun(run),false);
  assert.equal(await otherUpload,false);
  const reopened=createClient(storage,respond);
  assert.deepEqual(reopened.getScores(),{played:2,maxDistance:170,maxRice:3,totalRice:5,totalTokens:11});
});

test('background restore does not replace a login selected in another tab',async()=>{
  const storage=createStorage();
  let finishRestore;
  const respond=(url,body)=>{
    if(url.endsWith('/login'))return body.nickname===alice.nickname?account(alice):account(bob);
    return new Promise(resolve=>{finishRestore=resolve;});
  };
  const tabA=createClient(storage,respond);
  await tabA.login(alice.nickname);
  const loading=createClient(storage,respond);
  const restore=loading.restore();
  await tabA.login(bob.nickname);
  finishRestore(account(alice));
  await restore;
  assert.deepEqual(createClient(storage,respond).getProfile(),bob);
});

test('a run queued just after the previous run is acknowledged is uploaded too',async()=>{
  const storage=createStorage();
  let count=0;
  const client=createClient(storage,url=>{
    if(url.endsWith('/login'))return account(alice);
    count++;
    return account(alice,count===1?one:{played:2,maxDistance:170,maxRice:3,totalRice:5,totalTokens:11});
  });
  await client.login(alice.nickname);
  let next;
  let scheduled=false;
  const write=storage.setItem;
  storage.setItem=(key,value)=>{
    write(key,value);
    const item=JSON.parse(value);
    if((item?.played===1||item?.scores?.played===1)&&!scheduled){
      scheduled=true;
      queueMicrotask(()=>{next=client.submitRun({distance:170,rice:3,tokens:4});});
    }
  };
  await client.submitRun(run);
  await next;
  assert.equal(count,2);
});

test('leaderboard loads selected board and page from the nickname account API',async()=>{
  const board={board:'rice',page:2,pageSize:50,total:51,entries:[{rank:51,playerId:alice.id,nickname:alice.nickname,value:2}]};
  const client=createClient(createStorage(),url=>{
    assert.equal(url,'/api/accounts/leaderboard?board=rice&page=2&pageSize=50');
    return json(board);
  });
  assert.deepEqual(await client.getLeaderboard('rice',2),board);
});
