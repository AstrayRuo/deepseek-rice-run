import test from 'node:test';
import assert from 'node:assert/strict';
import {stepVertical,surfaceAt,terrainCollision} from '../src/terrain.js';

test('direct lane changes between overlapping equal-height roofs stay supported without damage',()=>{
  const trains=[{type:'train',lane:0,z:3,length:24,roof:3},{type:'train',lane:1,z:3,length:30,roof:3}];
  for(const dt of [.01,1/60,.04]){
    const p={x:-2.6,height:3,velocity:0,grounded:true,surface:'train',supportHeight:3,supportType:'train'};
    for(let i=0;i<80;i++){
      p.x*=Math.exp(-16*dt);stepVertical(p,trains,p.x,3,dt);
      assert.equal(p.height,3,`same-height roof transfer fell at x ${p.x}, dt ${dt}`);
      assert.equal(p.grounded,true);
      assert.ok(!trains.some(o=>terrainCollision(p,o)));
    }
  }
});
test('a single roof edge, a longitudinal gap, and unequal roofs are not bridged',()=>{
  const left={type:'train',lane:0,z:3,length:24,roof:3};
  assert.equal(surfaceAt([left],-1.3,3).height,0);
  assert.equal(surfaceAt([left,{type:'train',lane:1,z:30,length:20,roof:3}],-1.3,3).height,0);
  assert.equal(surfaceAt([left,{type:'train',lane:1,z:3,length:20,roof:3.6}],-1.3,3).height,0);
  const ground={x:-1.3,height:0,velocity:0,grounded:true,surface:'ground'};
  stepVertical(ground,[left,{type:'train',lane:1,z:3,length:20,roof:3}],-1.3,3,.04);
  assert.equal(ground.height,0,'roof support must not pull a ground runner upward');
});

test('overhead decorative beams clear the highest train plus the full jump and model height',async()=>{
  const THREE=await import('three');const {buildCity}=await import('../src/environment.js');
  const scene=new THREE.Scene(),city=buildCity(scene);scene.updateMatrixWorld(true);
  const beams=[];scene.traverse(n=>{if(n.isMesh&&n.name.startsWith('overhead-'))beams.push(n);});
  const wires=beams.filter(n=>n.name.startsWith('overhead-wire'));
  assert.equal(wires.length,3);
  const maximumHead=.17+3.6+10.5**2/(2*25)+3.3;
  for(const beam of beams){const bounds=new THREE.Box3().setFromObject(beam);assert.ok(bounds.min.y>=18&&bounds.min.y>maximumHead+.4,`${beam.name} cuts through the roof jump envelope`);}
  const before=wires.map(w=>new THREE.Box3().setFromObject(w));
  for(let i=0;i<500;i++)city.update(1.1);scene.updateMatrixWorld(true);
  wires.forEach((wire,i)=>{const bounds=new THREE.Box3().setFromObject(wire);assert.ok(bounds.min.z<=-235&&bounds.max.z>=25,'wire covers the continuous railway');assert.deepEqual(bounds,before[i],'street looping must not break the wire');});
});
