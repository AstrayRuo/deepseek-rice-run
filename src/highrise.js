import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const templates = new Map();
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 1, 10);
const chamferGeometry = new THREE.CylinderGeometry(1, 1, 1, 8, 1, false, Math.PI / 8);
const chamferPositions = chamferGeometry.getAttribute('position');
const chamfer = value => Math.sign(value) * (Math.abs(value) > .8 ? 1 : Math.abs(value) > .1 ? .68 : 0);
for (let vertex = 0; vertex < chamferPositions.count; vertex++) {
  chamferPositions.setX(vertex, chamfer(chamferPositions.getX(vertex)));
  chamferPositions.setZ(vertex, chamfer(chamferPositions.getZ(vertex)));
}
chamferGeometry.computeVertexNormals();

const finish = properties => new THREE.MeshStandardMaterial({ vertexColors: true, ...properties });
const finishes = {
  masonry: finish({ roughness: .82 }),
  glass: finish({ roughness: .27, metalness: .2, envMapIntensity: .85 }),
  metal: finish({ roughness: .48, metalness: .28 }),
  lit: finish({ roughness: .48, emissive: '#e3ab69', emissiveIntensity: .18 }),
};
const swatch = (color, material = 'masonry') => ({ color: new THREE.Color(color), material: finishes[material] });

