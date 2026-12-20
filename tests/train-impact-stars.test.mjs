import assert from 'node:assert/strict';
import test from 'node:test';
import {createTrainImpactStars} from '../src/train-impact-stars.js';

const positions=root=>root.children.map(star=>star.position.toArray());

test('train impact stars orbit for one second and reuse their meshes on another hit',()=>{
  const {root,trigger,update,reset}=createTrainImpactStars();
  const stars=root.children.slice();
  assert.equal(root.visible,false);
  assert.equal(stars.length,3);

  trigger();
  const start=positions(root);
  update(0,2,3,4);
  assert.equal(root.visible,true);
  assert.deepEqual(root.position.toArray(),[2,3,4]);
  assert.deepEqual(positions(root),start);
  update(.35,2,3,4);
  assert.notDeepEqual(positions(root),start);

  trigger();
  assert.deepEqual(root.children,stars);
  assert.deepEqual(positions(root),start);
  for(let frame=0;frame<59;frame++)update(1/60,2,3,4);
  assert.equal(root.visible,true);
  update(1/60,2,3,4);
  assert.equal(root.visible,false);

  trigger();
  reset();
  assert.equal(root.visible,false);
});

test('reduced-motion stars stay still and fade at the tracked head position',()=>{
  const {root,trigger,update}=createTrainImpactStars({reducedMotion:true});
  trigger();
  const start=positions(root);
  const [face]=root.children[0].material;
  const opacity=face.opacity;
  update(.85,5,6,7);
  assert.equal(root.visible,true);
  assert.deepEqual(root.position.toArray(),[5,6,7]);
  assert.deepEqual(positions(root),start);
  assert.ok(face.opacity>0&&face.opacity<opacity);
  update(.15,5,6,7);
  assert.equal(root.visible,false);
});
