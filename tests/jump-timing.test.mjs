import test from 'node:test';
import assert from 'node:assert/strict';
import {stepVertical,jumpRunner,terrainCollision} from '../src/terrain.js';
import {makeCourseSegment} from '../src/course.js';

test('a full jump keeps barrier clearance and returns to the same roof in under seven tenths of a second',()=>{
  const floor={type:'train',lane:1,z:3,length:100,roof:3};
  const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
  jumpRunner(p);let t=0,peak=3;
  do{t+=1/240;stepVertical(p,[floor],0,3,1/240);peak=Math.max(peak,p.height);}while(!p.grounded&&t<2);
  assert.ok(t>.55&&t<.7,`jump duration ${t}`);assert.ok(peak>5&&peak<5.3,`peak height ${peak}`);
});

test('two consecutive train gaps and the last barrier allow at least a fifth of a second after each landing',()=>{
  for(const speed of [16,29,40])for(const dt of [1/60,.04]){
    const section=makeCourseSegment(0,()=>.5),barrier=section.obstacles.find(o=>o.type==='barrier'&&o.lane===1);
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    let distance=70,time=0,phase=1,landedAt=0;jumpRunner(p);
    while(distance<barrier.offset+.8){
      if(p.grounded&&(phase===1||phase===3)){landedAt=time;phase++;}
      if(p.grounded&&time-landedAt>=.2&&((phase===2&&distance>=106)||(phase===4&&distance>=barrier.offset-speed*.2))){jumpRunner(p);phase++;}
      distance+=speed*dt;time+=dt;
      const objects=section.obstacles.map(o=>({...o,z:3+distance-o.offset}));stepVertical(p,objects,0,3,dt);
      assert.ok(!objects.some(o=>terrainCollision({x:0,height:p.height},o)),`reaction-time collision speed=${speed} dt=${dt} distance=${distance} height=${p.height}`);
    }
    assert.equal(phase,5);
  }
});

test('crossing a roof gap leaves time to land and react before the next roof obstacle',()=>{
  for(const [stage,takeoff] of [[0,106],[1,88],[2,67]])for(const speed of [16,29,40])for(const dt of [1/60,.04]){
    const section=makeCourseSegment(stage,()=>.5),p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    const roofObstacle=section.obstacles.find(o=>['barrier','gate'].includes(o.type)&&o.lane===1&&o.base>0);
    let distance=takeoff,landed=false;
    jumpRunner(p);
    while(distance<roofObstacle.offset+.5){
      const objects=section.obstacles.map(o=>({...o,z:3+distance-o.offset}));
      if(p.grounded&&!landed){landed=true;assert.ok((roofObstacle.offset-distance)/speed>.12,`no reaction room stage=${stage} speed=${speed} distance=${distance}`);}
      if(landed&&p.grounded&&distance>=roofObstacle.offset-speed*.16){
        if(roofObstacle.type==='barrier')jumpRunner(p);
      }
      distance+=speed*dt;
      for(const o of objects)o.z+=speed*dt;
      stepVertical(p,objects,0,3,dt);
      assert.ok(!objects.some(o=>terrainCollision({x:0,height:p.height,sliding:landed&&roofObstacle.type==='gate'},o)),`roof obstacle hit stage=${stage} speed=${speed} dt=${dt} distance=${distance} height=${p.height}`);
    }
    assert.equal(landed,true);
  }
});
