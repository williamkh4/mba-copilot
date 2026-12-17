import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseTheme } from './theme.ts';

test('a saved theme is kept, anything else is light', () => {
  assert.equal(parseTheme('sepia'), 'sepia');
  assert.equal(parseTheme('dark'), 'dark');
  assert.equal(parseTheme('neon'), 'light');
  assert.equal(parseTheme(null), 'light');
});
