import {validateNickname} from '../shared/nickname.mjs';
import {RANKING_API_BASE} from './ranking-config.js';

const ACTIVE_KEY='deepseek-rice-run.account-active.v2';
const SCORES_PREFIX='deepseek-rice-run.account-scores.v2.';
const RUN_PREFIX='deepseek-rice-run.account-run.v2.';
const UUID=/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
const FIELDS=['played','maxDistance','maxRice','totalRice','totalTokens'];
const UNAVAILABLE='暂时连不上服务器，请稍后重试';
const isCount=value=>Number.isSafeInteger(value)&&value>=0;

function validProfile(profile){
  if(typeof profile?.id!=='string'||!UUID.test(profile.id))return null;
  try{return {id:profile.id,nickname:validateNickname(profile.nickname)};}
  catch{return null;}
}

function cleanScores(scores){
  return Object.fromEntries(FIELDS.map(key=>[key,isCount(scores?.[key])?scores[key]:0]));
}

function mergeScores(a,b){
  return Object.fromEntries(FIELDS.map(key=>[key,Math.max(a[key],b[key])]));
}

function validRun(run){
  return typeof run?.runId==='string'&&UUID.test(run.runId)&&[run.distance,run.rice,run.tokens].every(isCount);
}

function includeRun(scores,{distance,rice,tokens}){
  const sum=(a,b)=>Math.min(Number.MAX_SAFE_INTEGER,a+b);
  return {
    played:sum(scores.played,1),
    maxDistance:Math.max(scores.maxDistance,distance),
    maxRice:Math.max(scores.maxRice,rice),
    totalRice:sum(scores.totalRice,rice),
    totalTokens:sum(scores.totalTokens,tokens)
  };
}

