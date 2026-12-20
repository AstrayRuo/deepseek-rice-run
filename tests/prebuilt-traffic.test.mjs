import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCourseSegment} from '../src/course.js';
import {oncomingPlacement,oncomingZ,trainSpeed} from '../src/traffic.js';
import {speedAt} from '../src/difficulty.js';

test('traffic obstacles already exist behind each train and never intersect its moving body',()=>{
  for(const stage of [3,6,9,12,63,66,147,150]){
    const section=makeCourseSegment(stage,()=>.5),start=stage*160;
    for(const def of section.obstacles.filter(o=>o.type==='oncoming')){
      const boards=section.obstacles.filter(o=>o.behindTrainId===def.trainId);
      assert.ok(boards.length>0,'rear obstacles must be part of the initial course');
      for(const board of boards){
        assert.equal(board.lane,def.lane);assert.ok(board.offset<=160);
        let lastGap=-Infinity;
        for(const local of [-180,0,45,75,110,159]){
          const car=oncomingPlacement(def,start,start+local),boardZ=3+local-board.offset;
          const gap=car.z-car.length/2-(boardZ+(board.length??.7)/2);
          assert.ok(gap>3,`rear obstacle overlaps or precedes train: stage=${stage}, local=${local}, gap=${gap}`);
          assert.ok(gap>=lastGap-1e-8);lastGap=gap;
        }
      }
    }
  }
});

test('generated trains move thirty percent faster while the runner retains its speed curve',()=>{
  const def=makeCourseSegment(6,()=>.5).obstacles.find(o=>o.type==='oncoming');
  for(const distance of [1100,7000,16000,30000]){
    const speed=speedAt(distance),car=oncomingPlacement(def,960,distance);
    const movement=oncomingZ(car,distance+speed*.01)-oncomingZ(car,distance);
    assert.ok(Math.abs(movement-(speed+13)*.01)<.0001,`incorrect train movement at ${distance}m`);
    assert.equal(trainSpeed(car,speed),speed+13);
  }
});
