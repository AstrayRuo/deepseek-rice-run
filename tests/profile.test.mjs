import test from 'node:test';
import assert from 'node:assert/strict';
const storage=()=>{const data=new Map();return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};};

test('a chosen Unicode nickname and browser identity survive reload',async()=>{
  const {readProfile,saveNickname}=await import('../src/profile.js');
  const store=storage();
  const first=saveNickname('  蓝色鲸鱼🐋  ',store);
  assert.equal(first.nickname,'蓝色鲸鱼🐋');
  assert.match(first.id,/^[0-9a-f-]{36}$/);
  assert.match(first.token,/^[0-9a-f]{64}$/);
  assert.deepEqual(readProfile(store),first);
  const renamed=saveNickname('白饭大王',store);
  assert.equal(renamed.id,first.id);
  assert.equal(renamed.token,first.token);
  assert.equal(readProfile(store).nickname,'白饭大王');
});

test('empty and overlong nicknames are rejected without erasing the existing player',async()=>{
  const {readProfile,saveNickname}=await import('../src/profile.js');
  const store=storage(),before=saveNickname('小鲸鱼',store);
  assert.throws(()=>saveNickname('   ',store));
  assert.throws(()=>saveNickname('鲸'.repeat(17),store));
  assert.deepEqual(readProfile(store),before);
});

test('different browsers have distinct identities even when their nicknames match',async()=>{
  const {saveNickname}=await import('../src/profile.js');
  const a=saveNickname('我饿了',storage()),b=saveNickname('我饿了',storage());
  assert.notEqual(a.id,b.id);assert.notEqual(a.token,b.token);
});

test('corrupt saved identities are ignored and blocked storage still permits a nickname in memory',async()=>{
  const {readProfile,saveNickname}=await import('../src/profile.js');
  assert.equal(readProfile({getItem:()=>'{bad'}),null);
  assert.equal(readProfile({getItem:()=>JSON.stringify({id:'other',token:'bad',nickname:'小鲸鱼'})}),null);
  const profile=saveNickname('鲸鱼', {getItem:()=>{throw Error('blocked');},setItem:()=>{throw Error('blocked');}});
  assert.equal(profile.nickname,'鲸鱼');
});
