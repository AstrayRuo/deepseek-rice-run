import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('converted texture coordinates keep the source PMX image orientation',()=>{
  const buffer=readFileSync(new URL('../public/models/whale-girl.glb',import.meta.url));
  assert.equal(buffer.readUInt32LE(0),0x46546c67);
  const jsonLength=buffer.readUInt32LE(12);
  const gltf=JSON.parse(buffer.subarray(20,20+jsonLength).toString('utf8'));
  const accessor=gltf.accessors[gltf.meshes[0].primitives[0].attributes.TEXCOORD_0];
  const view=gltf.bufferViews[accessor.bufferView];
  const offset=20+jsonLength+8+view.byteOffset+(accessor.byteOffset||0);
  assert.ok(Math.abs(buffer.readFloatLE(offset)-.7102100253)<1e-6);
  assert.ok(Math.abs(buffer.readFloatLE(offset+4)-.4613180161)<1e-6,'V coordinates must not move garment lettering onto the skirt');
  assert.ok(gltf.extras.visibleBounds.max[1]<19,'hidden expression cards must not change character height');
});
