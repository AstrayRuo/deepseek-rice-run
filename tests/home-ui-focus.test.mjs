import test from 'node:test';
import assert from 'node:assert/strict';
import {createHomeUI} from '../src/home-ui.js';

// A minimal DOM adapter executes the actual component's events and pending requests.
function setup(profile={id:'player',nickname:'Whale'},{register,login,restore,remembered=true,getScores=()=>({played:0}),flush=async()=>{}}={}){
  const elements=new Map(),handlers=new Map();
  const document={activeElement:null,getElementById:id=>elements.get(id)};
  function element(id,tag='div',parent=null){
    const classes=new Set();
    const el={id,tag,parent,disabled:false,isConnected:true,tabIndex:['button','input'].includes(tag)?0:-1,
      classList:{contains:name=>classes.has(name),add:name=>classes.add(name),remove:name=>classes.delete(name),toggle(name,value){if(value??!classes.has(name))classes.add(name);else classes.delete(name);}},
      get offsetParent(){return classes.has('hidden')||parent?.offsetParent===null?null:{};},
      focus(){if(!this.disabled&&this.offsetParent!==null&&this.tabIndex>=0)document.activeElement=this;},
      addEventListener(name,handler){this[name]=handler;},setAttribute(){},replaceChildren(){},append(){},
      querySelectorAll(){return [...elements.values()].filter(child=>child.parent===this&&['button','input'].includes(child.tag)&&!child.disabled);}};
    elements.set(id,el);return el;
  }
  const body=element('body');document.activeElement=body;
  for(const id of ['start','change-nickname','leaderboard-toggle'])element(id,'button');
  for(const id of ['player-name','nickname-form','nickname-error','nickname-title','nickname-help','profile-storage-warning','leaderboard-list','leaderboard-status','leaderboard-page'])element(id);
  const nickname=element('nickname-panel'),board=element('leaderboard-panel');
  nickname.classList.add('hidden');board.classList.add('hidden');
  element('nickname-input','input',nickname);
  for(const id of ['nickname-save','nickname-mode','nickname-cancel'])element(id,'button',nickname);
  for(const id of ['leaderboard-close','leaderboard-distance','leaderboard-rice','leaderboard-prev','leaderboard-next','leaderboard-refresh'])element(id,'button',board);
  const pending=[];
  const client={getProfile:()=>profile,getScores,isRemembered:()=>remembered,flush,
    async register(value){profile=await (register?.(value)??{id:'registered',nickname:value});},
    async login(value){profile=await (login?.(value)??{id:'returning',nickname:value});},
    async restore(){if(restore)profile=await restore(profile);},
    getLeaderboard:()=>new Promise((resolve,reject)=>pending.push({resolve,reject}))};
  const oldDocument=globalThis.document,oldWindow=globalThis.window;
  globalThis.document=document;globalThis.window={addEventListener:(name,handler)=>handlers.set(name,handler)};
  const ui=createHomeUI(client);
  return {ui,document,el:id=>elements.get(id),pending,
    submit(){return elements.get('nickname-form').submit({preventDefault(){}});},
    online(){return handlers.get('online')();},
    tab(shiftKey=false){const event={key:'Tab',shiftKey,prevented:false,preventDefault(){this.prevented=true;}};handlers.get('keydown')(event);return event;},
    async settle(total=150){pending.shift().resolve({total,entries:[]});await Promise.resolve();},
    cleanup(){globalThis.document=oldDocument;globalThis.window=oldWindow;}};
}

test('pending refresh and pagination move focused triggers to an enabled modal control',async()=>{
  const env=setup();try{
    env.el('leaderboard-toggle').onclick();await env.settle();
    for(const id of ['leaderboard-refresh','leaderboard-next','leaderboard-prev']){
      const button=env.el(id);assert.equal(button.disabled,false,id+' must initially be enabled');
      button.focus();button.onclick();
      assert.equal(button.disabled,true);
      assert.equal(env.document.activeElement,env.el('leaderboard-close'));
      assert.equal(env.document.activeElement.disabled,false);
      assert.equal(env.tab(true).prevented,true);
      assert.equal(env.document.activeElement,env.el('leaderboard-rice'));
      await env.settle();
    }
  }finally{env.cleanup();}
});

test('Tab redirects outside or disabled focus and wraps both enabled endpoints',async()=>{
  const env=setup();try{
    env.el('leaderboard-toggle').onclick();
    for(const current of ['body','start','leaderboard-refresh'])for(const backwards of [false,true]){
      env.document.activeElement=env.el(current);
      assert.equal(env.tab(backwards).prevented,true);
      assert.equal(env.document.activeElement,env.el(backwards?'leaderboard-rice':'leaderboard-close'));
    }
    await env.settle();
    env.el('leaderboard-refresh').focus();assert.equal(env.tab().prevented,true);
    assert.equal(env.document.activeElement,env.el('leaderboard-close'));
    assert.equal(env.tab(true).prevented,true);
    assert.equal(env.document.activeElement,env.el('leaderboard-refresh'));
    env.el('leaderboard-distance').focus();assert.equal(env.tab().prevented,false);
    env.el('leaderboard-close').onclick();
    assert.equal(env.document.activeElement,env.el('leaderboard-toggle'));
  }finally{env.cleanup();}
});

