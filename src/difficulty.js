export function speedAt(distance){
  return Math.min(40,Math.min(29,16+distance/420)+Math.max(0,distance-10000)/1200);
}

export function travelTime(from,to){
  if(to<=from)return 0;
  let seconds=0;
  for(const [start,end,slope] of [[0,5460,1/420],[5460,10000,0],[10000,23200,1/1200],[23200,Infinity,0]]){
    const a=Math.max(from,start),b=Math.min(to,end);
    if(b<=a)continue;
    seconds+=slope?Math.log(speedAt(b)/speedAt(a))/slope:(b-a)/speedAt(a);
  }
  return seconds;
}
