import {validateNickname} from '../shared/nickname.mjs';
const KEY='deepseek-rice-run.player.v1';
const validId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id);
export function readProfile(storage){
  try{
    const data=JSON.parse((storage??globalThis.localStorage).getItem(KEY));
    if(!data||!validId(data.id)||typeof data.token!=='string'||!(/^[0-9a-f]{64}$/.test(data.token)))return null;
    return {id:data.id,token:data.token,nickname:validateNickname(data.nickname)};
  }catch{return null;}
}
export function saveNickname(value,storage,previous=readProfile(storage)){
  const nickname=validateNickname(value);
  const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
  const profile=previous?{...previous,nickname}:{id:crypto.randomUUID(),token:random(),nickname};
  try{(storage??globalThis.localStorage).setItem(KEY,JSON.stringify(profile));}catch{}
  return profile;
}
