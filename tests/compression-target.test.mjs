import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTsModule } from './load-ts-module.mjs';
const { legacyCompressionTarget } = loadTsModule('lib/compression-target.ts');
test('legacy URLs select the original target and only accept real presets', () => {
  const allowed = ['50kb', '500kb', '1mb'];
  assert.deepEqual(legacyCompressionTarget('?target=50kb', '', allowed), { value: 50, unit: 'KB' });
  assert.deepEqual(legacyCompressionTarget('?target=1MB', '#50kb', allowed), { value: 1, unit: 'MB' });
  assert.deepEqual(legacyCompressionTarget('', '#500KB', allowed), { value: 500, unit: 'KB' });
  assert.deepEqual(legacyCompressionTarget('?target=7gb', '#500KB', allowed), { value: 500, unit: 'KB' });
  assert.equal(legacyCompressionTarget('?target=999999mb', '#3kb', allowed), null);
});
