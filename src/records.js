const KEY='deepseek-rice-run.records.v1';
const TOTAL_KEY='deepseek-rice-run.totals.v1';
const integer=value=>Number.isFinite(value)&&value>=0?Math.floor(value):0;
export const emptyRecords=()=>({played:0,maxDistance:0,maxRice:0});
export function readRecords(storage){
  try{
    const data=JSON.parse((storage??globalThis.localStorage).getItem(KEY));
    if(!data||!Number.isSafeInteger(data.played)||data.played<1)return emptyRecords();
    return {played:data.played,maxDistance:integer(data.maxDistance),maxRice:integer(data.maxRice)};
  }catch{return emptyRecords();}
}
export function saveRecords(records,storage){
  try{(storage??globalThis.localStorage).setItem(KEY,JSON.stringify(records));return true;}
  catch{return false;}
}
export function finishRun(previous,distance,rice){
  distance=integer(distance);rice=integer(rice);
  const first=previous.played===0;
  return {
    distance,rice,distanceRecord:first||distance>previous.maxDistance,riceRecord:first||rice>previous.maxRice,
    records:{played:previous.played+1,maxDistance:Math.max(previous.maxDistance,distance),maxRice:Math.max(previous.maxRice,rice)}
  };
}

export function readTotals(storage){
  try{
    const data=JSON.parse((storage??globalThis.localStorage).getItem(TOTAL_KEY));
    return {rice:integer(data?.rice),tokens:integer(data?.tokens)};
  }catch{return {rice:0,tokens:0};}
}
export function addTotals(totals,kind,storage){
  const saved=readTotals(storage);
  const next={rice:Math.max(integer(totals.rice),saved.rice),tokens:Math.max(integer(totals.tokens),saved.tokens)};
  if(kind==='rice')next.rice++;
  if(kind==='token')next.tokens++;
  try{(storage??globalThis.localStorage).setItem(TOTAL_KEY,JSON.stringify(next));}catch{}
  return next;
}
