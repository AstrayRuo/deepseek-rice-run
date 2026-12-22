const trailStarts = [8, 33, 57, 81, 105, 132];
const trails = (...placements) => placements.map((placement, index) =>
  typeof placement === 'number' ? [placement, trailStarts[index]] : placement);
const train = (lane, start, length, stairs = false, roof = 3) => ({ lane, start, length, stairs, roof });
const barrier = (lane, offset, base = 0) => ({ type: 'barrier', lane, offset, base });
const gate = (lane, offset, base = 0) => ({ type: 'gate', lane, offset, base });

// Each preset leaves a ground lane open from entry to exit. Early coin trails
// point toward the first ramp, which can be on any of the three lanes.
export const OPENING_PRESETS = [
  {
    id: 'opening-return-track',
    name: '回环车道',
    safeLane: 2,
    trains: [train(1, 34, 42, true), train(1, 86, 31), train(1, 123, 17), train(0, 57, 33, true)],
    boards: [gate(0, 102), barrier(0, 125)],
    trails: trails(1, 1, 1, 2, 1, 2)
  },
  {
    id: 'opening-platform',
    name: '侧线站台',
    safeLane: 0,
    trains: [train(1, 43, 34, true), train(1, 83, 38), train(2, 35, 32), train(2, 97, 27, true)],
    boards: [barrier(2, 74), gate(2, 135)],
    trails: trails(1, 1, 1, [0, 85], 2, 0)
  },
  {
    id: 'opening-high-deck',
    name: '高低车顶',
    safeLane: 2,
    trains: [train(1, 36, 44, true), train(1, 88, 38, false, 3.6), train(0, 33, 25), train(0, 107, 23, true)],
    boards: [gate(0, 83), barrier(1, 117, 3.6)],
    trails: trails(1, 1, 1, 2, 1, 2)
  },
  {
    id: 'opening-siding',
    name: '长梯岔线',
    safeLane: 0,
    trains: [train(1, 50, 28, true), train(1, 87, 30), train(1, 123, 19), train(2, 26, 21), train(2, 58, 36, true)],
    boards: [gate(2, 114)],
    trails: trails(1, 0, 1, 2, 1, 0)
  },
  {
    id: 'opening-left-express',
    name: '左线快登',
    safeLane: 2,
    trains: [train(0, 32, 48, true), train(0, 89, 36), train(1, 42, 23), train(1, 98, 34, true)],
    boards: [gate(1, 74)],
    trails: trails(0, 0, 0, [2, 85], 0, 2)
  },
  {
    id: 'opening-left-ascending',
    name: '左行高台',
    safeLane: 1,
    trains: [train(0, 45, 42, true), train(0, 96, 39, false, 3.6), train(2, 27, 26), train(2, 72, 46, true)],
    boards: [gate(0, 130, 3.6), barrier(2, 125)],
    trails: trails(0, 0, 0, [1, 85], 0, 1)
  },
  {
    id: 'opening-right-gateway',
    name: '右线进站',
    safeLane: 0,
    trains: [train(2, 38, 50, true), train(2, 97, 29), train(1, 86, 42, true)],
    boards: [gate(1, 44), barrier(1, 136)],
    trails: trails(2, 2, 2, [0, 85], 2, 0)
  },
  {
    id: 'opening-right-paired',
    name: '双车岔口',
    safeLane: 1,
    trains: [train(2, 46, 33, true), train(2, 88, 34, false, 3.6), train(2, 127, 14), train(0, 22, 14), train(0, 39, 25)],
    boards: [barrier(0, 89), gate(0, 130)],
    trails: trails(2, 2, 2, [1, 85], 2, 1)
  },
  {
    id: 'opening-center-doubles',
    name: '中线双邻车',
    safeLane: 0,
    trains: [train(1, 33, 49, true), train(1, 92, 38), train(2, 24, 27), train(2, 56, 38)],
    boards: [barrier(2, 115)],
    trails: trails(1, 1, 1, [0, 85], 1, 0)
  },
  {
    id: 'opening-center-late-ramp',
    name: '缓登岔口',
    safeLane: 2,
    trains: [train(1, 47, 38, true), train(1, 95, 39), train(0, 37, 35), train(0, 101, 27, true)],
    boards: [gate(0, 26), barrier(1, 118, 3)],
    trails: trails(1, 1, 1, [2, 85], 1, 2)
  }
];

