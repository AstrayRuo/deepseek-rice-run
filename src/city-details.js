import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Each template batches its decorations by material. Street paint lives in
// vertex colors, so the merged walls and opaque glazing share two draw groups.
const materialCache = new Map();
const buildingCache = new Map();
const treeCache = new Map();
const axisY = new THREE.Vector3(0, 1, 0);

function material(color, roughness = .82, metalness = 0, flatShading = false) {
  const key = `${color}/${roughness}/${metalness}/${flatShading}`;
  if (!materialCache.has(key)) {
    materialCache.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading }));
  }
  return materialCache.get(key);
}

function unindexed(geometry) {
  if (!geometry.index) return geometry;
  const result = geometry.toNonIndexed();
  geometry.dispose();
  return result;
}

function gableGeometry() {
  const a = [-1, 0, -1], b = [1, 0, -1], c = [0, 1, -1];
  const d = [-1, 0, 1], e = [1, 0, 1], f = [0, 1, 1];
  const triangles = [a,c,b,d,e,f,a,b,e,a,e,d,a,d,f,a,f,c,b,c,f,b,f,e];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(triangles.flat(), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(triangles.length * 2).fill(0), 2));
  geometry.computeVertexNormals();
  return geometry;
}

function archGeometry() {
  const arch = new THREE.Shape();
  arch.moveTo(-.5, -.5);
  arch.lineTo(.5, -.5);
  arch.lineTo(.5, .03);
  arch.absellipse(0, .03, .5, .47, 0, Math.PI, false, 0);
  arch.closePath();
  return new THREE.ExtrudeGeometry(arch, { depth: 1, bevelEnabled: false, curveSegments: 6 })
    .translate(0, 0, -.5).rotateY(-Math.PI / 2);
}

const primitives = {
  box: unindexed(new THREE.BoxGeometry(1, 1, 1)),
  tube: unindexed(new THREE.CylinderGeometry(1, 1, 1, 8)),
  tapered: unindexed(new THREE.CylinderGeometry(.64, 1, 1, 8)),
  cone: unindexed(new THREE.ConeGeometry(1, 1, 10)),
  leaf: unindexed(new THREE.IcosahedronGeometry(1, 1)),
  gable: gableGeometry(),
  arch: archGeometry(),
};

const masonry = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .84 });
// Warm apartment windows light up with the changing sky.
const litWindows=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.29,metalness:.12,
  emissive:'#ffae5c',emissiveIntensity:0});
export function residentialLights(dusk){litWindows.emissiveIntensity=dusk*1.24;}
const glazing = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .31, metalness: .09 });

function paint(color, surface = masonry) {
  return { surface, color: new THREE.Color(color) };
}

