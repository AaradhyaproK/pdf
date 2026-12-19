import assert from 'node:assert/strict';
import test from 'node:test';
import { loadTsModule } from './load-ts-module.mjs';

test('tool results are consent-gated and report no document data', () => {
  const descriptors = Object.fromEntries(['window', 'localStorage', 'navigator'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const setGlobal = (key, value) => Object.defineProperty(globalThis, key, { configurable: true, value });
  let storage = null;
  const calls = [];
  try {
    setGlobal('window', { gtag: (...args) => calls.push(args) });
    setGlobal('localStorage', { getItem: () => storage });
    setGlobal('navigator', {});
    const { trackToolResult } = loadTsModule('lib/tool-analytics.ts');
    trackToolResult('jpg_to_png', 'success');
    storage = '{"analytics_storage":"denied"}';
    trackToolResult('jpg_to_png', 'success');
    assert.deepEqual(calls, []);
    storage = '{"analytics_storage":"granted"}';
    trackToolResult('jpg_to_png', 'success');
    assert.deepEqual(calls, [['event', 'tool_result', { tool_name: 'jpg_to_png', tool_result: 'success' }]]);
    setGlobal('navigator', { globalPrivacyControl: true });
    trackToolResult('jpg_to_webp', 'success');
    assert.equal(calls.length, 1);
  } finally {
    for (const [key, descriptor] of Object.entries(descriptors)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
