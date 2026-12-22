import test from 'node:test';
import assert from 'node:assert/strict';
import {terrainCollision,PLAYER_Z} from '../src/terrain.js';
import {obstacleModel} from '../src/models.js';
import {animateHazard,rollerZ} from '../src/night-hazards.js';
import {createPresetCourse} from '../src/preset-course.js';

test('the four new hazards each have a readable escape',()=>{
  const hit=(type,height=0,sliding=false,opens=false,x=0)=>
    terrainCollision({x,height,sliding},{type,lane:1,z:PLAYER_Z,opens});
  assert.ok(hit('roller')&&!hit('roller',1.7));
  assert.ok(hit('drone')&&!hit('drone',0,true)&&hit('drone',2));
  for(const type of ['cargo','shutter']){
    assert.ok(hit(type)&&hit(type,2.2)&&hit(type,0,true));
    assert.ok(!hit(type,0,false,false,2.6));
  }
  assert.ok(!hit('shutter',0,false,true));
});

test('warnings resolve early and rollers meet the player on their prescribed beat',()=>{
  assert.equal(rollerZ(PLAYER_Z),PLAYER_Z);
  assert.ok(rollerZ(PLAYER_Z-12)<PLAYER_Z-12);
  for(const speed of [16,29,40])for(const type of ['drone','shutter']){
    for(const opens of [false,true]){
      const mesh=obstacleModel(type,0,{opens});
      const item={type,mesh,opens,lane:0,z:PLAYER_Z-2*speed};
      const part=mesh.getObjectByName('moving');
      animateHazard(item,speed,0);
      if(type==='drone')assert.ok(part.position.x<0&&part.position.y>3);
      else assert.equal(part.position.y>2,opens);
      item.z=PLAYER_Z-speed;
      animateHazard(item,speed,1);
      const settled=part.position.clone();
      assert.ok(Math.abs(settled.x)<.001);
      if(type==='shutter')assert.equal(settled.y>3,opens);
      item.z=PLAYER_Z;
      animateHazard(item,speed,2);
      assert.ok(part.position.distanceTo(settled)<.01);
    }
  }
});

test('each deck contains all new obstacles and open shutters never point to a blocked lane',()=>{
  const course=createPresetCourse(()=>.24);
  course.next();
  const types=new Set();
  for(let i=0;i<27;i++){
    const segment=course.next();
    for(const o of segment.obstacles){
      types.add(o.type);
      if(o.type!=='shutter'||!o.opens)continue;
      assert.equal(segment.obstacles.filter(other=>other!==o&&other.lane===o.lane&&Math.abs(o.offset-other.offset)<14).length,0);
    }
  }
  for(const name of ['drone','cargo','shutter','roller'])assert.ok(types.has(name));
});