function batchBuilder() {
  const batches = new Map();
  const transform = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();

  function queueGeometry(style, geometry) {
    const mat = style.isMaterial ? style : style.surface;
    if (!style.isMaterial) {
      const count = geometry.attributes.position.count;
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < colors.length; i += 3) style.color.toArray(colors, i);
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    if (!batches.has(mat)) batches.set(mat, []);
    batches.get(mat).push(geometry);
  }

  function shape(kind, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    position.set(x, y, z);
    scale.set(sx, sy, sz);
    quaternion.setFromEuler(euler.set(rx, ry, rz));
    transform.compose(position, quaternion, scale);
    const geometry = primitives[kind].clone().applyMatrix4(transform);
    queueGeometry(mat, geometry);
  }

  function box(mat, x, y, z, sx, sy, sz, rz = 0, ry = 0) {
    shape('box', mat, x, y, z, sx, sy, sz, 0, ry, rz);
  }

  function branch(mat, from, to, radius, tapered = true) {
    const start = new THREE.Vector3(...from), end = new THREE.Vector3(...to);
    const delta = end.clone().sub(start), length = delta.length();
    position.copy(start).add(end).multiplyScalar(.5);
    scale.set(radius, length, radius);
    quaternion.setFromUnitVectors(axisY, delta.normalize());
    transform.compose(position, quaternion, scale);
    const geometry = primitives[tapered ? 'tapered' : 'tube'].clone().applyMatrix4(transform);
    queueGeometry(mat, geometry);
  }

  function finish(name) {
    const group = new THREE.Group();
    group.name = name;
    let part = 0;
    for (const [mat, geometries] of batches) {
      const geometry = mergeGeometries(geometries, false);
      for (const piece of geometries) piece.dispose();
      if (!geometry) throw new Error(`Could not merge ${name} material batch ${part}`);
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.name = `${name}-batch-${part++}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
  return { shape, box, branch, finish };
}

function normalizedIndex(value, count) {
  const n = Number.isFinite(Number(value)) ? Math.trunc(Number(value)) : 0;
  return ((n % count) + count) % count;
}

function seeded(seed) {
  let state = (seed + 1) * 747796405 >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const streetStyles = [
  { name: 'turquoise-terraces', wall: '#8dc7bb', accent: '#258479', roof: '#65958d', width: 4.15, depth: 7.9, floors: [4, 3, 5] },
  { name: 'terracotta-workshop', wall: '#d38868', accent: '#9a503d', roof: '#775959', width: 4.4, depth: 9, floors: [3, 4, 3] },
  { name: 'saffron-corner-shops', wall: '#efc183', accent: '#b66449', roof: '#a58865', width: 4.2, depth: 8.7, floors: [3, 4, 3] },
  { name: 'lilac-gabled-houses', wall: '#c7aaac', accent: '#53758b', roof: '#3d506a', width: 3.8, depth: 7.25, floors: [3, 3, 4] },
  { name: 'leaf-market-arcade', wall: '#a4bda0', accent: '#567544', roof: '#829465', width: 4.6, depth: 9.5, floors: [3, 3, 4] },
  { name: 'blue-stepped-hotel', wall: '#7196ab', accent: '#35577e', roof: '#536d8e', width: 4.35, depth: 8.35, floors: [4, 5, 4] },
];

function buildingTemplate(index) {
  const variant = index % streetStyles.length;
  const edition = Math.floor(index / streetStyles.length);
  const style = streetStyles[variant];
  const floors = style.floors[edition];
  const width = style.width + edition * .22;
  const depth = style.depth + edition * .25;
  const floorHeight = 1.9;
  const height = floors * floorHeight + .45;
  const front = -width / 2;
  const end = depth / 2;
  const wall = paint(style.wall);
  const cream = paint('#f5e7cf');
  const trim = paint('#414e55');
  const glass = paint('#254058', glazing);
  const coolGlass = paint('#7095ac', glazing);
  const warmGlass = paint('#f6cd91', litWindows);
  const roof = paint(style.roof);
  const accent = paint(style.accent);
  const brick = paint('#d49e82');
  const b = batchBuilder();
  const box = b.box;

  box(wall, 0, height / 2, 0, width, height, depth);
  box(cream, 0, .15, 0, width + .12, .3, depth + .12);
  // The visible street face and near end receive a consistent plinth/cornice.
  box(cream, front - .035, .6, 0, .09, .14, depth + .05);
  box(cream, 0, height - .1, 0, width + .2, .2, depth + .2);
  for (let floor = 1; floor < floors; floor++) {
    box(cream, front - .025, floor * floorHeight + .34, 0, .075, .07, depth + .06);
    box(cream, 0, floor * floorHeight + .34, end + .025, width + .06, .07, .075);
  }
  for (const z of [-end + .06, end - .06]) {
    box(cream, front - .03, height / 2, z, .1, height - .4, .15);
  }

  // Opaque colored panes avoid another transparency draw pass. Frames/mullions
  // across every window are merged into the same trim batches.
  function windowOnStreet(y, z, w = .92, h = .95, lit = false, shutters = false) {
    box(lit ? warmGlass : glass, front - .035, y, z, .055, h, w);
    if (!lit) box(coolGlass, front - .066, y + h * .22, z, .025, h * .4, w * .92);
    for (const sign of [-1, 1]) {
      box(cream, front - .075, y, z + sign * (w / 2 + .035), .1, h + .14, .075);
      box(cream, front - .075, y + sign * (h / 2 + .035), z, .1, .075, w + .14);
    }
    box(cream, front - .085, y, z, .1, h, .038);
    box(cream, front - .087, y - .03, z, .1, .038, w);
    box(cream, front - .13, y - h / 2 - .09, z, .2, .09, w + .25);
    if (shutters) {
      for (const sign of [-1, 1]) {
        const sz = z + sign * (w / 2 + .22);
        box(accent, front - .065, y, sz, .065, h + .06, .28);
        for (let slat = 0; slat < 5; slat++) {
          box(cream, front - .105, y - h * .34 + slat * h * .17, sz, .022, .025, .24);
        }
      }
    }
  }

  function windowOnEnd(x, y, w = .76, h = .9, lit = false) {
    box(lit ? warmGlass : glass, x, y, end + .035, w, h, .055);
    for (const sign of [-1, 1]) {
      box(cream, x + sign * (w / 2 + .035), y, end + .075, .075, h + .14, .1);
      box(cream, x, y + sign * (h / 2 + .035), end + .075, w + .14, .075, .1);
    }
    box(cream, x, y, end + .08, .038, h, .1);
  }

  function wallSign(y, z, span, mark) {
    box(trim, front - .13, y, z, .16, .35, span);
    box(accent, front - .218, y, z, .025, .25, span - .14);
    if (mark === 'round') {
      b.shape('tube', cream, front - .241, y, z - span * .24, .075, .03, .075, 0, 0, Math.PI / 2);
    } else {
      box(cream, front - .24, y, z - span * .23, .03, .125, .14, Math.PI / 6);
    }
    box(cream, front - .244, y + .034, z + span * .08, .03, .035, span * .37);
    box(cream, front - .244, y - .037, z + span * .035, .03, .027, span * .24);
  }

  // Articulated ends face the approaching camera. Keep them distinct
  // from the longer track-facing balconies and the ground-floor arcades.
  const fern=paint('#497d62'),leaves=paint('#79a765'),clay=paint('#b56448');
  const brass=paint('#b78a54');
  for(let floor=1;floor<floors;floor++){
    const y=.44+floor*floorHeight;
    if((index+floor)%3!==1){
      const x=(floor%2?1:-1)*width*.245;
      box(cream,x,y,end+.29,1.8,.135,.65);
      box(trim,x,y+.6,end+.56,1.71,.052,.05);
      box(accent,x,y+.14,end+.56,1.71,.1,.05);
      for(let n=-3;n<=3;n++)box(trim,x+n*.27,y+.36,end+.56,.033,.48,.033);
      for(const side of [-1,1])box(trim,x+.84*side,y+.6,end+.29,.044,.05,.55);
      box(clay,x+.31,y+.18,end+.34,.78,.24,.26);
      for(const k of [-1,0,1])box(k===0?leaves:fern,x+.3+k*.24,y+.38,end+.35,.205,k===0?.41:.26,.21);
    }
    if(variant%2===0){
      box(accent,0,y+1.13,end+.21,width-.27,.09,.49);
      box(cream,0,y+1.08,end+.47,width-.3,.07,.04);
    }
  }
  for(const side of [-1,1]){
    box(accent,side*(width/2-.13),height*.5,end+.053,.19,height-.24,.12);
    box(cream,side*(width/2-.28),height*.5,end+.064,.064,height-.31,.14);
  }
  if(variant===0||variant===2||variant===4){
    for(const x of [-1.25,1.25])for(const z of [end-.56,end-2.29])
      box(brass,x,height+.87,z,.08,1.52,.08);
    for(let slat=0;slat<7;slat++)
      box(accent,0,height+1.65,end-.39-.34*slat,2.86,.09,.19);
    box(fern,0,height+.41,end-.64,2.25,.39,.46);
  }
  const windowZ = [-depth * .28, 0, depth * .28];
  const shopBase = variant === 2 || variant === 4 || variant === 5;
  for (let floor = shopBase ? 1 : 0; floor < floors; floor++) {
    const y = .98 + floor * floorHeight;
    if (variant === 5) box(accent, front - .025, y, 0, .08, 1.19, depth - .65);
    for (let col = 0; col < 3; col++) {
      if (floor === 0 && col === 1) continue;
      windowOnStreet(y, windowZ[col], variant === 1 ? .83 : variant === 5 ? 1.58 : .94, .93,
        (floor + col + index) % 4 === 0, variant === 1);
    }
    for (const x of [-width * .25, width * .25]) {
      windowOnEnd(x, y, .94, 1.02, (floor+index+(x>0?1:0))%3===0);
    }
  }

  // Recessed entrance, lintel, a glazed panel and a small doorstep.
  if (variant !== 4 && variant !== 5) {
    box(trim, front - .04, .86, 0, .06, 1.62, .93);
    box(accent, front - .081, .8, 0, .04, 1.42, .76);
    box(glass, front - .11, 1.08, 0, .025, .7, .53);
    for (const z of [-.48, .48]) box(cream, front - .12, .87, z, .13, 1.68, .1);
    box(cream, front - .12, 1.74, 0, .15, .11, 1.06);
    box(cream, front - .2, .08, 0, .43, .16, 1.15);
    box(warmGlass, front - .14, .74, .26, .03, .11, .032);
  }

  if (variant === 0) {
    // Shallow paired balconies, with rail bars, brackets and window awnings.
    for (let floor = 1; floor < floors; floor++) {
      for (const z of [windowZ[0], windowZ[2]]) {
        const y = .45 + floor * floorHeight;
        const railX = front - .68;
        box(cream, front - .35, y, z, .79, .13, 1.4);
        box(trim, railX, y + .58, z, .06, .065, 1.34);
        box(trim, railX, y + .15, z, .05, .045, 1.34);
        for (let bar = 0; bar < 6; bar++) {
          box(trim, railX, y + .36, z - .6 + bar * .24, .04, .43, .035);
        }
        for (const sign of [-1, 1]) {
          box(trim, front - .36, y + .58, z + sign * .65, .64, .055, .045);
          box(trim, front - .36, y + .34, z + sign * .65, .63, .045, .04);
          box(accent, front - .31, y - .16, z + sign * .48, .36, .055, .055, -.3);
        }
        if ((floor + index) % 2 === 0) {
          box(accent, front - .28, y + 1.17, z, .6, .1, 1.26, -.08);
        }
      }
    }
    box(roof, 0, height + .055, 0, width + .22, .14, depth + .22);
    // Thin parapet and a roof tank with two supports.
    for (const x of [-width / 2, width / 2]) box(cream, x, height + .31, 0, .11, .5, depth);
    for (const z of [-end, end]) box(cream, 0, height + .31, z, width, .5, .11);
    b.shape('tube', accent, width * .14, height + .97, -.9, .43, .88, .43);
    b.shape('cone', roof, width * .14, height + 1.5, -.9, .48, .28, .48);
    for (const x of [-.23, .23]) box(trim, width * .14 + x, height + .34, -.9, .07, .47, .07);
  } else if (variant === 1) {
    // Staggered long bricks on the street corners, plus broad striped bands.
    for (let row = 0; row < Math.floor(height / .32); row++) {
      const y = .27 + row * .32;
      for (const z of [-end + .35, end - .35]) {
        box(brick, front - .075, y, z + (row % 2 ? .055 : -.045), .12, .16, row % 2 ? .6 : .42);
      }
    }
    for (let floor = 0; floor < floors; floor++) {
      box(accent, front - .035, 1.54 + floor * floorHeight, 0, .09, .12, depth - .5);
    }
    box(roof, 0, height + .1, 0, width + .33, .2, depth + .33);
    box(cream, 0, height + .23, 0, width + .2, .06, depth + .2);
    // Roof utility room and louvered HVAC housings.
    box(wall, width * .12, height + .54, -.95, 1.28, .92, 1.5);
    box(roof, width * .12, height + 1.03, -.95, 1.4, .12, 1.65);
    box(cream, -.72, height + .38, 1.7, .68, .48, .86);
    for (let i = 0; i < 4; i++) box(trim, -.72, height + .27 + i * .075, 2.14, .51, .03, .035);
    for (const [z, rise] of [[-end + .7, .3], [0, .68], [end - .7, .46]]) {
      box(brick, front + .08, height + .17 + rise / 2, z, .3, rise, 1.5);
      box(cream, front + .08, height + .18 + rise, z, .37, .075, 1.59);
    }
    wallSign(1.98, windowZ[0], 1.15, 'round');
  } else if (variant === 2) {
    // A continuous shop base with separate entrance/display bays.
    box(accent, front - .045, .93, 0, .09, 1.62, depth - .42);
    for (const z of [windowZ[0], windowZ[2]]) {
      box(glass, front - .105, .94, z, .06, 1.31, 1.76);
      for (const sign of [-1, 1]) {
        box(cream, front - .14, .94, z + sign * .88, .09, 1.45, .075);
      }
      box(cream, front - .15, .32, z, .11, .1, 1.82);
      box(cream, front - .15, .92, z, .09, .038, 1.76);
      box(cream, front - .15, .94, z, .1, 1.32, .048);
      // Striped projecting canopies are solid pieces and share two materials.
      for (let stripe = 0; stripe < 7; stripe++) {
        const stripeZ = z - .84 + stripe * .28;
        box(stripe % 2 ? cream : accent, front - .42, 1.88, stripeZ, .8, .1, .28, .12);
        box(stripe % 2 ? cream : accent, front - .81, 1.75, stripeZ, .055, .22, .28);
      }
      box(trim, front - .26, 1.68, z - .8, .38, .055, .04, .42);
      box(trim, front - .26, 1.68, z + .8, .38, .055, .04, .42);
    }
    box(cream, front - .05, 2.17, 0, .13, .27, depth - .25);
    wallSign(2.17, windowZ[0], 1.26, 'round');
    wallSign(2.17, windowZ[2], 1.26, 'angular');
    box(accent, 0, .99, end + .045, width - .42, 1.55, .09);
    box(glass, 0, 1.04, end + .108, width - .77, 1.18, .055);
    for (const x of [-width * .24, 0, width * .24]) box(cream, x, 1.04, end + .145, .075, 1.26, .08);
    box(accent, 0, 1.88, end + .37, width - .33, .11, .72, 0);
    box(cream, 0, 1.80, end + .71, width - .33, .23, .065);
    box(roof, 0, height + .08, 0, width + .24, .18, depth + .24);
    // Roof terrace railings and a low access block change the silhouette.
    for (const x of [-width / 2, width / 2]) {
      box(trim, x, height + .68, 0, .055, .055, depth - .08);
      for (let z = -end + .15; z <= end; z += .72) box(trim, x, height + .4, z, .04, .56, .04);
    }
    for (const z of [-end, end]) {
      box(trim, 0, height + .68, z, width, .055, .055);
      for (let x = -width / 2 + .15; x < width / 2; x += .7) box(trim, x, height + .4, z, .04, .56, .04);
    }
    box(wall, .2, height + .47, -1.9, 1.16, .83, 1.37);
    box(roof, .2, height + .94, -1.9, 1.28, .12, 1.49);
  } else if (variant === 3) {
    // Gable ridge runs along the block; dormers face the railway.
    const rise = 1.32;
    const half = (width + .42) / 2;
    const slope = Math.atan2(rise, half);
    b.shape('gable', wall, 0, height, 0, width / 2, rise, depth / 2);
    for (const sign of [-1, 1]) {
      box(roof, sign * half / 2, height + rise / 2 + .035, 0,
        Math.hypot(half, rise), .15, depth + .44, -sign * slope);
    }
    box(accent, 0, height + rise + .06, 0, .13, .14, depth + .52);
    for (const z of [-2.05, 2.05]) {
      const dormerX = front + .42;
      box(cream, dormerX, height + .56, z, .69, .79, 1.04);
      box(glass, dormerX - .36, height + .58, z, .05, .5, .74);
      box(cream, dormerX - .39, height + .58, z, .055, .5, .035);
      box(roof, dormerX - .02, height + 1.0, z, .86, .1, 1.18, .1);
    }
    // Attic window at the visible gable and a pale masonry chimney.
    windowOnEnd(0, height + .49, .53, .54, index % 2 === 0);
    box(brick, width * .2, height + 1.16, -1.18, .45, 1.2, .47);
    box(cream, width * .2, height + 1.82, -1.18, .59, .15, .61);
    box(trim, width * .2, height + 1.91, -1.18, .37, .05, .39);
    // Decorative rain gutter and a narrow downpipe at the side corner.
    box(trim, front - .18, height + .02, 0, .1, .1, depth + .34);
    box(trim, front - .09, height / 2, end - .29, .055, height - .05, .055);
    wallSign(1.97, 0, 1.02, 'angular');
  } else if (variant === 4) {
    // Three actual arched openings and a raised end pavilion define the arcade.
    box(accent, front - .035, 1.05, 0, .1, 2.1, depth - .32);
    for (const [bay, z] of windowZ.entries()) {
      b.shape('arch', cream, front - .085, 1.04, z, .15, 1.98, 1.82);
      b.shape('arch', bay === 1 ? glass : warmGlass, front - .175, 1.035, z, .08, 1.66, 1.51);
      box(trim, front - .222, 1.035, z, .055, 1.56, .074);
      box(cream, front - .23, .73, z, .08, .06, 1.48);
      if (bay !== 1) box(wall, front - .25, .48, z, .13, .24, 1.36);
    }
    wallSign(2.22, 0, 2.28, 'round');
    for (const z of [-end + .58, end - .58]) {
      box(trim, front - .35, 2.52, z, .56, .065, .06);
      b.shape('tube', accent, front - .58, 2.27, z, .225, .11, .225, Math.PI / 2);
      b.shape('tube', cream, front - .58, 2.27, z + .063, .153, .025, .153, Math.PI / 2);
    }
    box(roof, 0, height + .07, 0, width + .31, .15, depth + .26);
    box(wall, width * .06, height + .66, end - 1.1, width * .81, 1.32, 2.11);
    box(cream, width * .06, height + 1.34, end - 1.1, width * .87, .15, 2.3);
    box(roof, width * .06, height + 1.45, end - 1.1, width * .72, .09, 2.05);
    for (const x of [-width * .15, width * .27]) {
      box(accent, x, height + .28, -end + .99, .62, .42, 1.28);
      b.shape('leaf', wall, x, height + .56, -end + .99, .34, .35, .67);
    }
  } else {
    // The hotel has a glazed lobby and setbacks that step up to a roof service core.
    box(accent, front - .035, 1.06, 0, .1, 2.12, depth - .42);
    box(glass, front - .102, .97, 0, .076, 1.74, depth - .74);
    box(coolGlass, front - .145, 1.48, 0, .06, .58, depth - .89);
    for (const z of [-end + .39, -1.4, -.62, .62, 1.4, end - .39]) box(cream, front - .184, .96, z, .1, 1.87, .065);
    box(trim, front - .42, 1.84, 0, .78, .11, 3.33);
    box(cream, front - .81, 1.84, 0, .075, .19, 3.35);
    for (const z of [-1.46, 1.46]) box(cream, front - .765, .925, z, .08, 1.85, .08);
    wallSign(2.18, 0, 2.53, 'angular');
    box(roof, 0, height + .1, 0, width + .16, .21, depth + .2);
    box(wall, .1, height + .69, -.61, width - .78, 1.14, depth - 2);
    box(glass, front + .436, height + .69, -.61, .06, .71, depth - 2.39);
    for (const z of [-1.96, -.61, .74]) box(cream, front + .403, height + .69, z, .07, .75, .075);
    box(cream, .1, height + 1.28, -.61, width - .55, .12, depth - 1.81);
    box(roof, width * .23, height + 1.66, -1.3, width * .39, .76, 2);
    box(cream, width * .23, height + 2.07, -1.3, width * .43, .095, 2.14);
    b.branch(trim, [width * .23, height + 2.08, -1.3], [width * .23, height + 2.8, -1.3], .027, false);
    box(cream, width * .23, height + 2.56, -1.3, .065, .055, .49);
  }

  // Wall-mounted air conditioner with three merged vent slats; on a sparse bay.
  if (variant < 4 && variant !== 1) {
    const unitY = floors > 3 ? 3.73 : 2.08;
    box(cream, front - .18, unitY, -1.22, .32, .34, .58);
    for (let slat = 0; slat < 3; slat++) {
      box(trim, front - .355, unitY - .09 + slat * .09, -1.22, .03, .025, .46);
    }
    box(trim, front - .16, unitY - .28, -1.43, .25, .055, .04);
    box(trim, front - .16, unitY - .28, -1.01, .25, .055, .04);
  }

  const group = b.finish(style.name);
  group.userData = { decorative: true, variant, width, depth, facadeHeight: height };
  return group;
}

/**
 * Railway-facing facade lies at x = side * 8.2; roof/front details can project
 * 0.85 m onto the sidewalk. The group's center is x = side * (8.2 + width/2),
 * z = -3, and its lowest point is y = 0. Templates and materials are shared.
 */
export function makeStreetBuilding(index, side) {
  const key = normalizedIndex(index, 16);
  if (!buildingCache.has(key)) buildingCache.set(key, buildingTemplate(key));
  const group = buildingCache.get(key).clone();
  const direction = side < 0 ? -1 : 1;
  group.position.set(direction * (8.2 + group.userData.width / 2), 0, -3);
  group.scale.x = direction;
  return group;
}

function treeTemplate(seed) {
  const type = seed % 3;
  const rng = seeded(seed + 41);
  const b = batchBuilder();
  const wood = material('#947b63', .94);
  const leaves = [
    material('#628d70', .95, 0, true),
    material('#7aab81', .95, 0, true),
    material('#98bc8d', .95, 0, true),
  ];
  const leanX = (rng() - .5) * .13;
  const leanZ = (rng() - .5) * .12;
  const trunkTop = type === 1 ? 2.95 : type === 2 ? 3.48 : 2.48;
  b.branch(wood, [0, .015, 0], [leanX * .5, 1.25, leanZ * .5], .145);
  b.branch(wood, [leanX * .5, 1.25, leanZ * .5], [leanX, trunkTop, leanZ], .105);
  // Five exposed root flares reach the ground plane with a shallow angle.
  for (let root = 0; root < 5; root++) {
    const angle = root * Math.PI * 2 / 5 + rng() * .23;
    b.branch(wood, [0, .28, 0], [Math.cos(angle) * .38, .04, Math.sin(angle) * .38], .07);
  }

  if (type === 0) {
    // Wide layered broadleaf crown with asymmetric shoulders and visible limbs.
    const crownY = 2.78 + rng() * .16;
    b.shape('leaf', leaves[0], leanX, crownY - .15, leanZ, .82, .76, .83);
    for (let limb = 0; limb < 5; limb++) {
      const angle = limb * Math.PI * 2 / 5 + .24;
      const radius = .47 + rng() * .1;
      const x = leanX + Math.cos(angle) * radius;
      const z = leanZ + Math.sin(angle) * radius;
      const y = crownY - .14 + rng() * .38;
      b.branch(wood, [leanX * .6, 1.6 + limb * .11, leanZ * .6], [x, y - .16, z], .065);
      b.shape('leaf', leaves[limb % 2], x, y, z,
        .5 + rng() * .07, .52 + rng() * .1, .49 + rng() * .07, 0, angle, .1);
      b.shape('leaf', leaves[2], x * .73, y + .44, z * .73,
        .44, .49 + rng() * .1, .45, 0, angle + .1, -.1);
    }
    b.shape('leaf', leaves[1], leanX - .08, crownY + .67, leanZ + .06, .55, .56, .5);
  } else if (type === 1) {
    // Narrow upright tree: staggered leaves spiral upwards instead of stacking
    // two spheres, and branch tips remain visible between crown layers.
    for (let layer = 0; layer < 4; layer++) {
      const y = 1.86 + layer * .48;
      const radius = .3 - layer * .035;
      const angle = layer * 1.62 + .22;
      for (const sign of [-1, 1]) {
        const x = leanX + Math.cos(angle) * radius * sign;
        const z = leanZ + Math.sin(angle) * radius * sign;
        b.branch(wood, [leanX * .7, y - .42, leanZ * .7], [x, y, z], .052);
        b.shape('leaf', leaves[(layer + (sign > 0 ? 1 : 0)) % 3], x, y + .27, z,
          .47 - layer * .035, .7 - layer * .025, .49 - layer * .04, .08, angle, -.09);
      }
    }
    b.shape('leaf', leaves[2], leanX, 3.84, leanZ, .39, .54, .4);
  } else {
    // A conifer has five overlapping, offset tiers with separate green facets.
    for (let tier = 0; tier < 5; tier++) {
      const y = 1.83 + tier * .44;
      const radius = 1.02 - tier * .16;
      const x = leanX + Math.sin(tier * 1.7) * .06;
      const z = leanZ + Math.cos(tier * 1.9) * .045;
      b.shape('cone', leaves[tier % 3], x, y, z, radius, 1.3 - tier * .055, radius * .92,
        (rng() - .5) * .08, tier * .31, (rng() - .5) * .06);
      if (tier < 3) {
        const angle = tier * 2.1;
        b.branch(wood, [leanX, y - .47, leanZ],
          [x + Math.cos(angle) * radius * .75, y - .29, z + Math.sin(angle) * radius * .75], .057);
      }
    }
  }

  const names = ['layered-broadleaf', 'upright-leafy-tree', 'tiered-conifer'];
  const group = b.finish(names[type]);
  group.userData = { decorative: true, treeType: type, seed };
  return group;
}

/** Root is at local (0,0,0). Crown radius <= 1.15m, height ~3.8-4.4m. */
export function makeStreetTree(seed = 0) {
  const key = normalizedIndex(seed, 24);
  if (!treeCache.has(key)) treeCache.set(key, treeTemplate(key));
  return treeCache.get(key).clone();
}
