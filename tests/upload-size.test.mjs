import assert from 'node:assert/strict';
import test from 'node:test';
import { isUnderUploadLimit } from '../lib/upload-size.mjs';

test('strict decimal upload limits compare the exact number of bytes', () => {
  for (const kb of [300, 500, 1000]) {
    assert.equal(isUnderUploadLimit(kb * 1000 - 1, kb), true);
    assert.equal(isUnderUploadLimit(kb * 1000, kb), false);
    assert.equal(isUnderUploadLimit(kb * 1000 + 1, kb), false);
  }
});
