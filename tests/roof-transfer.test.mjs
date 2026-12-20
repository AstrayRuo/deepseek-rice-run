import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCourseSegment} from '../src/course.js';
import {stepVertical,terrainCollision,surfaceAt,jumpRunner} from '../src/terrain.js';
import {newRun,stepRun} from '../src/game-state.mjs';

test('moving, staggered same-height roofs accept left and right transfers at their ends',async()=>{
  const {beginRoofTransfer}=await import('../src/roof-transfer.js');
  const segment=makeCourseSegment(0,()=>.5);
  for(const [speed,start,from,to] of [[16,71,0,1],[16,75,0,1],[29,65,0,1],[29,69,0,1],[29,71,1,0],[16,65,1,0]])for(const dt of [1/60,.04]){
    let distance=start,x=(from-1)*2.6;
    let objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    assert.equal(surfaceAt(objects,x,3).height,3);
    assert.equal(beginRoofTransfer(p,objects,from,to,3,speed),true);
    for(let i=0;i<Math.ceil(.9/dt);i++){
      distance+=speed*dt;x+=((to-1)*2.6-x)*(1-Math.exp(-16*dt));
      objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));stepVertical(p,objects,x,3,dt);
      assert.ok(!objects.some(o=>o.type==='train'&&terrainCollision({x,height:p.height},o)),`transfer hit a train: speed=${speed}, start=${start}, ${from}->${to}, d=${distance.toFixed(2)}`);
    }
    assert.equal(p.grounded,true);assert.equal(p.height,3);
  }
});
test('roof transfers do not lift ground runners or enter higher or unreachable roofs',async()=>{
  const {beginRoofTransfer}=await import('../src/roof-transfer.js');
  const trains=[{type:'train',lane:0,z:3,length:30,roof:3},{type:'train',lane:1,z:3,length:30,roof:3}];
  assert.equal(beginRoofTransfer({height:0,grounded:true,surface:'ground'},trains,0,1,3,16),false);
  const p={height:3,grounded:true,surface:'train',base:3};
  assert.equal(beginRoofTransfer(p,[trains[0],{...trains[1],roof:4.2}],0,1,3,16),false);
  assert.equal(beginRoofTransfer(p,[trains[0],{...trains[1],z:-40}],0,1,3,16),false);
  assert.equal(beginRoofTransfer(p,trains,0,2,3,16),false);
});
test('an explicit jump interrupts a roof step without granting a double jump',async()=>{
  const {beginRoofTransfer}=await import('../src/roof-transfer.js');
  const trains=[{type:'train',lane:0,z:3,length:30,roof:3},{type:'train',lane:1,z:3,length:30,roof:3}];
  const p={height:3,velocity:0,grounded:true,surface:'train',base:3};
  beginRoofTransfer(p,trains,0,1,3,16);stepVertical(p,trains,-1.3,3,.05);
  assert.equal(jumpRunner(p),true);assert.equal(p.roofTransfer,null);assert.ok(p.velocity>0);
  assert.equal(jumpRunner(p),false);
});
test('a roof ending too soon defers the side-step briefly instead of dropping the runner',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  const segment=makeCourseSegment(1,()=>.5);let distance=84,lane=2,x=2.6,pending=1;
  const p={height:3,velocity:0,grounded:true,surface:'train',base:3};
  let objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
  const first=requestRoofLaneChange(p,objects,lane,pending,3,16);
  assert.deepEqual(first,{lane:2,pending:1});
  for(let i=0;i<40;i++){
    if(pending!==null){const request=requestRoofLaneChange(p,objects,lane,pending,3,16);lane=request.lane;pending=request.pending;}
    distance+=.64;objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
    x+=((lane-1)*2.6-x)*(1-Math.exp(-16*.04));stepVertical(p,objects,x,3,.04);
    assert.ok(!objects.some(o=>o.type==='train'&&terrainCollision({x,height:p.height},o)));
  }
  assert.equal(lane,1);assert.equal(pending,null);assert.equal(p.grounded,true);assert.equal(p.height,3);
});

