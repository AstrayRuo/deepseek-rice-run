const trailStarts = [8, 33, 57, 81, 105, 132];
const trails = (...placements) => placements.map((placement, index) =>
  typeof placement === 'number' ? [placement, trailStarts[index]] : placement);
const train = (lane, start, length, stairs = false, roof = 3) => ({ lane, start, length, stairs, roof });
const barrier = (lane, offset, base = 0) => ({ type: 'barrier', lane, offset, base });
const gate = (lane, offset, base = 0) => ({ type: 'gate', lane, offset, base });
const cargo=(lane,offset)=>({type:'cargo',lane,offset,length:2.6,base:0});
const roller=(lane,offset)=>({type:'roller',lane,offset,length:1.45,base:0});
const drone=(lane,offset)=>({type:'drone',lane,offset,length:1.04,base:0});
const checkpoint=(offset,openLane)=>[0,1,2].map(lane=>({
  type:'shutter',lane,offset,opens:lane===openLane,length:1.1,base:0
}));

// entryLane starts a playable ground route. Turns are [metres, next lane].
// Low barriers and overhead gates on that route require jumps and rolls.
export const OPENING_PRESETS = [
  {
    id:'opening-crossroads', name:'左右分流', entryLane:1,
    turns:[[56,0],[103,1]],
    trains:[train(1,72,17),train(2,68,23),train(0,120,19)],
    boards:[...checkpoint(36,1),drone(0,83),roller(1,132)],
    trails:trails(1,1,[0,62],0,[1,109],1)
  },
  {
    id:'opening-duet', name:'起跑双拍', entryLane:1,
    trains:[],
    boards:[drone(0,42),roller(1,42),drone(2,42),gate(1,79),cargo(2,79),
      roller(0,119),drone(1,119),gate(2,119)],
    trails:trails(1,1,1,0,0,1)
  },
  {
    id: 'opening-return-track',
    name: '回环车道',
    entryLane: 2,
    trains: [train(1, 34, 42, true), train(1, 86, 31), train(1, 123, 17), train(0, 57, 33, true)],
    boards: [gate(0, 102), barrier(0, 125), roller(2,72)],
    trails: trails(1, 1, 1, 2, 1, 2)
  },
  {
    id: 'opening-platform',
    name: '侧线站台',
    entryLane: 0,
    trains: [train(1, 43, 34, true), train(1, 83, 38), train(2, 35, 32), train(2, 97, 27, true)],
    boards: [barrier(2, 74), gate(2, 135), drone(0,78)],
    trails: trails(1, 1, 1, [0, 85], 2, 0)
  },
  {
    id: 'opening-high-deck',
    name: '高低车顶',
    entryLane: 2,
    trains: [train(1, 36, 44, true), train(1, 88, 38, false, 3.6), train(0, 33, 25), train(0, 107, 23, true)],
    boards: [gate(0, 83), barrier(1, 117, 3.6), gate(2,64),barrier(2,110)],
    trails: trails(1, 1, 1, 2, 1, 2)
  },
  {
    id: 'opening-siding',
    name: '长梯岔线',
    entryLane: 0,
    trains: [train(1, 50, 28, true), train(1, 87, 30), train(1, 123, 19), train(2, 26, 21), train(2, 58, 36, true)],
    boards: [gate(2, 114), roller(0,71)],
    trails: trails(1, 0, 1, 2, 1, 0)
  },
  {
    id: 'opening-left-express',
    name: '左线快登',
    entryLane: 2,
    trains: [train(0, 32, 48, true), train(0, 89, 36), train(1, 42, 23), train(1, 98, 34, true)],
    boards: [gate(1, 74), gate(2,58),barrier(2,109)],
    trails: trails(0, 0, 0, [2, 85], 0, 2)
  },
  {
    id: 'opening-left-ascending',
    name: '左行高台',
    entryLane: 1,
    trains: [train(0, 45, 42, true), train(0, 96, 39, false, 3.6), train(2, 45, 73, true)],
    boards: [gate(0, 130, 3.6), barrier(2, 125), barrier(1,85)],
    trails: trails(0, 0, 0, [1, 85], 0, 1)
  },
  {
    id: 'opening-right-gateway',
    name: '右线进站',
    entryLane: 0,
    trains: [train(2, 38, 50, true), train(2, 97, 29), train(1, 86, 42, true)],
    boards: [gate(1, 44), barrier(1, 136), barrier(0,82),drone(0,124)],
    trails: trails(2, 2, 2, [0, 85], 2, 0)
  },
  {
    id: 'opening-right-paired',
    name: '双车岔口',
    entryLane: 1,
    trains: [train(2, 46, 33, true), train(2, 88, 34, false, 3.6), train(2, 127, 14), train(0, 46, 18, true)],
    boards: [barrier(0, 89), gate(0, 130), gate(1,37), barrier(1,83)],
    trails: trails(2, 2, 2, [1, 85], 2, 1)
  },
  {
    id: 'opening-center-doubles',
    name: '中线双邻车',
    entryLane: 0,
    trains: [train(1, 33, 49, true), train(1, 92, 38), train(2, 24, 27), train(2, 56, 38)],
    boards: [barrier(2, 115), roller(0,66),drone(0,115)],
    trails: trails(1, 1, 1, [0, 85], 1, 0)
  },
  {
    id: 'opening-center-late-ramp',
    name: '缓登岔口',
    entryLane: 2,
    trains: [train(1, 47, 38, true), train(1, 95, 39), train(0, 101, 27, true)],
    boards: [gate(0, 32), barrier(1, 118, 3), barrier(2,32), drone(2,92)],
    trails: trails(1, 1, 1, [2, 85], 1, 2)
  }
];

