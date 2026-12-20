import test from 'node:test';
import assert from 'node:assert/strict';

function buffer(silent=.1){
  const data=new Float32Array(1000);data.fill(.15,Math.round(silent*1000));
  return {duration:1,length:1000,sampleRate:1000,numberOfChannels:1,getChannelData:()=>data};
}
class Context{
  constructor(){this.currentTime=0;this.destination={};this.sources=[];}
  createGain(){return {gain:{value:1},connect(){}};}
  createBufferSource(){
    const source={buffer:null,onended:null,connect(){},disconnect(){},stopped:false,start(when,offset){this.started={when,offset};},stop(){this.stopped=true;this.onended?.();}};
    this.sources.push(source);return source;
  }
}
async function create(options={}){
  const module=await import('../src/voices.js');
  assert.equal(typeof module.createBufferedVoicePlayer,'function','cached decoded voice player is available');
  const context=new Context(),loads=[];
  const voice=module.createBufferedVoicePlayer(context,{loadBuffer:async path=>{loads.push(path);return buffer();},...options});
  await voice.ready;return {voice,context,loads,module};
}

test('all voice buffers load before gameplay and a laugh starts immediately without a new load or queue',async()=>{
  const {voice,context,loads}=await create({random:()=>.5});
  assert.equal(loads.length,14);assert.equal(voice.loadedCount,14);
  voice.say('start');const first=context.sources.at(-1);
  voice.say('laugh');
  assert.equal(first.stopped,true);assert.ok(voice.active.path.includes('/laugh-'));
  assert.equal(context.sources.at(-1).started.when,0);assert.equal(loads.length,14);
});

test('cached speech keeps the requested injury and caught mapping',async()=>{
  const {voice,context}=await create();
  voice.damage('warning');assert.match(voice.active.path,/hurt-0[123]\.mp3$/);
  voice.damage('shielded');assert.match(voice.active.path,/hurt-0[123]\.mp3$/);
  const count=context.sources.length;voice.damage('ignored');assert.equal(context.sources.length,count);
  voice.damage('caught');assert.ok(voice.active.path.endsWith('/caught.mp3'));
});

test('pause resumes from the same voice position and mute discards unfinished speech',async()=>{
  const {voice,context}=await create();voice.say('start');
  const start=context.sources.at(-1).started.offset;context.currentTime=.4;voice.setPaused(true);
  assert.equal(context.sources.at(-1).stopped,true);assert.equal(voice.active.paused,true);
  context.currentTime=3;voice.setPaused(false);
  assert.ok(Math.abs(context.sources.at(-1).started.offset-(start+.4))<1e-9);
  voice.setMuted(true);const count=context.sources.length;voice.setMuted(false);
  assert.equal(voice.active,null);assert.equal(context.sources.length,count);
});

test('leading silence is skipped while an already audible clip keeps its onset',async()=>{
  const {module}=await create();
  const offset=module.voiceStartOffset(buffer(.3));assert.ok(offset>=.26&&offset<=.3);
  assert.equal(module.voiceStartOffset(buffer(0)),0);
});