export const COURSE_PRESETS = [
  {
    id: 'close-roofs',
    name: '短距接力',
    safeLane: 2,
    trains: [train(1, 36, 38, true), train(1, 82, 33), train(0, 60, 43, true)],
    boards: [barrier(0, 36), gate(1, 109, 3), barrier(0, 128)],
    trails: trails(2, 1, 1, 0, 2, 2)
  },
  {
    id: 'raised-third-car',
    name: '高台三连跳',
    safeLane: 0,
    trains: [train(1, 39, 31, true), train(1, 77, 40, false, 3.6), train(1, 124, 15), train(2, 52, 44, true)],
    boards: [barrier(2, 120), gate(1, 119)],
    trails: trails(0, 1, 2, 2, 1, 0)
  },
  {
    id: 'parallel-outer-roofs',
    name: '外侧双车顶',
    safeLane: 1,
    trains: [train(0, 34, 43, true), train(0, 84, 38), train(2, 49, 46, true)],
    boards: [barrier(2, 115), gate(0, 128)],
    trails: trails(1, 0, 0, 2, 0, 1)
  },
  {
    id: 'staggered-middle',
    name: '错位编组',
    safeLane: 2,
    trains: [train(0, 58, 30, true), train(1, 28, 25), train(1, 67, 31, true), train(1, 107, 30)],
    boards: [gate(0, 36), barrier(0, 122)],
    trails: trails(2, 2, 0, 1, 2, 2)
  },
  {
    id: 'double-platform',
    name: '双站台',
    safeLane: 0,
    trains: [train(1, 45, 35, true), train(2, 69, 42, true), train(2, 118, 22, false, 3.6)],
    boards: [gate(1, 105), barrier(1, 129)],
    trails: trails(0, 1, 1, 2, 0, 0)
  },
  {
    id: 'edge-express',
    name: '边线长列车',
    safeLane: 1,
    trains: [train(0, 48, 36, true), train(0, 91, 49), train(2, 25, 28)],
    boards: [barrier(2, 69), gate(2, 92)],
    trails: trails(1, 1, 0, [1, 85], 0, 1)
  },
  {
    id: 'alternating-rooftops',
    name: '交替高台',
    safeLane: 2,
    trains: [train(0, 33, 41, true), train(0, 80, 35, false, 3.6), train(1, 51, 44, true), train(1, 102, 33)],
    boards: [gate(1, 90, 3), barrier(0, 131)],
    trails: trails(2, 0, 0, 0, 1, 2)
  },
  {
    id: 'long-deck',
    name: '长车天桥',
    safeLane: 0,
    trains: [train(1, 52, 68, true), train(2, 25, 19), train(2, 82, 26)],
    boards: [barrier(2, 61), gate(2, 128), barrier(1, 119, 3)],
    trails: trails(0, 0, 1, 1, 1, 0)
  },
  {
    id: 'height-crossing',
    name: '高低并线',
    safeLane: 2,
    trains: [train(0, 39, 42, true), train(0, 90, 33), train(1, 56, 52, false, 3.6)],
    boards: [barrier(0, 96, 3), gate(1, 126)],
    trails: trails(2, 0, 0, 1, 0, 2)
  },
  {
    id: 'ground-timing',
    name: '地面节拍',
    safeLane: 1,
    trains: [train(0, 44, 43, true), train(0, 94, 38)],
    boards: [barrier(2, 32), gate(2, 61), barrier(2, 95), gate(2, 124)],
    trails: trails(1, 0, 0, 1, 0, 1)
  },
  {
    id: 'three-small-decks',
    name: '三道短车顶',
    safeLane: 0,
    trains: [train(1, 35, 28, true), train(1, 70, 34), train(1, 111, 22), train(2, 83, 41, true)],
    boards: [gate(2, 47), barrier(2, 66)],
    trails: trails(0, 1, 0, 1, 2, 0)
  },
  {
    id: 'outer-high-decks',
    name: '外线高台',
    safeLane: 1,
    trains: [train(0, 37, 40, true), train(0, 84, 36, false, 3.6), train(2, 54, 32, true), train(2, 93, 44, false, 3.6)],
    boards: [barrier(0, 129), barrier(2, 119, 3.6)],
    trails: trails(1, 0, 0, 1, 2, 1)
  },
  {
    id: 'center-approach',
    name: '中线来车',
    safeLane: 2,
    trains: [train(0, 44, 42, true), train(0, 96, 32, false, 3.6)],
    boards: [barrier(0, 137)],
    traffic: [
      { lane: 1, offset: 79, length: 38, activateOffset: 42, rear: [{ type: 'barrier', offset: 139 }] }
    ],
    trails: trails(2, 0, 0, [2, 85], 0, 2)
  },
  {
    id: 'short-express',
    name: '侧线快车',
    safeLane: 0,
    trains: [train(1, 38, 53, true), train(1, 100, 35)],
    boards: [gate(1, 129, 3)],
    traffic: [
      { lane: 2, offset: 84, length: 34, activateOffset: 47, rear: [{ type: 'gate', offset: 137 }] }
    ],
    trails: trails(0, 1, 1, [0, 85], 1, 0)
  },
  {
    id: 'double-approach',
    name: '错时双来车',
    safeLane: 1,
    trains: [],
    boards: [],
    traffic: [
      { lane: 0, offset: 81, length: 36, activateOffset: 45, rear: [{ type: 'barrier', offset: 136 }] },
      { lane: 2, offset: 87, length: 34, activateOffset: 48, rear: [{ type: 'gate', offset: 140 }] }
    ],
    trails: trails(1, [1, 29], [1, 49], 1, 1, 1)
  },
  {
    id: 'traffic-and-roof',
    name: '车顶会车',
    safeLane: 1,
    trains: [train(2, 32, 39, true), train(2, 78, 40), train(2, 127, 14)],
    boards: [gate(2, 122)],
    traffic: [
      { lane: 0, offset: 82, length: 34, activateOffset: 48, rear: [{ type: 'barrier', offset: 137 }] }
    ],
    trails: trails(1, 2, 1, [2, 85], 2, 1)
  }
];
