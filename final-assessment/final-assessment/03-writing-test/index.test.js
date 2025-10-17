import test from 'node:test';
import assert from 'node:assert/strict';
import { sum } from './index.js';

// Pengujian untuk fungsi sum
test('fungsi sum harus mengembalikan hasil penjumlahan yang benar', () => {
  // 1. Pengujian untuk penjumlahan bilangan positif
  assert.strictEqual(sum(2, 3), 5, '2 + 3 harusnya 5');

  // 2. Pengujian untuk penjumlahan dengan bilangan negatif
  assert.strictEqual(sum(-1, 5), 4, '-1 + 5 harusnya 4');

  // 3. Pengujian untuk penjumlahan dengan nol
  assert.strictEqual(sum(10, 0), 10, '10 + 0 harusnya 10');

  // 4. Pengujian untuk penjumlahan bilangan pecahan (float)
  assert.ok(
    Math.abs(sum(0.1, 0.2) - 0.3) < Number.EPSILON,
    '0.1 + 0.2 harusnya mendekati 0.3'
  );
});