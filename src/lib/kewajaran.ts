import type {
  InputPinjaman,
  HasilHitung,
  DendaTelat,
} from './hitung';
import {
  batasHarian,
  batasTotalPersenPokok,
} from '@/config/aturan';

export interface Kewajaran {
  aman: boolean;
  peringatan: string[];
  /** Batas harian yang berlaku untuk pinjaman ini (persen/hari). */
  batasHarianPersen: number;
}

export function validasiInput(input: InputPinjaman): string[] {
  const kesalahan: string[] = [];
  if (!Number.isFinite(input.jumlahPinjaman) || input.jumlahPinjaman <= 0) {
    kesalahan.push('Jumlah pinjaman harus lebih dari nol.');
  }
  if (!Number.isFinite(input.tenor) || input.tenor <= 0) {
    kesalahan.push('Tenor (lama pinjaman) harus lebih dari nol.');
  }
  if (!Number.isFinite(input.nilaiBunga) || input.nilaiBunga < 0) {
    kesalahan.push('Bunga tidak boleh negatif. Isi 0 kalau tidak ada bunga.');
  }
  if (!Number.isFinite(input.biayaAdmin) || input.biayaAdmin < 0) {
    kesalahan.push('Biaya admin tidak boleh negatif. Isi 0 kalau tidak ada.');
  }
  if (!Number.isFinite(input.potonganAwal) || input.potonganAwal < 0) {
    kesalahan.push('Potongan di muka tidak boleh negatif. Isi 0 kalau tidak ada.');
  }
  if (!Number.isFinite(input.dendaPerHariPersen) || input.dendaPerHariPersen < 0) {
    kesalahan.push('Denda per hari tidak boleh negatif. Isi 0 kalau tidak ada.');
  }
  if (input.potonganAwal > input.jumlahPinjaman) {
    kesalahan.push('Potongan di muka tidak boleh lebih besar dari jumlah pinjaman.');
  }
  return kesalahan;
}

/** Batas harian yang berlaku menurut lama pinjaman. */
export function batasHarianUntuk(tenorDalamHari: number): number {
  return tenorDalamHari <= batasHarian.ambangTenorPanjangHari
    ? batasHarian.tenorPendek
    : batasHarian.tenorPanjang;
}

/**
 * Bandingkan hasil hitung dengan batas di aturan.js.
 * Catatan: batas OJK dapat berubah; pengguna perlu mencocokkan
 * dengan perjanjian dan informasi OJK terbaru.
 */
export function cekKewajaran(
  hasil: HasilHitung,
  dendaMaks: DendaTelat,
): Kewajaran {
  const peringatan: string[] = [];
  const batasHari = batasHarianUntuk(hasil.tenorDalamHari);

  if (hasil.persenBiayaPerHari > batasHari) {
    peringatan.push(
      `Bunga dan biaya per hari (sekitar ${hasil.persenBiayaPerHari.toFixed(2).replace('.', ',')}%) melebihi batas ${String(batasHari).replace('.', ',')}% per hari yang dianjurkan OJK untuk tenor ini.`,
    );
  }

  if (dendaMaks.persenBiayaDenganDenda > batasTotalPersenPokok) {
    peringatan.push(
      `Total biaya termasuk denda bisa melebihi ${batasTotalPersenPokok}% dari nilai pinjaman (${dendaMaks.persenBiayaDenganDenda.toFixed(0)}%). Pinjaman ini berat sekali.`,
    );
  }

  return { aman: peringatan.length === 0, peringatan, batasHarianPersen: batasHari };
}