export function createAccountClient({baseUrl,storage,fetcher=globalThis.fetch}={}){
  const local=['localhost','127.0.0.1'].includes(globalThis.location?.hostname);
  const api=(baseUrl??(local?'/api':RANKING_API_BASE)).replace(/\/$/,'')+'/accounts';
  const transientScores=new Map();
  const transientRuns=new Map();
  const uploads=new Map();
  const store=()=>storage??globalThis.localStorage;
  let profile=validProfile(read(ACTIVE_KEY));
  let remembered=Boolean(profile);
  let selection=0;

  function read(key){
    try{return JSON.parse(store().getItem(key));}
    catch{return null;}
  }

  function write(key,value){
    try{store().setItem(key,JSON.stringify(value));return true;}
    catch{return false;}
  }

  function runEntries(id){
    const prefix=RUN_PREFIX+id+'.';
    const entries=new Map();
    try{
      const disk=store();
      for(let index=0;index<disk.length;index++){
        const key=disk.key(index);
        if(key?.startsWith(prefix))entries.set(key,read(key));
      }
    }catch{}
    for(const [key,run] of transientRuns){
      if(key.startsWith(prefix))entries.set(key,run);
    }
    return [...entries.values()].filter(validRun);
  }

  function currentState(id){
    let scores=mergeScores(cleanScores(read(SCORES_PREFIX+id)),cleanScores(transientScores.get(id)));
    const pending=[];
    for(const run of runEntries(id)){
      if(run.acknowledged)scores=mergeScores(scores,cleanScores(run.acknowledged));
      else pending.push(run);
    }
    return {scores,pending};
  }

  function saveScores(id,scores){
    if(write(SCORES_PREFIX+id,scores)){
      transientScores.delete(id);
      return true;
    }
    transientScores.set(id,scores);
    return false;
  }

  function saveRun(key,run){
    if(write(key,run))transientRuns.delete(key);
    else transientRuns.set(key,run);
  }

  function acknowledge(id,run,scores){
    const key=RUN_PREFIX+id+'.'+run.runId;
    // Store acknowledgement with the queued run before updating the score
    // cache. A restart between writes can still distinguish it from a new run.
    saveRun(key,{...run,acknowledged:scores});
    if(saveScores(id,currentState(id).scores)){
      try{store().removeItem(key);transientRuns.delete(key);}catch{}
    }
  }

  async function request(path,body){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try{
      const headers={Accept:'application/json'};
      if(body)headers['Content-Type']='application/json';
      const response=await fetcher(api+path,{
        method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,
        credentials:'omit',cache:'no-store',signal:controller.signal
      });
      const data=await response.json();
      if(!response.ok){
        throw Object.assign(new Error(typeof data?.error==='string'?data.error:UNAVAILABLE),{status:response.status});
      }
      return data;
    }catch(error){
      if(Number.isInteger(error?.status))throw error;
      throw new Error(UNAVAILABLE,{cause:error});
    }finally{clearTimeout(timeout);}
  }

  function parseAccount(data,expectedId){
    const parsed=validProfile(data?.profile);
    if(!parsed||(expectedId&&parsed.id!==expectedId)||!FIELDS.every(key=>isCount(data.scores?.[key]))){
      throw new Error('服务器返回的账号资料无效，请重试');
    }
    return {profile:parsed,scores:cleanScores(data.scores)};
  }

  function accept(account){
    profile=account.profile;
    const state=currentState(profile.id);
    // Pending runs may have reached the server without a response. Update their
    // baseline only when an upload acknowledges that specific run ID.
    if(!state.pending.length){
      saveScores(profile.id,mergeScores(state.scores,account.scores));
    }
  }

  async function select(path,nickname){
    const name=validateNickname(nickname);
    const attempt=++selection;
    const account=parseAccount(await request(path,{nickname:name}));
    if(attempt===selection){
      accept(account);
      remembered=write(ACTIVE_KEY,profile);
      void flushAccount(profile.id);
    }
    return profile;
  }

  async function restore(){
    if(!profile)return null;
    const id=profile.id,attempt=++selection;
    try{
      const account=parseAccount(await request('/'+id),id);
      if(attempt===selection){
        accept(account);
        void flushAccount(id);
      }
    }catch(error){
      if(attempt!==selection)return profile;
      if(error.status!==404)throw error;
      profile=null;
      remembered=false;
      if(validProfile(read(ACTIVE_KEY))?.id===id){
        try{store().removeItem(ACTIVE_KEY);}catch{}
      }
    }
    return profile;
  }

  function flushAccount(id){
    if(uploads.has(id))return uploads.get(id);
    const first=currentState(id).pending[0];
    if(!first)return Promise.resolve(true);
    const upload=(async()=>{
      try{
        for(let run=first;run;run=currentState(id).pending[0]){
          const account=parseAccount(await request('/'+id+'/runs',run),id);
          acknowledge(id,run,account.scores);
        }
        return true;
      }catch{return false;}
      finally{uploads.delete(id);}
    })();
    uploads.set(id,upload);
    return upload;
  }

  return {
    getProfile:()=>profile,
    isRemembered:()=>remembered,
    getScores(){
      if(!profile)return cleanScores();
      const {scores,pending}=currentState(profile.id);
      return pending.reduce(includeRun,scores);
    },
    register:nickname=>select('/register',nickname),
    login:nickname=>select('/login',nickname),
    restore,
    flush:()=>profile?flushAccount(profile.id):Promise.resolve(false),
    submitRun({distance,rice,tokens}){
      if(!profile||![distance,rice,tokens].every(isCount))return Promise.resolve(false);
      const id=profile.id;
      const run={runId:crypto.randomUUID(),distance,rice,tokens};
      saveRun(RUN_PREFIX+id+'.'+run.runId,run);
      return flushAccount(id);
    },
    async getLeaderboard(board='distance',page=1){
      if(profile)await flushAccount(profile.id);
      const data=await request('/leaderboard?'+new URLSearchParams({board,page:String(page),pageSize:'50'}));
      if(!Array.isArray(data?.entries)||!isCount(data.total)||data.board!==board)throw new Error(UNAVAILABLE);
      return data;
    }
  };
}
