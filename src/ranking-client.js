import {readProfile,saveNickname} from './profile.js';
import {RANKING_API_BASE} from './ranking-config.js';
const PENDING_KEY='deepseek-rice-run.pending-score.v1';
const fields=['played','maxDistance','maxRice','totalRice','totalTokens'];
const clean=value=>Object.fromEntries(fields.map(key=>[key,Number.isSafeInteger(value?.[key])&&value[key]>=0?value[key]:0]));
const merge=(a,b)=>Object.fromEntries(fields.map(key=>[key,Math.max(a?.[key]??0,b?.[key]??0)]));

export function createRankingClient({baseUrl,storage,fetcher=globalThis.fetch}={}){
  const local=['localhost','127.0.0.1'].includes(globalThis.location?.hostname);
  const api=(baseUrl??(local?'/api':RANKING_API_BASE)).replace(/\/$/,'');
  let profile=readProfile(storage),pending=null,dirty=Boolean(profile),active=null;
  const store=()=>storage??globalThis.localStorage;
  const loadPending=()=>{
    try{const saved=JSON.parse(store().getItem(PENDING_KEY));return saved?.playerId===profile?.id?clean(saved.score):null;}catch{return null;}
  };
  pending=loadPending();
  const persist=()=>{
    try{if(pending)store().setItem(PENDING_KEY,JSON.stringify({playerId:profile.id,score:pending}));else store().removeItem(PENDING_KEY);}catch{}
  };
  async function request(route,{method='GET',body,proof=profile}={}){
    if(!api)throw new Error('排行榜暂时不可用');
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
    try{
      const headers={Accept:'application/json'};
      if(body)headers['Content-Type']='application/json';
      if(proof&&method!=='GET')headers.Authorization='Bearer '+proof.id+'.'+proof.token;
      const result=await fetcher(api+route,{method,headers,body:body?JSON.stringify(body):undefined,signal:controller.signal,credentials:'omit',cache:'no-store'});
      const data=await result.json();
      if(!result.ok)throw new Error(typeof data.error==='string'?data.error:'排行榜暂时连接不上');
      return data;
    }finally{clearTimeout(timer);}
  }
  function flush(){
    if(active)return active;
    if(!profile)return Promise.resolve(false);
    active=(async()=>{
      try{
        while(dirty||pending){
          dirty=false;
          const who=profile;
          await request('/profiles',{method:'POST',body:{nickname:who.nickname},proof:who});
          const snapshot=pending;
          if(snapshot){
            await request('/scores',{method:'POST',body:snapshot,proof:who});
            if(pending===snapshot){
              const shared=loadPending();
              const combined=shared?merge(snapshot,shared):snapshot;
              const newer=fields.some(key=>combined[key]>snapshot[key]);
              pending=newer?combined:null;
              persist();
            }
          }
        }
        return true;
      }catch{
        dirty=true;persist();return false;
      }
    })().finally(()=>{active=null;});
    return active;
  }
  return {
    getProfile:()=>profile,
    setNickname(value){
      profile=saveNickname(value,storage,profile);
      dirty=true;return profile;
    },
    submit(snapshot){
      const score=clean(snapshot);
      if(!profile||score.played<1)return Promise.resolve(false);
      pending=merge(merge(pending,loadPending()),score);dirty=true;persist();
      return flush();
    },
    hasPending:()=>pending!==null,
    flush,
    async getLeaderboard(board='distance',page=1){
      await flush();
      const result=await request('/leaderboard?'+new URLSearchParams({board,page:String(page),pageSize:'50'}));
      if(!Array.isArray(result.entries)||!Number.isInteger(result.total)||result.board!==board)throw new Error('排行榜暂时不可用');
      return result;
    }
  };
}