test('a same-height request at a mixed-height car tail never releases into a taller train',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  for(const stage of [2,5,11,14])for(const main of [0,1,2])for(const speed of [16,29])for(const dt of [1/144,1/60,.04]){
    const segment=makeCourseSegment(stage,()=> (main+.1)/3),from=segment.obstacles.find(o=>o.type==='train'&&o.length===68).lane;
    if(Math.abs(main-from)!==1)continue;
    let distance=67,lane=from,x=(from-1)*2.6,pending=main;
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    let objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
    assert.equal(surfaceAt(objects,(main-1)*2.6).height,3);
    for(let i=0;i<Math.ceil(1/dt);i++){
      if(pending!==null){const r=requestRoofLaneChange(p,objects,lane,pending,3,speed);lane=r.lane;pending=r.pending;}
      distance+=speed*dt;objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
      x+=((lane-1)*2.6-x)*(1-Math.exp(-16*dt));stepVertical(p,objects,x,3,dt);
      assert.ok(!objects.some(o=>o.type==='train'&&terrainCollision({x,height:p.height},o)),`mixed-height transfer hit a train: stage=${stage}, main=${main}, speed=${speed}, dt=${dt}, distance=${distance}`);
    }
    assert.equal(lane,main);assert.equal(p.height,3.6);assert.equal(p.grounded,true);
  }
});

test('a small height difference between parallel roofs is crossed safely in both directions',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  const trains=[{type:'train',lane:0,z:3,length:60,roof:3},{type:'train',lane:1,z:3,length:60,roof:3.6}];
  for(const [from,to] of [[0,1],[1,0]])for(const dt of [1/240,1/144,1/60,.04]){
    const h=trains[from].roof,p={height:h,velocity:0,grounded:true,surface:'train',base:h,supportHeight:h,supportType:'train'};
    let x=(from-1)*2.6;
    assert.deepEqual(requestRoofLaneChange(p,trains,from,to,3,23,x),{lane:to,pending:null});
    for(let i=0;i<Math.ceil(.9/dt);i++){
      x+=((to-1)*2.6-x)*(1-Math.exp(-16*dt));stepVertical(p,trains,x,3,dt);
      assert.ok(!trains.some(o=>terrainCollision({x,height:p.height},o)),`height transfer hit a train: ${from}->${to}, dt=${dt}`);
    }
    assert.equal(p.height,trains[to].roof);assert.equal(p.grounded,true);
  }
});

test('short equal-height landing space defers until the next safe roof is reachable',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  for(const [index,start,speed] of [[1,85,16],[10,82.9,20]]){
    const segment=makeCourseSegment(index,()=>.4);
    let distance=start,lane=segment.obstacles.find(o=>o.type==='train'&&o.length===60).lane,x=(lane-1)*2.6,pending=1;
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    let objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
    assert.deepEqual(requestRoofLaneChange(p,objects,lane,1,3,speed,x),{lane,pending:1});
    for(let i=0;i<40;i++){
      if(pending!==null){const r=requestRoofLaneChange(p,objects,lane,pending,3,speed,x);lane=r.lane;pending=r.pending;}
      distance+=speed*.04;objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
      x+=((lane-1)*2.6-x)*(1-Math.exp(-16*.04));stepVertical(p,objects,x,3,.04);
      assert.ok(!objects.some(o=>o.type==='train'&&terrainCollision({x,height:p.height},o)),`equal-height tail transfer hit a train: index=${index}, distance=${distance}`);
    }
    assert.equal(lane,1);assert.equal(p.grounded,true);assert.equal(p.height,3);
  }
});

