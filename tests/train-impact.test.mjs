import test from 'node:test';
import assert from 'node:assert/strict';
import {LANES} from '../src/game-state.mjs';
import {makeCourseSegment} from '../src/course.js';
import {PLAYER_Z,stepRunnerOnTrack,terrainCollision} from '../src/terrain.js';

const ground = () => ({height:0,velocity:0,grounded:true,surface:'ground',base:0});
const train = (lane,options={}) => ({type:'train',lane,z:PLAYER_Z,length:20,roof:3,...options});
const move = (runner,objects,lane,returnLane,x=LANES[lane]) =>
  stepRunnerOnTrack(runner,objects,{x,lane,returnLane,dt:.04});

test('a side impact returns to the source lane even on a previously scored train',()=>{
  const runner=ground();
  const obstacle=train(2,{checked:true});
  const result=move(runner,[obstacle],2,1,1.7);
  assert.equal(result.impact,obstacle);
  assert.equal(result.lane,1);
  assert.equal(result.x,LANES[1]);
  assert.equal(terrainCollision({x:result.x,height:runner.height},obstacle),false);
});

test('a head-on impact moves to the closest open lane if the original lane is blocked',()=>{
  const runner=ground();
  const obstacle=train(1,{type:'oncoming'});
  const result=move(runner,[train(0),obstacle],1,1);
  assert.equal(result.impact,obstacle);
  assert.equal(result.lane,2);
  assert.equal(result.support.type,'ground');
});

test('when three train bodies block the ground, the player lands above the collision in the original lane',()=>{
  const runner=ground();
  const obstacles=[train(0),train(1),train(2)];
  const result=move(runner,obstacles,2,1,1.7);
  assert.equal(result.impact,obstacles[2]);
  assert.equal(result.lane,1);
  assert.equal(runner.height,3);
  assert.equal(runner.grounded,true);
  assert.ok(obstacles.every(obstacle=>!terrainCollision({x:result.x,height:runner.height},obstacle)));
});

test('normal stair approaches and roof movement do not trigger a bounce',()=>{
  const segment=makeCourseSegment(0,()=>.5);
  for(const speed of [16,40]){
    const runner=ground();
    for(let distance=30;distance<=55;distance+=speed*.04){
      const objects=segment.obstacles.map(obstacle=>({...obstacle,z:PLAYER_Z+distance-obstacle.offset}));
      assert.equal(move(runner,objects,1,1).impact,null,`false collision at ${distance}m`);
    }
    assert.equal(runner.height,3);
    const roofMove=move(runner,[train(1),train(2)],2,1,1.3);
    assert.equal(roofMove.impact,null);
    assert.equal(roofMove.x,1.3);
    assert.equal(runner.height,3);
  }
});
