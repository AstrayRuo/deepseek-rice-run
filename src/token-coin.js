import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const templates=new Map();

function tokenTexture() {
  // A transparent placeholder keeps ordinary Node imports/geometry inspection
  // independent of DOM/canvas packages. Browsers use the actual word texture.
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    const texture = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1, THREE.RGBAFormat);
    texture.needsUpdate = true;
    return texture;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('tokenCoin requires a 2D canvas context in the browser');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 100px Arial, sans-serif';
  const fontSize = Math.min(canvas.height * .86, canvas.width * .92 / ctx.measureText('token').width * 100);
  ctx.font = `700 ${fontSize}px Arial, sans-serif`;
  const metrics = ctx.measureText('token');
  const baseline = canvas.height / 2 +
    ((metrics.actualBoundingBoxAscent ?? fontSize * .74) - (metrics.actualBoundingBoxDescent ?? fontSize * .1)) / 2;
  // Subtle bright lower edge and a dark face read as stamped lettering.
  ctx.fillStyle = 'rgba(245, 249, 251, .76)';
  ctx.fillText('token', canvas.width / 2 + 2, baseline + 3);
  ctx.fillStyle = '#354451';
  ctx.fillText('token', canvas.width / 2, baseline);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function merged(parts, name) {
  const geometry = mergeGeometries(parts, false);
  for (const part of parts) part.dispose();
  if (!geometry) throw new Error(`Could not merge token coin ${name}`);
  geometry.clearGroups();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

function createTemplate(neon) {
  const group = new THREE.Group();
  group.name = 'silver-token-coin';
  const silver = new THREE.MeshStandardMaterial({
    color: '#cbd3db', metalness: 1, roughness: .23, envMapIntensity: 1.05,
    emissive:'#789cbf',emissiveIntensity:neon?.73:0,
  });
  const polishedSilver = new THREE.MeshStandardMaterial({
    color: '#eff3f5', metalness: 1, roughness: .14, envMapIntensity: 1.1,
    emissive:'#d3f6ff',emissiveIntensity:neon?1.45:0,
  });

  // Cylinder's axis is rotated onto Z: both faces are in the XY plane.
  const discGeometry = new THREE.CylinderGeometry(.295, .295, .078, 40);
  discGeometry.rotateX(Math.PI / 2);
  discGeometry.clearGroups();
  discGeometry.computeBoundingBox();
  discGeometry.computeBoundingSphere();
  const disc = new THREE.Mesh(discGeometry, silver);
  disc.name = 'solid-silver-disc';
  disc.castShadow = true;
  disc.receiveShadow = true;
  group.add(disc);

  const rimParts = [];
  for (const sign of [-1, 1]) {
    // The rolled rim reaches +/- .044m: total thickness remains .088m.
    const outer = new THREE.TorusGeometry(.282, .011, 8, 40);
    outer.translate(0, 0, sign * .033);
    rimParts.push(outer);
    const inner = new THREE.TorusGeometry(.248, .0035, 4, 40);
    inner.translate(0, 0, sign * .0394);
    rimParts.push(inner);
  }
  // Restrained edge reeding gives the rotating silhouette a metallic glint.
  for (let reed = 0; reed < 32; reed++) {
    const angle = reed * Math.PI * 2 / 32;
    const geometry = new THREE.BoxGeometry(.003, .009, .058);
    geometry.rotateZ(angle);
    geometry.translate(Math.cos(angle) * .2945, Math.sin(angle) * .2945, 0);
    rimParts.push(geometry);
  }
  const rim = new THREE.Mesh(merged(rimParts, 'rim'), polishedSilver);
  rim.name = 'rolled-rims-and-reeded-edge';
  rim.castShadow = false;
  rim.receiveShadow = true;
  group.add(rim);

  const front = new THREE.PlaneGeometry(.46, .1725);
  front.translate(0, 0, .0398);
  const back = new THREE.PlaneGeometry(.46, .1725);
  // Rotate the entire UV-bearing plane, so a viewer at -Z reads the same
  // lowercase word correctly rather than seeing a mirrored front-side label.
  back.rotateY(Math.PI);
  back.translate(0, 0, -.0398);
  const letteringMaterial = new THREE.MeshBasicMaterial({
    map: tokenTexture(), transparent: true, alphaTest: .025,
    depthWrite: false, side: THREE.FrontSide, toneMapped: false,
  });
  const lettering = new THREE.Mesh(merged([front, back], 'double-sided lettering'), letteringMaterial);
  lettering.name = 'token-lettering-front-and-back';
  lettering.castShadow = false;
  lettering.receiveShadow = false;
  group.add(lettering);

  group.userData = { collectible: 'token', radius: .2961, thickness: .088, faceAxis: 'Z' };
  return group;
}

/**
 * Centered at local (0,0,0). Diameter ~.592m, thickness .088m; word faces +/-Z.
 * Every returned group is independent, while all three meshes share template
 * geometry/material/texture resources. Animate the returned group's rotation.y.
 */
export function tokenCoin(neon=true) {
  if (!templates.has(neon)) templates.set(neon,createTemplate(neon));
  return templates.get(neon).clone();
}