function builder() {
  const parts = new Map();
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const euler = new THREE.Euler();
  function shape(base, style, x, y, z, sx, sy, sz, rz = 0) {
    position.set(x, y, z);
    scale.set(sx, sy, sz);
    quaternion.setFromEuler(euler.set(0, 0, rz));
    matrix.compose(position, quaternion, scale);
    const geometry = base.clone().applyMatrix4(matrix);
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    for (let vertex = 0; vertex < colors.length; vertex += 3) {
      style.color.toArray(colors, vertex);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const { material } = style;
    if (!parts.has(material)) parts.set(material, []);
    parts.get(material).push(geometry);
  }
  function box(material, x, y, z, sx, sy, sz, rz = 0) {
    shape(boxGeometry, material, x, y, z, sx, sy, sz, rz);
  }
  function cylinder(material, x, y, z, radius, height) {
    shape(cylinderGeometry, material, x, y, z, radius, height, radius);
  }
  function beveled(material, x, y, z, width, height, depth) {
    shape(chamferGeometry, material, x, y, z, width / 2, height, depth / 2);
  }
  function finish(name) {
    const group = new THREE.Group();
    group.name = name;
    let index = 0;
    for (const [material, geometries] of parts) {
      const geometry = mergeGeometries(geometries, false);
      for (const item of geometries) item.dispose();
      if (!geometry) throw new Error(`Cannot merge ${name}`);
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = `${name}-batch-${index++}`;
      mesh.castShadow = material !== finishes.glass && material !== finishes.lit;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
  return { box, cylinder, beveled, finish };
}

function normalizedIndex(value) {
  const index = Number.isFinite(Number(value)) ? Math.trunc(Number(value)) : 0;
  return ((index % 6) + 6) % 6;
}

const names = [
  'setback-apartment-tower', 'curtain-grid-tower', 'slender-service-tower',
  'split-wing-residences', 'chamfered-crown-tower', 'cantilever-terrace-tower'
];

// Wall, podium, glass, frame, accent and metal colors. Materials are shared
// by finish so the extra facade colors do not add draw batches.
const palettes = [
  ['#e3a67e', '#d8bb94', '#356475', '#f2ead1', '#9d573e', '#34666d'],
  ['#78a7b7', '#a6d4c8', '#286589', '#def0db', '#4c7380', '#476a87'],
  ['#bc806b', '#deaf87', '#43566a', '#f5e1c4', '#843f3a', '#625d62'],
  ['#d5ba79', '#a5c3b4', '#3f6869', '#f7eca9', '#687f62', '#58756c'],
  ['#6ba4ab', '#a8bcc3', '#316f8a', '#d6e7d7', '#396d82', '#7792a1'],
  ['#ad9db7', '#b6c4ce', '#426585', '#f3dccc', '#785976', '#526181'],
];

function makeTemplate(index) {
  const variant = index % 3;
  const taller = index >= 3;
  const width = 4.55 + variant * .35 + (taller ? .15 : 0);
  const depth = 7.6 + (index % 2) * .4;
  const front = -width / 2;
  const end = depth / 2;
  const floorHeight = 1.74;
  const baseY = .24;
  const floors = [13, 14, 11][variant] + (taller ? 1 : 0);
  const height = baseY + floors * floorHeight;
  const [wallColor, podiumColor, glassColor, trimColor, accentColor, metalColor] = palettes[index];
  const wall = swatch(wallColor);
  const secondary = swatch(podiumColor);
  const glass = swatch(glassColor, 'glass');
  const cream = swatch(trimColor);
  const accent = swatch(accentColor);
  const metal = swatch(metalColor, 'metal');
  const lit = swatch('#f3cc86', 'lit');
  const leaf = swatch('#58926a');
  const darkGlass = swatch('#34607b', 'glass');
  const b = builder();
  const box = b.box;

  box(secondary, 0, .12, 0, width + .1, .24, depth + .1);
  box(cream, 0, .35, 0, width + .14, .13, depth + .14);

  function streetWindow(face, y, z, paneWidth = .92, paneHeight = 1.03, warm = false) {
    box(accent, face - .027, y, z, .052, paneHeight + .17, paneWidth + .18);
    box(warm ? lit : glass, face - .058, y, z, .024, paneHeight, paneWidth);
    for (const sign of [-1, 1]) {
      box(cream, face - .11, y, z + sign * (paneWidth / 2 + .026), .14, paneHeight + .13, .057);
      box(cream, face - .11, y + sign * (paneHeight / 2 + .026), z, .14, .057, paneWidth + .12);
    }
    box(metal, face - .085, y, z, .075, paneHeight, .039);
    box(cream, face - .14, y - paneHeight / 2 - .078, z, .22, .082, paneWidth + .19);
  }

  function endWindow(faceZ, x, y, paneWidth = .91, warm = false) {
    box(accent, x, y, faceZ + .027, paneWidth + .16, 1.17, .052);
    box(warm ? lit : glass, x, y, faceZ + .057, paneWidth, 1.03, .024);
    for (const sign of [-1, 1]) {
      box(cream, x + sign * (paneWidth / 2 + .025), y, faceZ + .11, .052, 1.13, .14);
      box(cream, x, y + sign * .54, faceZ + .11, paneWidth + .11, .057, .14);
    }
    box(metal, x, y, faceZ + .085, .038, 1.03, .075);
  }

  function entrance(face, z = 0) {
    box(accent, face - .035, .98, z, .06, 1.46, .99);
    box(glass, face - .078, 1.12, z, .035, 1.14, .78);
    for (const sign of [-1, 1]) box(cream, face - .095, 1.02, z + sign * .5, .1, 1.57, .075);
    box(cream, face - .095, 1.85, z, .14, .13, 1.14);
    box(cream, face - .25, 1.91, z, .46, .07, 1.35);
    box(cream, face - .15, .18, z, .32, .12, 1.15);
  }

  function rooftopRoom(x, y, z, roomWidth = 1.2, roomDepth = 1.6) {
    box(secondary, x, y + .53, z, roomWidth, 1.06, roomDepth);
    box(metal, x, y + 1.11, z, roomWidth + .16, .1, roomDepth + .16);
    box(accent, x - roomWidth / 2 - .014, y + .48, z, .028, .7, .43);
    for (let slat = 0; slat < 4; slat++) {
      box(cream, x, y + .38 + slat * .14, z + roomDepth / 2 + .018, roomWidth * .72, .045, .036);
    }
  }

  function planter(x, y, z, length) {
    box(accent, x, y + .17, z, .44, .34, length);
    box(leaf, x, y + .36, z, .35, .12, length - .08);
    for (const offset of [-.32, .26]) b.cylinder(leaf, x, y + .5, z + offset * length, .15, .3);
  }

  if (index === 3) {
    // Two staggered wings flank a recessed stair core above a shared podium.
    const podiumY = baseY + 2 * floorHeight;
    const coreX = .31;
    const coreW = width * .53;
    box(secondary, 0, (baseY + podiumY) / 2, 0, width, podiumY - baseY, depth);
    box(cream, 0, podiumY + .05, 0, width + .26, .17, depth + .22);
    box(accent, coreX, (podiumY + height) / 2, 0, coreW, height - podiumY, depth * .29);
    for (let y = podiumY + .88; y < height; y += floorHeight) {
      box(glass, coreX - coreW / 2 - .033, y, 0, .061, 1.06, .74);
    }
    const wings = [
      { x: 0, z: -depth * .28, w: width, d: depth * .44, finish: height - floorHeight },
      { x: .26, z: depth * .29, w: width - .52, d: depth * .42, finish: height },
    ];
    for (const wing of wings) {
      const face = wing.x - wing.w / 2;
      box(wall, wing.x, (podiumY + wing.finish) / 2, wing.z, wing.w, wing.finish - podiumY, wing.d);
      box(cream, wing.x, wing.finish + .09, wing.z, wing.w + .17, .18, wing.d + .18);
      for (let y = podiumY + .88, floor = 2; y < wing.finish; y += floorHeight, floor++) {
        streetWindow(face, y, wing.z - wing.d * .24, 1.02, 1.05, floor % 6 === 2);
        streetWindow(face, y, wing.z + wing.d * .24, 1.02, 1.05, floor % 8 === 4);
        if (floor % 3 === 1) {
          box(cream, face - .24, y - .56, wing.z, .48, .12, wing.d - .15);
          box(metal, face - .46, y - .29, wing.z, .044, .42, wing.d - .2);
        }
      }
      planter(face + .42, wing.finish + .19, wing.z - wing.d * .22, 1.16);
      rooftopRoom(wing.x + .6, wing.finish + .18, wing.z + .42, 1.18, 1.29);
    }
    entrance(front, .8);
    for (const z of [-2.15, -.75, 2.4]) {
      box(glass, front - .036, 1.58, z, .058, 2.36, 1.12);
      box(cream, front - .11, 1.58, z - .61, .17, 2.44, .09);
      box(cream, front - .11, 1.58, z + .61, .17, 2.44, .09);
    }
    b.cylinder(metal, .31, height + .53, .05, .4, .77);
    b.cylinder(cream, .31, height + .94, .05, .44, .08);
  } else if (index === 4) {
    // Wider chamfers read at distance, and the crown repeats their contour.
    const podiumY = baseY + floorHeight;
    b.beveled(secondary, 0, (baseY + podiumY) / 2, 0, width, floorHeight, depth);
    b.beveled(wall, 0, (podiumY + height) / 2, 0, width, height - podiumY, depth);
    for (let floor = 1; floor < floors; floor++) {
      const y = baseY + floor * floorHeight;
      b.beveled(floor % 4 === 0 ? metal : accent, 0, y + .1, 0, width + .11, .21, depth + .11);
      b.beveled(floor % 3 === 0 ? darkGlass : glass, 0, y + .93, 0, width + .04, 1.43, depth + .04);
      for (const z of [-.29, -.15, 0, .15, .29]) {
        box(cream, front - .063, y + .95, z * depth, .11, 1.45, .068);
      }
      for (const x of [-.30, -.1, .1, .30]) {
        box(cream, x * width, y + .95, end + .065, .068, 1.45, .11);
      }
      const warmSide = [1, 5, 9, 12].includes(floor);
      if (warmSide) box(lit, front - .031, y + .91, depth * .073, .022, 1.29, depth * .11);
    }
    entrance(front);
    b.beveled(metal, 0, height + .11, 0, width + .18, .22, depth + .18);
    b.beveled(secondary, .08, height + .42, -.27, width - .49, .46, depth - .63);
    b.beveled(glass, .22, height + .91, -.46, width - 1.05, .66, depth - 1.63);
    b.beveled(cream, .22, height + 1.32, -.46, width - .84, .16, depth - 1.45);
    b.cylinder(metal, .5, height + 1.76, -.46, .08, .77);
    b.cylinder(lit, .5, height + 2.16, -.46, .11, .1);
  } else if (index === 5) {
    // A planted transfer deck divides the lower slab and upper cantilever.
    const deckY = baseY + 6 * floorHeight;
    const upperBase = deckY + 1.18;
    const upperFloorHeight = (height - upperBase) / (floors - 6);
    const upperX = .18;
    const upperZ = .48;
    const upperW = width - .46;
    const upperD = depth - 1.42;
    const upperFace = upperX - upperW / 2;
    const lowerEnd = end - .16;
    box(secondary, 0, (baseY + deckY) / 2, -.16, width, deckY - baseY, depth - .32);
    box(cream, 0, deckY + .10, 0, width + .23, .2, depth + .11);
    box(accent, .47, deckY + .64, -.11, width * .57, 1.18, depth * .7);
    box(wall, upperX, (upperBase + height) / 2, upperZ, upperW, height - upperBase, upperD);
    for (const z of [-2.16, -.71, .71, 2.16]) {
      box(metal, front + .17, deckY + .64, z, .13, 1.21, .13, .24);
      planter(front + .29, deckY + .2, z, .79);
    }
    for (let floor = 0; floor < floors; floor++) {
      const raised = floor >= 6;
      const y = raised ? upperBase + (floor - 5.5) * upperFloorHeight : baseY + floor * floorHeight + .88;
      const face = raised ? upperFace : front;
      const center = raised ? upperZ : -.16;
      const size = raised ? upperD : depth - .32;
      for (const z of [-.34, -.114, .114, .34]) {
        if (!raised && floor === 0 && z === .114) continue;
        streetWindow(face, y, center + z * size, .95, raised ? .84 : 1.05, (floor + Math.round(z * 10)) % 8 === 0);
      }
      box(accent, face - .028, y - .64, center, .062, .11, size);
      if (floor % 2 === 0) endWindow(raised ? upperZ + upperD / 2 : lowerEnd, .57, y, 1.19);
    }
    entrance(front, .71);
    box(cream, upperX, height + .07, upperZ, upperW + .19, .16, upperD + .21);
    rooftopRoom(.79, height + .16, -.94, 1.1, 1.38);
    for (const x of [-.96, 1.03]) {
      for (const z of [1.24, 2.46]) box(metal, x, height + .56, z, .083, .87, .083);
    }
    box(metal, .035, height + 1.09, 1.85, 2.49, .17, 1.67, .11);
    planter(-.95, height + .15, -.78, 1.71);
  } else if (variant === 0) {
    // Three stepped volumes share wall material; upper floors retreat inward.
    const lowerFloors = 8;
    const middleFloors = 3;
    const topFloors = floors - lowerFloors - middleFloors;
    const tiers = [
      { start: 0, count: lowerFloors, x: 0, z: 0, w: width, d: depth },
      { start: 8, count: middleFloors, x: .16, z: -.08, w: width - .65, d: depth - .72 },
      { start: 11, count: topFloors, x: .24, z: -.1, w: width - 1.25, d: depth - 1.2 },
    ];
    for (const tier of tiers) {
      const bottom = baseY + tier.start * floorHeight;
      const roofY = bottom + tier.count * floorHeight;
      const face = tier.x - tier.w / 2;
      const faceZ = tier.z + tier.d / 2;
      box(wall, tier.x, (bottom + roofY) / 2, tier.z, tier.w, roofY - bottom, tier.d);
      box(cream, tier.x, roofY + .025, tier.z, tier.w + .16, .14, tier.d + .16);
      for (let floor = 0; floor < tier.count; floor++) {
        const y = bottom + floor * floorHeight + .88;
        const columns = tier.start === 0 ? [-2.55, -.9, .9, 2.55] : [-1.75, 0, 1.75];
        for (let col = 0; col < columns.length; col++) {
          if (tier.start === 0 && floor === 0 && (col === 1 || col === 2)) continue;
          streetWindow(face, y, columns[col] + tier.z, .91, 1.02, (floor + col + index) % 9 === 0);
        }
        for (const sign of [-1, 1]) endWindow(faceZ, tier.x + sign * tier.w * .25, y, .84);
        if (floor > 0) {
          box(cream, face - .025, bottom + floor * floorHeight, tier.z, .055, .075, tier.d);
          box(cream, tier.x, bottom + floor * floorHeight, faceZ + .025, tier.w, .075, .055);
        }
      }
      // Low parapets on the exposed terraces preserve the stepped silhouette.
      if (tier.start < 11) {
        box(accent, face - .015, roofY + .23, tier.z, .075, .35, tier.d - .1);
        box(accent, tier.x, roofY + .23, faceZ, tier.w - .1, .35, .075);
        for (const z of [-tier.d * .31, tier.d * .31]) planter(face + .28, roofY + .11, tier.z + z, 1.18);
      }
    }
    for (const floor of [2, 5]) {
      for (const z of [-2.55, 2.55]) {
        const y = baseY + floor * floorHeight + .31;
        box(cream, front - .32, y, z, .72, .12, 1.25);
        box(metal, front - .63, y + .5, z, .045, .045, 1.18);
        for (let bar = 0; bar < 5; bar++) {
          box(metal, front - .63, y + .27, z - .53 + bar * .265, .033, .45, .033);
        }
        for (const sign of [-1, 1]) box(metal, front - .32, y + .5, z + sign * .56, .64, .045, .04);
      }
    }
    entrance(front);
    rooftopRoom(.18, height + .1, -.8, 1.0, 1.4);
    b.cylinder(metal, .3, height + .67, 1.2, .29, .92);
    b.cylinder(cream, .3, height + 1.15, 1.2, .32, .055);
  } else if (variant === 1) {
    // An opaque blue curtain wall keeps a bright game look without another
    // transparency pass, with slightly offset top and side service strips.
    box(wall, 0, (baseY + height) / 2, 0, width, height - baseY, depth);
    box(glass, front - .018, (baseY + height) / 2, 0, .04, height - baseY - .12, depth - .18);
    box(glass, 0, (baseY + height) / 2, end + .018, width - .18, height - baseY - .12, .04);
    const streetBays = 6;
    const streetSpacing = (depth - .2) / streetBays;
    for (let bay = 0; bay <= streetBays; bay++) {
      const z = -end + .1 + streetSpacing * bay;
      box(cream, front - .055, height / 2, z, .075, height - .16, .065);
    }
    for (let bay = 0; bay <= 4; bay++) {
      const x = -width / 2 + .1 + (width - .2) * bay / 4;
      box(cream, x, height / 2, end + .055, .065, height - .16, .075);
    }
    for (let floor = 0; floor <= floors; floor++) {
      const y = baseY + floor * floorHeight;
      box(cream, front - .053, y, 0, .075, floor % 4 === 0 ? .13 : .055, depth - .11);
      box(cream, 0, y, end + .053, width - .11, floor % 4 === 0 ? .13 : .055, .075);
      if (floor < floors) {
        for (let bay = 0; bay < streetBays; bay++) {
          if ((floor * 3 + bay + index) % 11 !== 0) continue;
          const z = -end + .1 + streetSpacing * (bay + .5);
          box(lit, front - .043, y + .85, z, .012, 1.54, streetSpacing - .1);
        }
      }
    }
    box(secondary, width * .32, height / 2, end + .025, .23, height - .25, .085);
    entrance(front);
    box(metal, 0, height + .11, 0, width + .18, .18, depth + .18);
    // A shallow raised crown and compact cooling housings distinguish the top.
    box(cream, 0, height + .32, -.25, width - .5, .35, depth - .65);
    for (const z of [-1.8, 1.4]) {
      box(metal, .14, height + .69, z, 1.3, .4, 1.04);
      for (let slat = 0; slat < 4; slat++) box(cream, .14, height + .56 + slat * .075, z + .53, 1.08, .026, .03);
    }
  } else {
    // Wide low podium, a slimmer shaft, and a tall rooftop service core/mast.
    const podiumHeight = baseY + floorHeight * 2;
    const towerW = width - 1.05;
    const towerD = depth - .55;
    const towerX = .2;
    const towerZ = -.1;
    const shaftFace = towerX - towerW / 2;
    const shaftEnd = towerZ + towerD / 2;
    box(secondary, 0, (baseY + podiumHeight) / 2, 0, width, podiumHeight - baseY, depth);
    box(cream, 0, podiumHeight + .04, 0, width + .18, .14, depth + .18);
    box(wall, towerX, (podiumHeight + height) / 2, towerZ, towerW, height - podiumHeight, towerD);
    box(accent, shaftFace - .02, (podiumHeight + height) / 2, -2.15, .07, height - podiumHeight, .4);
    for (let floor = 0; floor < floors; floor++) {
      const shaft = floor >= 2;
      const face = shaft ? shaftFace : front;
      const faceZ = shaft ? shaftEnd : end;
      const y = baseY + floor * floorHeight + .86;
      for (const z of [-.75, .78, 2.28]) {
        if (!shaft && floor === 0 && z === .78) continue;
        streetWindow(face, y, z, .79, 1.0, (floor + Math.round(z * 3) + index) % 10 === 0);
      }
      for (const x of [towerX - .94, towerX + .94]) endWindow(faceZ, x, y, .78);
      if (floor > 0) {
        box(cream, face - .02, baseY + floor * floorHeight, shaft ? towerZ : 0, .055, .065, shaft ? towerD : depth);
        box(cream, shaft ? towerX : 0, baseY + floor * floorHeight, faceZ + .02, shaft ? towerW : width, .065, .055);
      }
    }
    entrance(front, .78);
    box(metal, towerX, height + .09, towerZ, towerW + .18, .16, towerD + .18);
    rooftopRoom(towerX + .3, height + .16, -.6, 1.18, 2.0);
    box(accent, towerX + .3, height + 1.47, -.6, .88, .42, 1.52);
    box(metal, towerX + .3, height + 2.16, -.6, .08, 1.08, .08);
    box(cream, towerX + .3, height + 2.53, -.6, .38, .085, .14);
    box(metal, towerX - .93, height + .43, 1.65, .65, .56, .9);
    for (let slat = 0; slat < 3; slat++) box(cream, towerX - .93, height + .28 + slat * .12, 2.12, .5, .025, .04);
  }

  const result = b.finish(names[index]);
  result.userData = { decorative: true, highRise: true, variant, width, depth, floors, facadeX: 8.2 };
  return result;
}

/**
 * Six shared tower templates. Canonical lower facade is x=8.2;
 * side=-1 mirrors the entire tower to x=-8.2. Sidewalk details stay |x|>7.3.
 */
export function makeHighRise(index, side) {
  const key = normalizedIndex(index);
  if (!templates.has(key)) templates.set(key, makeTemplate(key));
  const result = templates.get(key).clone();
  const direction = side < 0 ? -1 : 1;
  result.position.set(direction * (8.2 + result.userData.width / 2), 0, -3);
  result.scale.x = direction;
  return result;
}
