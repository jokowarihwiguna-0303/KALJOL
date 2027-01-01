const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const angkaFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 2,
});

/** Format angka menjadi teks Rupiah, mis. "Rp1.250.000". */
export function formatRupiah(nilai: number): string {
  if (!Number.isFinite(nilai)) return '—';
  return rupiahFormatter.format(Math.round(nilai));
}

/** Format angka biasa dengan pemisah ribuan Indonesia. */
export function formatAngka(nilai: number): string {
  if (!Number.isFinite(nilai)) return '—';
  return angkaFormatter.format(nilai);
}

/**
 * Parser untuk kolom persen/desimal: koma maupun titik dianggap
 * pemisah desimal ("0,3" dan "0.3" sama-sama 0,3). Tidak pernah
 * membuang koma atau titik.
 */
export function parseDesimal(teks: string): number {
  const bersih = teks.replace(/\s/g, '').replace(',', '.');
  if (bersih === '' || bersih === '.') return NaN;
  return Number(bersih);
}

/**
 * Parser untuk kolom Rupiah: titik adalah pemisah ribuan
 * ("1.000.000" = 1000000).
 */
export function parseRupiah(teks: string): number {
  const bersih = teks.replace(/\s/g, '').replace(/\./g, '').replace(/,/g, '');
  if (bersih === '') return NaN;
  return Number(bersih);
}

/** Format persen dengan koma desimal, mis. 0.3 -> "0,3%". */
export function formatPersen(nilai: number, desimal = 2): string {
  if (!Number.isFinite(nilai)) return '—';
  return (
    new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: desimal,
    }).format(nilai) + '%'
  );
}

/** Teks angka dengan pemisah ribuan untuk ditampilkan di input. */
export function ubahKeTeksRupiah(nilai: number): string {
  if (!Number.isFinite(nilai)) return '';
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(
    Math.trunc(nilai),
  );
}