test('initial nickname registration returns to a usable home control, including before ready',async()=>{
  for(const ready of [false,true]){
    const env=setup(null);try{
      env.ui.setReady(ready);env.el('nickname-input').value='Whale';
      await env.submit();
      assert.equal(env.document.activeElement,env.el(ready?'start':'change-nickname'));
      assert.equal(env.document.activeElement.disabled,false);
      env.el('change-nickname').focus();env.el('change-nickname').onclick();
      env.el('nickname-cancel').onclick();
      assert.equal(env.document.activeElement,env.el('change-nickname'));
    }finally{env.cleanup();}
  }
});

test('an occupied nickname stays in the form so the player can elect to log in',async()=>{
  const register=async()=>{throw new Error('此昵称已占用');};
  const env=setup(null,{register,remembered:false});try{
    const profiles=[];
    env.ui.setProfileCallback(profile=>profiles.push(profile));
    env.el('nickname-input').value='Whale';
    assert.equal(env.el('nickname-save').textContent,'注册');
    await env.submit();
    assert.equal(env.el('nickname-error').textContent,'此昵称已占用');
    assert.equal(env.ui.modalOpen(),true);
    env.el('nickname-mode').onclick();
    assert.equal(env.el('nickname-save').textContent,'登录');
    assert.equal(env.el('nickname-input').value,'Whale');
    await env.submit();
    assert.equal(env.ui.modalOpen(),false);
    assert.deepEqual(profiles,[{id:'returning',nickname:'Whale'}]);
    assert.equal(env.el('profile-storage-warning').classList.contains('hidden'),false);
  }finally{env.cleanup();}
});

test('a pending account switch keeps the current profile and suppresses duplicate submissions',async()=>{
  let finish;
  let calls=0;
  const login=()=>{calls++;return new Promise(resolve=>{finish=resolve;});};
  const env=setup(undefined,{login});try{
    env.ui.setProfileCallback(()=>{});
    await Promise.resolve();
    env.el('change-nickname').onclick();
    env.el('nickname-input').value='小鲸鱼';
    const first=env.submit();
    await env.submit();
    assert.equal(calls,1);
    assert.equal(env.el('player-name').textContent,'Whale');
    assert.equal(env.el('nickname-cancel').disabled,true);
    finish({id:'new-player',nickname:'小鲸鱼'});
    await first;
    assert.equal(env.el('player-name').textContent,'小鲸鱼');
    assert.equal(env.ui.modalOpen(),false);
  }finally{env.cleanup();}
});

test('a saved player is rendered immediately and a missing server account reopens the form',async()=>{
  let finish;
  const restore=()=>new Promise(resolve=>{finish=resolve;});
  const env=setup(undefined,{restore});try{
    const profiles=[];
    env.ui.setReady(true);
    env.ui.setProfileCallback(profile=>profiles.push(profile));
    assert.equal(env.ui.modalOpen(),false);
    assert.equal(env.el('start').disabled,true);
    assert.equal(env.ui.requireNickname(),false);
    assert.deepEqual(profiles,[{id:'player',nickname:'Whale'}]);
    finish(null);
    await Promise.resolve();await Promise.resolve();
    assert.equal(env.ui.modalOpen(),true);
    assert.equal(env.el('player-name').textContent,'小鲸鱼');
    assert.equal(profiles.at(-1),null);
  }finally{env.cleanup();}
});

test('an unavailable server still lets a saved player start after restore settles',async()=>{
  const restore=async()=>{throw new Error('offline');};
  const env=setup(undefined,{restore});try{
    env.ui.setReady(true);
    env.ui.setProfileCallback(()=>{});
    assert.equal(env.ui.canStart(),false);
    await Promise.resolve();await Promise.resolve();
    assert.equal(env.ui.modalOpen(),false);
    assert.equal(env.ui.canStart(),true);
  }finally{env.cleanup();}
});

test('replayed runs refresh the current player after startup and reconnect',async()=>{
  let played=0,finish;
  const flush=()=>new Promise(resolve=>{
    finish=()=>{played++;resolve(true);};
  });
  const env=setup(undefined,{getScores:()=>({played}),flush});try{
    const scores=[];
    env.ui.setProfileCallback((profile,state)=>scores.push(state.played));
    await Promise.resolve();
    assert.equal(typeof finish,'function');
    finish();
    await Promise.resolve();
    assert.equal(scores.at(-1),1);
    env.online();
    finish();
    await Promise.resolve();
    assert.equal(scores.at(-1),2);
  }finally{env.cleanup();}
});
