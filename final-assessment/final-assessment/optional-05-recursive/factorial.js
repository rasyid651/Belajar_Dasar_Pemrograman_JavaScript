/**
 * Fungsi rekursif untuk menghasilkan deret Fibonacci hingga elemen ke-n.
 * Fungsi ini menggunakan array sebagai akumulator dalam pemanggilan rekursif.
 *
 * @param {number} n - Jumlah elemen (indeks) Fibonacci yang ingin dicapai.
 * @param {Array<number>} [series=[0, 1]] - Deret yang telah dihitung sejauh ini.
 * @returns {Array<number>} Deret Fibonacci.
 */
function fibonacci(n, series = [0, 1]) {
  // Case untuk n=0: Hanya mengembalikan [0]
  if (n === 0) {
    return [0];
  }

  // Base case: Jika panjang deret (series.length - 1) sudah mencapai indeks n,
  // maka deret sudah lengkap.
  if (series.length - 1 === n) {
    return series;
  }

  // Menghitung elemen berikutnya
  const nextValue = series[series.length - 1] + series[series.length - 2];

  // Langkah rekursif: Panggil fungsi dengan array yang diperbarui
  return fibonacci(n, [...series, nextValue]);
}

// Jangan hapus kode di bawah ini!
export default fibonacci;