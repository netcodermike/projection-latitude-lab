import assert from 'node:assert/strict';
import { distortion } from './app.mjs';
assert.equal(distortion(0).mercator.area, 1);
const high = distortion(60);
assert.ok(Math.abs(high.mercator.area - 4) < 1e-12);
assert.ok(Math.abs(high.equalArea.horizontal * high.equalArea.vertical - 1) < 1e-12);
assert.deepEqual(distortion(-60), high);
