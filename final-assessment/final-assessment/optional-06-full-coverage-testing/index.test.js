// index.test.js

import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js'; // Mengimpor fungsi sum

test('fungsi sum harus menghitung penjumlahan dengan benar dan menangani kasus invalid', (t) => {

  // --- Skenario 1: Penjumlahan Bilangan Positif (Jalur Utama: return a + b) ---
  t.test('harus mengembalikan penjumlahan yang benar untuk dua bilangan positif', () => {
    assert.strictEqual(sum(1, 2), 3, 'Gagal: 1 + 2 harusnya 3');
    assert.strictEqual(sum(100, 50), 150, 'Gagal: 100 + 50 harusnya 150');
    assert.strictEqual(sum(5.5, 4.5), 10, 'Gagal: Penjumlahan float');
  });

  // --- Skenario 2: Penanganan Tipe Data Bukan Angka (Jalur 1: return 0) ---
  t.test('harus mengembalikan 0 jika salah satu argumen atau keduanya bukan angka', () => {
    // Argumen pertama bukan angka
    assert.strictEqual(sum('1', 2), 0, 'Gagal: String + Number harusnya 0');
    // Argumen kedua bukan angka
    assert.strictEqual(sum(1, '2'), 0, 'Gagal: Number + String harusnya 0');
    // Keduanya bukan angka
    assert.strictEqual(sum('satu', 'dua'), 0, 'Gagal: String + String harusnya 0');
    // Nilai null atau undefined
    assert.strictEqual(sum(null, 5), 0, 'Gagal: null dianggap non-number, harusnya 0');
    assert.strictEqual(sum(5, undefined), 0, 'Gagal: undefined dianggap non-number, harusnya 0');
  });

  // --- Skenario 3: Penanganan Bilangan Negatif (Jalur 2: return 0) ---
  t.test('harus mengembalikan 0 jika salah satu argumen atau keduanya adalah bilangan negatif', () => {
    // Argumen pertama negatif
    assert.strictEqual(sum(-1, 5), 0, 'Gagal: -1 + 5 harusnya 0 (karena -1 < 0)');
    // Argumen kedua negatif
    assert.strictEqual(sum(5, -1), 0, 'Gagal: 5 + -1 harusnya 0 (karena -1 < 0)');
    // Keduanya negatif
    assert.strictEqual(sum(-1, -5), 0, 'Gagal: -1 + -5 harusnya 0');
  });

  // --- Skenario 4: Edge Case dengan Nol ---
  t.test('harus menghitung dengan benar jika salah satu argumen adalah 0', () => {
    assert.strictEqual(sum(0, 5), 5, 'Gagal: 0 + 5 harusnya 5');
    assert.strictEqual(sum(5, 0), 5, 'Gagal: 5 + 0 harusnya 5');
    assert.strictEqual(sum(0, 0), 0, 'Gagal: 0 + 0 harusnya 0');
  });
});