test('later mixed-height course transfers remain safe with the real distance-based acceleration',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  for(const start of [900,908,915,1822.5,1830,1833])for(const dt of [1/144,1/60,.04]){
    const stage=Math.floor(start/160),segment=makeCourseSegment(stage,()=>.4),main=1;
    const from=segment.obstacles.find(o=>o.type==='train'&&o.length===68).lane;
    const run=newRun();run.distance=start;run.speed=16+start/420;
    let lane=from,x=(from-1)*2.6,pending=main;
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    let objects=segment.obstacles.map(o=>({...o,z:3+run.distance-stage*160-o.offset}));
    let landed=false;
    for(let i=0;i<Math.ceil(1.2/dt);i++){
      stepRun(run,dt);
      if(pending!==null){const r=requestRoofLaneChange(p,objects,lane,pending,3,run.speed,x);lane=r.lane;pending=r.pending;}
      objects=segment.obstacles.map(o=>({...o,z:3+run.distance-stage*160-o.offset}));
      x+=((lane-1)*2.6-x)*(1-Math.exp(-16*dt));stepVertical(p,objects,x,3,dt);
      assert.ok(!objects.some(o=>o.type==='train'&&terrainCollision({x,height:p.height},o)),`accelerating transfer hit a train: start=${start}, dt=${dt}, distance=${run.distance}`);
      if(lane===main&&!p.roofTransfer&&p.grounded&&p.surface==='train'&&Math.abs(x)<.04){landed=true;break;}
    }
    assert.equal(landed,true,`no safe destination landing: start=${start}, dt=${dt}`);
  }
});

test('jumping during the initial upward side-step preserves high-roof clearance without a double jump',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  const trains=[{type:'train',lane:0,z:3,length:80,roof:3},{type:'train',lane:1,z:3,length:80,roof:3.6}];
  for(const dt of [1/240,1/144,1/60,.04])for(const delay of [0,2]){
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3};let x=-2.6;
    assert.equal(requestRoofLaneChange(p,trains,0,1,3,23,x).lane,1);
    for(let i=0;i<delay;i++){x+=(0-x)*(1-Math.exp(-16*dt));stepVertical(p,trains,x,3,dt);}
    assert.equal(jumpRunner(p),true);assert.equal(jumpRunner(p),false);
    for(let i=0;i<Math.ceil(.9/dt);i++){
      x+=(0-x)*(1-Math.exp(-16*dt));stepVertical(p,trains,x,3,dt);
      assert.ok(!trains.some(o=>terrainCollision({x,height:p.height},o)),`jump interrupted clearance: dt=${dt}, delay=${delay}, height=${p.height}`);
      assert.ok(p.height<=3+10.5**2/50+1e-6);
    }
    assert.equal(p.grounded,true);assert.equal(p.height,3.6);
  }
});

test('jump-before-lane input waits for higher-roof clearance and keeps the original jump',async()=>{
  const {requestRoofLaneChange}=await import('../src/roof-transfer.js');
  for(const future of [0,1.2])for(const dt of [1/240,1/120,1/100,1/60,.04]){
    const trains=[{type:'train',lane:0,z:3,length:80,roof:3},{type:'train',lane:1,z:future?3-40-future:3,length:80,roof:3.6}];
    const p={height:3,velocity:0,grounded:true,surface:'train',base:3,supportHeight:3,supportType:'train'};
    let lane=0,pending=1,x=-2.6;
    assert.equal(jumpRunner(p),true);
    assert.deepEqual(requestRoofLaneChange(p,trains,0,1,3,23,x),{lane:0,pending:1});
    assert.equal(jumpRunner(p),false);
    for(let i=0;i<Math.ceil(.95/dt);i++){
      if(pending!==null){const r=requestRoofLaneChange(p,trains,lane,pending,3,23,x);lane=r.lane;pending=r.pending;}
      for(const o of trains)o.z+=23*dt;
      x+=((lane-1)*2.6-x)*(1-Math.exp(-16*dt));stepVertical(p,trains,x,3,dt);
      assert.ok(!trains.some(o=>terrainCollision({x,height:p.height},o)),`jump-before-lane hit a train: dt=${dt}, height=${p.height}`);
      assert.ok(p.height<=3+10.5**2/50+1e-6);
    }
    assert.equal(lane,1);assert.equal(p.height,3.6);assert.equal(p.grounded,true);
  }
});
