import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const outerRadius = .41;
const innerRadius = .20;
const shoulder = .275;
let template;

function extrude(shape, depth, bevel, curveSegments = 8) {
  return new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 1, curveSegments,
  }).translate(0, 0, -depth / 2);
}

function enamelPole(side, color) {
  const pole = new THREE.Shape();
  const sideAngle = side > 0 ? 0 : -Math.PI;
  pole.moveTo(0, -outerRadius);
  pole.absarc(0, 0, outerRadius, -Math.PI / 2, sideAngle, side < 0);
  pole.lineTo(side * outerRadius, shoulder);
  pole.lineTo(side * innerRadius, shoulder);
  pole.lineTo(side * innerRadius, 0);
  pole.absarc(0, 0, innerRadius, sideAngle, -Math.PI / 2, side > 0);
  pole.closePath();

  const geometry = extrude(pole, .168, .014);
  const colors = new Float32Array(geometry.attributes.position.count * 3);
  const paint = new THREE.Color(color);
  for (let i = 0; i < colors.length; i += 3) paint.toArray(colors, i);
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function silverTip(side) {
  const width = outerRadius - innerRadius;
  const cap = new THREE.Shape();
  cap.moveTo(-width / 2, .258);
  cap.lineTo(width / 2, .258);
  cap.lineTo(width / 2, .39);
  cap.lineTo(-width / 2, .39);
  cap.closePath();
  return extrude(cap, .19, .013).translate(side * (outerRadius + innerRadius) / 2, 0, 0);
}

function batch(parts, name, material) {
  const geometry = mergeGeometries(parts, false);
  for (const part of parts) part.dispose();
  if (!geometry) throw new Error('Could not merge magnet ' + name);
  geometry.clearGroups();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  return mesh;
}

function createTemplate() {
  const magnet = new THREE.Group();
  magnet.name = 'magnet-pickup';
  magnet.userData = { collectible: 'magnet' };

  const enamel = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .22 });
  const body = batch([enamelPole(-1, '#f04743'), enamelPole(1, '#266bea')], 'enamel-horseshoe', enamel);
  body.castShadow = true;
  body.receiveShadow = true;

  const silver = new THREE.MeshStandardMaterial({ color: '#edf4fa', roughness: .24, metalness: .77 });
  const tips = batch([silverTip(-1), silverTip(1)], 'silver-pole-tips', silver);
  tips.receiveShadow = true;

  const haloGeometry = new THREE.TorusGeometry(.47, .011, 5, 28).rotateX(Math.PI / 2);
  const halo = new THREE.Mesh(haloGeometry, new THREE.MeshBasicMaterial({
    color: '#76e6ff', transparent: true, opacity: .7, depthWrite: false, toneMapped: false,
  }));
  halo.name = 'cyan-magnet-halo';
  halo.position.y = -.435;
  magnet.add(body, tips, halo);
  return magnet;
}

/** Centered in local space, with the U face toward ±Z for the pickup's Y spin. */
export function makeMagnetPickup() {
  if (!template) template = createTemplate();
  return template.clone();
}
