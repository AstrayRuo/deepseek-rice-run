import test from 'node:test';
import assert from 'node:assert/strict';

test('first completed run sets both records, including zero rice',async()=>{
  const {finishRun,emptyRecords}=await import('../src/records.js');
  const result=finishRun(emptyRecords(),36.9,0);
  assert.equal(result.distanceRecord,true);assert.equal(result.riceRecord,true);
  assert.deepEqual(result.records,{played:1,maxDistance:36,maxRice:0});
});
test('distance and rice records update independently and ties do not count',async()=>{
  const {finishRun}=await import('../src/records.js');
  const previous={played:2,maxDistance:120,maxRice:9};
  const moreRice=finishRun(previous,70,12);
  assert.equal(moreRice.distanceRecord,false);assert.equal(moreRice.riceRecord,true);
  assert.equal(moreRice.records.maxDistance,120);assert.equal(moreRice.records.maxRice,12);
  const tie=finishRun(moreRice.records,120.8,12);
  assert.equal(tie.distanceRecord,false);assert.equal(tie.riceRecord,false);
  const farther=finishRun(tie.records,155.5,8);
  assert.equal(farther.distanceRecord,true);assert.equal(farther.riceRecord,false);
  assert.equal(farther.records.maxRice,12);
});
test('records survive reload and malformed or unavailable storage does not break a run',async()=>{
  const {readRecords,saveRecords,emptyRecords}=await import('../src/records.js');
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  const records={played:3,maxDistance:150,maxRice:21};saveRecords(records,storage);
  assert.deepEqual(readRecords(storage),records);
  assert.deepEqual(readRecords({getItem:()=>'{oops'}),emptyRecords());
  assert.deepEqual(readRecords({getItem:()=>JSON.stringify({played:-1,maxDistance:Infinity,maxRice:'fish'})}),emptyRecords());
  assert.equal(saveRecords(records,{setItem:()=>{throw new Error('blocked');}}),false);
});
