import assert from 'node:assert/strict';
import test from 'node:test';
import {createActionSounds} from '../src/action-sounds.js';

function audioParam(){
  return {
    ramps:[],
    setValueAtTime(value){this.first=value;},
    linearRampToValueAtTime(value,at){
      this.peak=Math.max(this.peak??0,value);
      this.ramps.push({value,at});
    },
    exponentialRampToValueAtTime(value){this.last=value;}
  };
}

function buildAudio(){
  const sources=[],gains=[];
  const node=()=>({connect(){},disconnect(){this.disconnected=true;}});
  const source=()=>{
    const made={...node(),start(at){this.started=at;},stop(at){this.stopped=at;}};
    sources.push(made);
    return made;
  };
  const context={
    state:'running',currentTime:1,sampleRate:48000,destination:{},
    createBuffer(channels,length){return {getChannelData:()=>new Float32Array(length)};},
    createGain(){const gain=audioParam();gains.push(gain);return {...node(),gain};},
    createBiquadFilter:()=>({...node(),frequency:audioParam(),Q:audioParam()}),
    createOscillator(){const oscillator=source();oscillator.frequency=audioParam();return oscillator;},
    createBufferSource:source
  };
  return {sounds:createActionSounds(context),sources,gains};
}

test('the rising jump and air sweep stay audible past the takeoff transient',()=>{
  const {sounds,sources,gains}=buildAudio();
  sounds.setEnabled(true);
  assert.equal(sounds.jump(),true);
  const pitch=sources.find(source=>source.frequency)?.frequency;
  assert.ok(pitch?.first>=250&&pitch.last>pitch.first,'a rising note cues lift-off');
  assert.ok(sources.some(source=>source.buffer));
  assert.ok(sources.every(source=>source.started===1&&source.stopped<1.35));
  const layers=gains.filter(gain=>gain.ramps.some(point=>point.at>=1.08&&point.value>=.12));
  assert.ok(layers.length>=2,'both air and pitch need a sustained body');
});

test('roll has a stronger rustle and low body sound and respects mute and reset',()=>{
  const {sounds,sources,gains}=buildAudio();
  assert.equal(sounds.roll(),false);
  sounds.setEnabled(true);
  assert.equal(sounds.roll(),true);
  const pitch=sources.find(source=>source.frequency)?.frequency;
  assert.ok(pitch?.first<140&&pitch.last<=pitch.first);
  assert.ok(sources.some(source=>source.buffer&&source.stopped>1.3&&source.stopped<1.45));
  assert.ok(gains.some(gain=>gain.ramps.some((point,index,points)=>
    index>0&&point.at>=1.12&&point.value>points[index-1].value&&point.value>=.15
  )),'the roll should have a distinct second swish');
  sounds.setMuted(true);
  assert.ok(sources.every(source=>source.disconnected));
  assert.equal(sounds.jump(),false);
  assert.equal(sounds.roll(),false);
  sounds.setMuted(false);
  sounds.jump();
  sounds.reset();
  assert.ok(sources.every(source=>source.disconnected));
});

test('train impact is silent when disabled and schedules a short layered sound when enabled',()=>{
  const {sounds,sources}=buildAudio();
  assert.equal(sounds.trainImpact(),false);
  assert.equal(sources.length,0);
  sounds.setEnabled(true);
  assert.equal(sounds.trainImpact(),true);
  assert.ok(sources.some(source=>source.buffer));
  assert.ok(sources.some(source=>source.frequency));
  assert.ok(sources.every(source=>source.started===1&&source.stopped>1&&source.stopped<1.2));
});

test('game over can let the train impact finish while mute or regular disable stops it',()=>{
  const {sounds,sources}=buildAudio();
  sounds.setEnabled(true);
  sounds.token();
  const oldSounds=sources.slice();
  sounds.trainImpact();
  const impact=sources.slice(oldSounds.length);
  sounds.setEnabled(false,{keepTrainImpact:true});
  assert.ok(oldSounds.every(source=>source.disconnected));
  assert.ok(impact.every(source=>!source.disconnected));
  sounds.setMuted(true);
  assert.ok(impact.every(source=>source.disconnected));
  sounds.setMuted(false);
  sounds.setEnabled(true);
  const index=sources.length;
  sounds.trainImpact();
  sounds.setEnabled(false);
  assert.ok(sources.slice(index).every(source=>source.disconnected));
});
