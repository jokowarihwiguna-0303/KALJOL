/**
 * ============================================================
 * ATURAN & BATAS BIAYA PINJAMAN ONLINE (PINJOL)
 * ============================================================
 *
 * FILE INI SATU-SATUNYA TEMPAT MENYIMPAN BATAS REGULASI.
 * Jika ada aturan baru dari OJK, cukup perbarui angka di bawah
 * beserta tanggal pembaruan dan tautan sumbernya. Tidak perlu
 * mengubah kode di tempat lain.
 *
 * CARA MEMPERBARUI:
 * 1. Cek pengumuman resmi OJK di https://www.ojk.go.id atau
 *    https://sipasti.ojk.go.id
 * 2. Ubah nilai di bawah, perbarui "tanggalPembaruan" dan
 *    "catatan", serta tambahkan tautan sumber di "sumber".
 *
 * Catatan: Angka dapat berubah, cocokkan dengan ojk.go.id
 * (lihat "catatan" di bawah).
 */

/**
 * Tanggal terakhir file aturan ini diperbarui.
 * Format: TTTT-BB-HH (tahun-bulan-tanggal).
 */
export const tanggalPembaruan = '2027-01-01';

/**
 * Catatan yang ditampilkan di samping batas di seluruh halaman.
 */
export const catatan = 'Angka dapat berubah, cocokkan dengan ojk.go.id';

/**
 * Tautan resmi untuk mencocokkan aturan terbaru.
 */
export const sumber = {
  ojk: 'https://www.ojk.go.id',
  sipasti: 'https://sipasti.ojk.go.id',
};

/**
 * Batas biaya harian (bunga + semua biaya) sebagai persen dari
 * nilai pinjaman, dibedakan menurut lama pinjaman (tenor).
 * Batas lebih ketat untuk tenor panjang.
 */
export const batasHarian = {
  /** Tenor sampai 6 bulan (180 hari), persen per hari. */
  tenorPendek: 0.3,
  /** Tenor lebih dari 6 bulan, persen per hari. */
  tenorPanjang: 0.2,
  /** Batas tenor panjang dalam hari. */
  ambangTenorPanjangHari: 180,
};

/**
 * Batas atas total biaya (bunga + semua biaya, termasuk denda)
 * sebagai persen dari nilai pokok pinjaman.
 */
export const batasTotalPersenPokok = 100;

/**
 * Acuan pengeluaran: peringatan lembut muncul bila cicilan
 * melebihi persen ini dari penghasilan bulanan.
 */
export const batasRasioCicilan = {
  persenAman: 30,
};

/**
 * Kontak resmi OJK untuk cek legalitas dan lapor.
 */
export const kontakOjk = {
  telepon: '157',
  whatsapp: '081-157-157-157',
  situs: 'https://sipasti.ojk.go.id',
};
