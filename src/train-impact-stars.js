import * as THREE from 'three';

const DURATION = 1;
const FADE_TIME = .28;
const TURN = Math.PI * 2;

function starGeometry() {
  const shape = new THREE.Shape();
  for (let point = 0; point < 10; point++) {
    const angle = Math.PI / 2 + point * Math.PI / 5;
    const radius = point % 2 === 0 ? .12 : .052;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const depth = .032;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: .009, bevelSize: .009, bevelSegments: 1
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

export function createTrainImpactStars({reducedMotion = false} = {}) {
  const root = new THREE.Group();
  root.name = 'train-impact-stars';
  root.visible = false;
  const geometry = starGeometry();
  const materialOptions = {transparent: true, depthWrite: false, toneMapped: false};
  const face = new THREE.MeshBasicMaterial({...materialOptions, color: '#ffe27b'});
  const edge = new THREE.MeshBasicMaterial({...materialOptions, color: '#f3a634'});
  const stars = Array.from({length: 3}, () => {
    const star = new THREE.Mesh(geometry, [face, edge]);
    root.add(star);
    return star;
  });
  let remaining = 0;

  function pose(elapsed) {
    for (let index = 0; index < stars.length; index++) {
      const angle = .29 + TURN * (index / stars.length + 1.25 * elapsed);
      const star = stars[index];
      star.position.set(.39 * Math.cos(angle), .085 * Math.sin(angle), .3 * Math.sin(angle));
      star.rotation.set(0, .35 * Math.sin(angle), -.19 + index * .2 + elapsed * TURN * .65);
    }
  }

  function trigger() {
    remaining = DURATION;
    root.visible = true;
    face.opacity = edge.opacity = 1;
    pose(0);
  }

  function reset() {
    remaining = 0;
    root.visible = false;
  }

  function update(dt, x, y, z) {
    root.position.set(x, y, z);
    if (!root.visible) return;
    remaining -= Math.max(0, dt);
    if (remaining <= 1e-8) {
      reset();
      return;
    }
    if (!reducedMotion) pose(DURATION - remaining);
    face.opacity = edge.opacity = Math.min(1, remaining / FADE_TIME);
  }

  return {root, trigger, update, reset};
}
