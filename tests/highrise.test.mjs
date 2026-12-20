import assert from 'node:assert/strict';
import test from 'node:test';
import { Box3 } from 'three';
import { makeHighRise } from '../src/highrise.js';

test('decorative towers keep their railway clearance and reuse a small set of facade batches', () => {
  for (let index = 0; index < 6; index++) {
    const right = makeHighRise(index, 1);
    const left = makeHighRise(index + 6, -1);
    const rightBounds = new Box3().setFromObject(right);
    const leftBounds = new Box3().setFromObject(left);

    assert.ok(rightBounds.min.x >= 7.3, right.name);
    assert.ok(Math.abs(rightBounds.min.x + leftBounds.max.x) < 1e-5, right.name);
    assert.equal(right.position.z, -3);
    assert.equal(left.position.z, -3);
    assert.ok(right.children.length <= 5, right.name + ' uses too many material batches');
    assert.deepEqual(right.children.map(mesh => mesh.geometry), left.children.map(mesh => mesh.geometry));
    assert.ok(right.children.every(mesh => mesh.geometry.index), right.name + ' needs indexed facade geometry');
  }
});