const regularPresets = [
  {
    id: 'close-roofs',
    name: '短距接力',
    entryLane: 2,
    trains: [train(1, 36, 38, true), train(1, 82, 33), train(0, 60, 43, true)],
    boards: [barrier(0, 36), gate(1, 109, 3), barrier(0, 128), gate(2,38),barrier(2,84),gate(2,128)],
    trails: trails(2, 1, 1, 0, 2, 2)
  },
  {
    id: 'raised-third-car',
    name: '高台三连跳',
    entryLane: 0,
    trains: [train(1, 39, 31, true), train(1, 77, 40, false, 3.6), train(1, 124, 15), train(2, 52, 44, true)],
    boards: [barrier(2, 120), gate(1, 119), barrier(0,65),gate(0,119)],
    trails: trails(0, 1, 2, 2, 1, 0)
  },
  {
    id: 'parallel-outer-roofs',
    name: '外侧双车顶',
    entryLane: 1,
    trains: [train(0, 34, 43, true), train(0, 84, 38), train(2, 49, 46, true)],
    boards: [barrier(2, 115), gate(0, 128), gate(1,55),gate(1,98)],
    trails: trails(1, 0, 0, 2, 0, 1)
  },
  {
    id: 'staggered-middle',
    name: '错位编组',
    entryLane: 2,
    trains: [train(0, 58, 30, true), train(1, 28, 25), train(1, 67, 31, true), train(1, 107, 30)],
    boards: [gate(0, 36), barrier(0, 122), barrier(2,42),gate(2,90),barrier(2,130)],
    trails: trails(2, 2, 0, 1, 2, 2)
  },
  {
    id: 'double-platform',
    name: '双站台',
    entryLane: 0,
    trains: [train(1, 45, 35, true), train(2, 69, 42, true), train(2, 118, 22, false, 3.6)],
    boards: [gate(1, 105), barrier(1, 129), gate(0,51),barrier(0,110)],
    trails: trails(0, 1, 1, 2, 0, 0)
  },
  {
    id: 'edge-express',
    name: '边线长列车',
    entryLane: 1,
    trains: [train(0, 48, 36, true), train(0, 91, 49), train(2, 25, 28)],
    boards: [barrier(2, 69), gate(2, 92), barrier(1,54),gate(1,115)],
    trails: trails(1, 1, 0, [1, 85], 0, 1)
  },
  {
    id: 'alternating-rooftops',
    name: '交替高台',
    entryLane: 2,
    trains: [train(0, 33, 41, true), train(0, 80, 35, false, 3.6), train(1, 51, 44, true), train(1, 102, 33)],
    boards: [gate(1, 90, 3), barrier(0, 131), gate(2,63),barrier(2,106)],
    trails: trails(2, 0, 0, 0, 1, 2)
  },
  {
    id: 'long-deck',
    name: '长车天桥',
    entryLane: 0,
    trains: [train(1, 52, 68, true), train(2, 25, 19), train(2, 82, 26)],
    boards: [barrier(2, 61), gate(2, 128), barrier(1, 119, 3), barrier(0,47),gate(0,88),barrier(0,130)],
    trails: trails(0, 0, 1, 1, 1, 0)
  },
  {
    id: 'height-crossing',
    name: '高低并线',
    entryLane: 2,
    trains: [train(0, 39, 42, true), train(0, 90, 33), train(1, 56, 52, false, 3.6)],
    boards: [barrier(0, 96, 3), gate(1, 126), gate(2,46),barrier(2,96)],
    trails: trails(2, 0, 0, 1, 0, 2)
  },
  {
    id: 'ground-timing',
    name: '地面节拍',
    entryLane: 1,
    trains: [train(0, 44, 43, true), train(0, 94, 38)],
    boards: [barrier(2, 32), gate(2, 61), barrier(2, 95), gate(2, 124), barrier(1,32),gate(1,61),barrier(1,95),gate(1,124)],
    trails: trails(1, 0, 0, 1, 0, 1)
  },
  {
    id: 'three-small-decks',
    name: '三道短车顶',
    entryLane: 0,
    trains: [train(1, 35, 28, true), train(1, 70, 34), train(1, 111, 22), train(2, 83, 41, true)],
    boards: [gate(2, 47), barrier(2, 66), gate(0,60),barrier(0,100)],
    trails: trails(0, 1, 0, 1, 2, 0)
  },
  {
    id: 'outer-high-decks',
    name: '外线高台',
    entryLane: 1,
    trains: [train(0, 37, 40, true), train(0, 84, 36, false, 3.6), train(2, 54, 32, true), train(2, 93, 44, false, 3.6)],
    boards: [barrier(0, 129), barrier(2, 119, 3.6), barrier(1,74),gate(1,123)],
    trails: trails(1, 0, 0, 1, 2, 1)
  },
  {
    id: 'center-approach',
    name: '中线来车',
    entryLane: 2,
    trains: [train(0, 44, 42, true), train(0, 96, 32, false, 3.6)],
    boards: [barrier(0, 137), barrier(2,48),gate(2,104)],
    traffic: [
      { lane: 1, offset: 79, length: 38, activateOffset: 42, rear: [{ type: 'barrier', offset: 139 }] }
    ],
    trails: trails(2, 0, 0, [2, 85], 0, 2)
  },
  {
    id: 'short-express',
    name: '侧线快车',
    entryLane: 0,
    trains: [train(1, 38, 53, true), train(1, 100, 35)],
    boards: [gate(1, 129, 3), gate(0,53),barrier(0,99)],
    traffic: [
      { lane: 2, offset: 84, length: 34, activateOffset: 47, rear: [{ type: 'gate', offset: 137 }] }
    ],
    trails: trails(0, 1, 1, [0, 85], 1, 0)
  },
  {
    id: 'double-approach',
    name: '错时双来车',
    entryLane: 1,
    trains: [],
    boards: [drone(1,81)],
    traffic: [
      { lane: 0, offset: 81, length: 36, activateOffset: 45, rear: [{ type: 'barrier', offset: 136 }] },
      { lane: 2, offset: 87, length: 34, activateOffset: 48, rear: [{ type: 'gate', offset: 140 }] }
    ],
    trails: trails(1, [1, 29], [1, 49], 1, 1, 1)
  },
  {
    id: 'traffic-and-roof',
    name: '车顶会车',
    entryLane: 1,
    trains: [train(2, 32, 39, true), train(2, 78, 40), train(2, 127, 14)],
    boards: [gate(2, 122), gate(1,41),barrier(1,83),gate(1,126)],
    traffic: [
      { lane: 0, offset: 82, length: 34, activateOffset: 48, rear: [{ type: 'barrier', offset: 137 }] }
    ],
    trails: trails(1, 2, 1, [2, 85], 2, 1)
  }
];

