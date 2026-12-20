import test from 'node:test';
import assert from 'node:assert/strict';

test('stairs lift a grounded runner smoothly onto a train roof',async()=>{
  const {stepVertical,surfaceAt}=await import('../src/terrain.js');
  const train={type:'train',lane:1,z:-15,length:26,roof:3};
  const stairs={type:'stairs',lane:1,z:3,length:10,roof:3};
  assert.equal(surfaceAt([stairs],0,8).height,0);
  assert.equal(surfaceAt([stairs],0,3).height,1.5);
  const player={height:0,velocity:0,grounded:true,surface:'ground'};
  stairs.z=-2;
  for(let i=0;i<80;i++){
    stairs.z+=.16;train.z=stairs.z-18;
    stepVertical(player,[stairs,train],0,3,.01);
  }
  assert.equal(player.grounded,true);assert.ok(Math.abs(player.height-3)<1e-6);assert.equal(player.surface,'train');
});
test('jumping across a gap lands on the next train and allows another jump',async()=>{
  const {stepVertical,jumpRunner}=await import('../src/terrain.js');
  const train={type:'train',lane:1,z:-10,length:20,roof:3};
  const player={height:3,velocity:0,grounded:true,surface:'train'};
  jumpRunner(player);
  let sawAir=false;
  for(let i=0;i<100;i++){
    train.z+=.16;stepVertical(player,[train],0,3,.01);
    if(!player.grounded)sawAir=true;
  }
  assert.equal(sawAir,true);assert.equal(player.grounded,true);assert.equal(player.height,3);
  assert.equal(jumpRunner(player),true);assert.ok(player.velocity>0);
});
test('walking off a roof falls to ground, and roofs cannot be climbed through their sides',async()=>{
  const {stepVertical}=await import('../src/terrain.js');
  const player={height:3,velocity:0,grounded:true,surface:'train'};
  for(let i=0;i<100;i++)stepVertical(player,[],0,3,.01);
  assert.equal(player.height,0);assert.equal(player.grounded,true);
  const ground={height:0,velocity:0,grounded:true,surface:'ground'};
  stepVertical(ground,[{type:'train',lane:1,z:3,length:20,roof:3}],0,3,.02);
  assert.equal(ground.height,0);
});
test('a jump from a lower roof lands on a higher train roof',async()=>{
  const {stepVertical,jumpRunner}=await import('../src/terrain.js');
  const next={type:'train',lane:1,z:-10,length:20,roof:3.6};
  const player={height:3,velocity:0,grounded:true,surface:'train'};jumpRunner(player);
  for(let i=0;i<100;i++){next.z+=.16;stepVertical(player,[next],0,3,.01);}
  assert.equal(player.grounded,true);assert.equal(player.height,3.6);assert.equal(player.surface,'train');
});
test('jumping on rising stairs is caught by the ramp at normal and maximum speed',async()=>{
  const {stepVertical,jumpRunner,terrainCollision}=await import('../src/terrain.js');
  const {makeCourseSegment}=await import('../src/course.js');
  for(const [speed,trigger] of [[16,35.2],[29,38.28],[40,35.2],[40,38.28]]){
    const segment=makeCourseSegment(0,()=>.5),p={x:0,height:0,velocity:0,grounded:true,surface:'ground'};
    let distance=0,jumped=false;
    while(distance<51){
      if(!jumped&&distance>=trigger-1e-6){assert.equal(jumpRunner(p),true);jumped=true;}
      distance+=speed*.04;
      const objects=segment.obstacles.map(o=>({...o,z:3+distance-o.offset}));
      stepVertical(p,objects,0,3,.04);
      assert.ok(!objects.some(o=>terrainCollision(p,o)),`stair jump collided at speed ${speed}, distance ${distance.toFixed(2)}, height ${p.height}`);
    }
    assert.equal(jumped,true);assert.equal(p.grounded,true);assert.equal(p.height,3);
  }
});
test('roof barriers use their own height, and standing on a train does not count as collision',async()=>{
  const {terrainCollision}=await import('../src/terrain.js');
  assert.equal(terrainCollision({x:0,height:3,sliding:false},{type:'train',lane:1,z:3,length:20,roof:3}),false);
  assert.equal(terrainCollision({x:0,height:0,sliding:false},{type:'train',lane:1,z:3,length:20,roof:3}),true);
  assert.equal(terrainCollision({x:0,height:3,sliding:false},{type:'barrier',lane:1,z:3,base:3}),true);
  assert.equal(terrainCollision({x:0,height:4.4,sliding:false},{type:'barrier',lane:1,z:3,base:3}),false);
  assert.equal(terrainCollision({x:0,height:3.6,sliding:true},{type:'gate',lane:1,z:3,base:3.6}),false);
  assert.equal(terrainCollision({x:0,height:0,sliding:false},{type:'gate',lane:1,z:3,base:3.6}),false);
});
test('regular courses include climbable roofs and dual traffic courses reserve a clear ground escape',async()=>{
  const {makeCourseSegment}=await import('../src/course.js');
  for(let i=0;i<30;i++){
    const s=makeCourseSegment(i);
    assert.equal(s.length,160);
    if(s.doubleTraffic){
      assert.ok(!s.obstacles.some(o=>o.type==='train'||o.type==='stairs'));
      assert.ok(!s.obstacles.some(o=>o.lane===s.groundLane&&o.offset>70&&o.offset<120));
      continue;
    }
    assert.ok(s.obstacles.some(o=>o.type==='stairs'));
    const trains=s.obstacles.filter(o=>o.type==='train');
    assert.ok(trains.length>=3);
    for(const point of [24,145])assert.ok(!trains.some(o=>o.lane===s.groundLane&&Math.abs(o.offset-point)<=o.length/2));
    const main=trains.filter(o=>o.lane===s.mainLane).sort((a,b)=>a.offset-b.offset);
    assert.ok(main.some((a,j)=>j>0&&a.offset-a.length/2>main[j-1].offset+main[j-1].length/2));
    assert.ok([...s.rice,...s.tokens].some(o=>o.y>3));
  }
});
