const path=name=>`/audio/voices/${name}.mp3`;
export const VOICE_FILES={
  start:[path('start')],caught:[path('caught')],
  hurt:[1,2,3].map(i=>path(`hurt-0${i}`)),
  laugh:Array.from({length:9},(_,i)=>path(`laugh-0${i+1}`))
};

export function voiceStartOffset(buffer){
  const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
  let peak=0;for(const data of channels)for(const sample of data)peak=Math.max(peak,Math.abs(sample));
  const threshold=Math.max(.003,peak*.012),hop=Math.max(16,Math.round(buffer.sampleRate*.004));
  for(let i=0;i<buffer.length;i+=hop){
    const n=Math.min(hop,buffer.length-i);
    for(const data of channels){
      let sum=0;for(let j=0;j<n;j++)sum+=data[i+j]**2;
      if(Math.sqrt(sum/n)>threshold)return Math.max(0,i/buffer.sampleRate-.012);
    }
  }
  return 0;
}

export function createBufferedVoicePlayer(context,{random=()=>Math.random(),loadBuffer}={}){
  const output=context.createGain();output.gain.value=.9;output.connect(context.destination);
  const buffers=new Map(),last=new Map();
  let current=null,muted=false,paused=false,generation=0;
  loadBuffer??=async path=>{
    const response=await fetch(path);if(!response.ok)throw new Error(`Voice load failed: ${response.status}`);
    return context.decodeAudioData(await response.arrayBuffer());
  };
  const ready=Promise.allSettled(Object.values(VOICE_FILES).flat().map(async path=>{
    const buffer=await loadBuffer(path);buffers.set(path,{buffer,offset:voiceStartOffset(buffer)});
  }));
  function disconnect(){
    if(!current?.source)return;
    generation++;
    const source=current.source;current.source=null;source.onended=null;
    try{source.stop();}catch{}source.disconnect();
  }
  function stop(){generation++;disconnect();current=null;}
  function play(){
    if(!current||muted||paused)return;
    if(current.offset>=current.buffer.duration-.002){stop();return;}
    const source=context.createBufferSource(),serial=++generation;
    source.buffer=current.buffer;source.connect(output);current.source=source;current.startedAt=context.currentTime;
    source.onended=()=>{source.disconnect();if(generation===serial)current=null;};
    source.start(0,current.offset);
  }
  function say(event){
    if(muted||paused)return false;
    const pool=VOICE_FILES[event]?.filter(path=>buffers.has(path));if(!pool?.length)return false;
    const available=pool.length>1?pool.filter(path=>path!==last.get(event)):pool;
    const path=available[Math.min(available.length-1,Math.max(0,Math.floor(random()*available.length)))];
    last.set(event,path);stop();const data=buffers.get(path);
    current={path,event,...data,source:null,startedAt:context.currentTime};play();return true;
  }
  return {
    ready,get loadedCount(){return buffers.size;},
    get active(){return current?{path:current.path,event:current.event,paused,startedAt:current.startedAt,offset:Math.min(current.buffer.duration,current.offset+(paused?0:context.currentTime-current.startedAt))}:null;},
    say,damage(result){if(result==='warning'||result==='shielded')return say('hurt');if(result==='caught')return say('caught');return false;},
    reset(){stop();paused=false;},
    setMuted(value){muted=!!value;output.gain.value=muted?0:.9;if(muted)stop();},
    setPaused(value){
      if(paused===!!value)return;
      if(value&&current){current.offset=Math.min(current.buffer.duration,current.offset+context.currentTime-current.startedAt);disconnect();}
      paused=!!value;if(!paused)play();
    }
  };
}