const challenges = [
  {
    id: 'switchyard', name: '三线穿梭', entryLane: 0,
    turns: [[58,1],[98,2]],
    trains: [train(1,30,18),train(2,30,18),train(0,110,19),train(1,110,19)],
    boards: [...checkpoint(87,1)],
    trails: trails(0,0,[1,63],1,[2,107],2)
  },
  {
    id: 'snake', name: '蛇形回切', entryLane: 1,
    turns: [[51,0],[91,1]],
    trains: [train(0,25,14),train(2,25,14),train(1,62,17),train(2,62,17),train(0,104,22),train(2,104,22)],
    boards: [roller(1,34),drone(1,121)],
    trails: trails(1,1,0,[0,78],1,1)
  },
  {
    id: 'split-beat', name: '跳钻三拍', entryLane: 1,
    trains: [],
    boards: [gate(0,44),barrier(1,44),gate(2,44),barrier(0,86),gate(1,86),barrier(2,86),
      gate(0,126),barrier(1,126),barrier(2,126)],
    trails: trails(1,1,0,1,2,0)
  },
  {
    id: 'sky-relay', name: '车顶换乘', entryLane: 2,
    trains: [train(0,36,52,true),train(1,57,77)],
    boards: [gate(0,82,3),gate(2,50),barrier(2,94),gate(2,133)],
    trails: trails(0,0,0,1,1,2)
  },
  {
    id: 'diagonal', name: '斜线突围', entryLane: 0,
    turns: [[67,1],[111,2]],
    trains: [train(1,34,21),train(2,35,57),train(0,79,57),train(1,127,14)],
    boards: [drone(0,46),roller(2,133)],
    trails: trails(0,0,[1,73],[1,91],[2,116],[2,136])
  },
  {
    id: 'bypass', name: '绕行与天桥', entryLane: 1,
    turns: [[50,2],[102,1]],
    trains: [train(2,25,15),train(1,63,27),train(0,40,86,true),train(2,118,22)],
    boards: [barrier(0,69,3),gate(0,113,3),gate(1,35),barrier(2,77)],
    trails: trails(0,0,0,2,[1,108],1)
  },
  {
    id: 'twin-balconies', name: '双层分岔', entryLane: 1,
    trains: [train(0,35,82,true),train(2,35,82,true)],
    boards: [barrier(0,55,3),gate(2,55,3),gate(1,55),gate(0,95,3),barrier(2,95,3),barrier(1,95)],
    trails: trails(2,2,2,2,[2,104],1)
  },
  {
    id: 'rush-hour', name: '夹缝冲刺', entryLane: 1,
    trains: [],
    boards: [gate(1,46),barrier(1,92),gate(1,134)],
    traffic: [
      {lane:0,offset:68,length:36,activateOffset:36,rear:[{type:'gate',offset:124}]},
      {lane:2,offset:98,length:36,activateOffset:52,rear:[{type:'barrier',offset:140}]}
    ],
    trails: trails(1,1,1,1,1,1)
  }
];

