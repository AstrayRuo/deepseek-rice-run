import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCourseSegment} from '../src/course.js';

function tokenBursts(segment){
  assert.ok(Array.isArray(segment.tokens),'token routes are present');
  const bursts=[];
  for(const token of [...segment.tokens].sort((a,b)=>a.offset-b.offset)){
    const last=bursts.at(-1),previous=last?.at(-1);
    if(previous&&token.offset-previous.offset<=4)last.push(token);
    else bursts.push([token]);
  }
  return bursts;
}

test('token routes contain short single-lane bursts of five with empty sections',()=>{
  for(let index=0;index<36;index++)for(const seed of [.01,.4,.99]){
    const segment=makeCourseSegment(index,()=>seed),bursts=tokenBursts(segment);
    assert.ok(bursts.length>=5);
    for(const [i,burst] of bursts.entries()){
      assert.equal(burst.length,5);
      assert.equal(new Set(burst.map(t=>t.lane)).size,1);
      if(i)assert.ok(burst[0].offset-bursts[i-1].at(-1).offset>=10);
      for(let j=1;j<burst.length;j++)assert.ok(burst[j].offset-burst[j-1].offset>=2);
    }
    const all=[...segment.tokens,...segment.rice];
    assert.equal(new Set(all.map(r=>r.offset)).size,all.length,'a cross-section has only one collectible lane');
    assert.ok(all.every(r=>r.offset>0&&r.offset<segment.length&&[0,1,2].includes(r.lane)&&Number.isFinite(r.y)&&r.y>=.9));
    if(!segment.doubleTraffic)assert.ok(segment.tokens.some(r=>r.y>3));
  }
});

test('one rice reward follows every three to five token bursts across course boundaries',()=>{
  const bursts=[],rice=[];
  for(let index=0;index<24;index++){
    const segment=makeCourseSegment(index,()=>.4);
    for(const b of tokenBursts(segment))bursts.push({end:index*160+b.at(-1).offset,lane:b[0].lane});
    for(const r of segment.rice)rice.push({...r,offset:index*160+r.offset});
  }
  assert.ok(rice.length>20);
  let previous=0;
  for(const r of rice){
    const completed=bursts.filter(b=>b.end<r.offset).length;
    assert.ok(completed-previous>=3&&completed-previous<=5,'rice arrives after three to five complete bursts');
    if(!r.carrierId)assert.equal(r.lane,bursts[completed-1].lane);
    assert.ok(r.offset-bursts[completed-1].end>=4);
    previous=completed;
  }
});