export const COURSE_PRESETS = [
  {
    id:'signal-bay',name:'绿灯快线',family:'challenge',entryLane:1,
    turns:[[62,0],[106,1]],trains:[],
    boards:[...checkpoint(40,1),...checkpoint(84,0),...checkpoint(130,1)],
    trails:trails(1,1,[0,77],[0,96],[1,114],[1,135])
  },
  {
    id:'freight-yard',name:'夜班货场',family:'mixed',entryLane:0,
    turns:[[61,1],[105,2]],trains:[],
    boards:[cargo(1,40),drone(0,40),cargo(2,40),cargo(0,84),roller(1,84),cargo(2,84),
      cargo(0,129),cargo(1,129),drone(2,129)],
    trails:trails(0,0,[1,77],[1,96],[2,114],[2,135])
  },
  {
    id:'air-corridor',name:'空中巡航',family:'roof',entryLane:2,
    trains:[train(0,38,68,true),train(1,65,68)],
    boards:[cargo(1,36),roller(2,42),gate(0,60,3),drone(2,87),roller(2,128),cargo(0,130)],
    trails:trails(0,0,0,1,1,2)
  },
  ...challenges.map(p=>({...p,family:'challenge'})),
  ...regularPresets.map(p=>({...p,family:p.traffic||['ground-timing','edge-express','staggered-middle','long-deck'].includes(p.id)?'mixed':'roof'}))
];
