export type SatuanWaktu = 'hari' | 'bulan';

export type DasarBunga = 'perHari' | 'perBulan' | 'total';

export interface InputPinjaman {
  /** Jumlah pinjaman yang diminta (sebelum potongan). */
  jumlahPinjaman: number;
  /** Lama pinjaman. */
  tenor: number;
  satuanTenor: SatuanWaktu;
  /** Jenis input bunga. */
  dasarBunga: DasarBunga;
  /**
   * Arti tergantung dasarBunga:
   * - perHari: persen per hari (mis. 0.3 = 0,3% per hari)
   * - perBulan: persen per bulan
   * - total: persen total selama tenor dari jumlah pinjaman
   */
  nilaiBunga: number;
  /** Biaya admin/platform flat, Rupiah. */
  biayaAdmin: number;
  /** Potongan di muka dari jumlah pinjaman, Rupiah. */
  potonganAwal: number;
  /** Denda per hari keterlambatan, persen dari jumlah pinjaman. */
  dendaPerHariPersen: number;
}

export interface BarisJadwal {
  periode: number;
  cicilan: number;
  bunga: number;
  pokok: number;
  sisaPokok: number;
}

export interface HasilHitung {
  /** Jumlah pinjaman yang diminta. */
  jumlahPinjaman: number;
  /** Uang yang benar-benar diterima setelah semua potongan. */
  uangDiterima: number;
  /** Total yang harus dibayar selama tenor (pokok + bunga + admin). */
  totalPembayaran: number;
  /** Total bunga dalam Rupiah. */
  totalBunga: number;
  /** Total biaya = bunga + admin (belum termasuk denda). */
  totalBiaya: number;
  /** Total biaya sebagai persen dari jumlah pinjaman. */
  persenBiaya: number;
  /** Perkiraan bunga setara per tahun, bunga sederhana (persen). */
  setaraTahunanSederhana: number;
  /**
   * Bunga efektif setara per tahun bila dicicil berkala dengan
   * saldo pokok menurun (persen).
   */
  bungaEfektifBerkala: number;
  /** Cicilan yang harus dibayar tiap periode. */
  cicilanPerPeriode: number;
  /** Bunga per periode. */
  bungaPerPeriode: number;
  /** Pokok per periode. */
  pokokPerPeriode: number;
  /** Jumlah periode pembayaran. */
  jumlahPeriode: number;
  /** Satuan periode. */
  satuanTenor: SatuanWaktu;
  /** Lama pinjaman dalam hari (untuk pembandingan batas harian). */
  tenorDalamHari: number;
  /** Bunga + biaya per hari, Rupiah (untuk cek batas OJK). */
  biayaPerHari: number;
  /** Bunga + biaya per hari sebagai persen dari pinjaman. */
  persenBiayaPerHari: number;
  jadwal: BarisJadwal[];
}

export interface DendaTelat {
  hariTelat: number;
  totalDenda: number;
  totalPembayaran: number;
  totalBiayaDenganDenda: number;
  persenBiayaDenganDenda: number;
}

export interface Kewajaran {
  aman: boolean;
  peringatan: string[];
}

export interface ValidationError {
  field: keyof InputPinjaman;
  pesan: string;
}

const KEMBALIAN_PER_TAHUN = 365;

export function hitungTenorDalamHari(
  tenor: number,
  satuan: SatuanWaktu,
): number {
  return satuan === 'bulan' ? tenor * 30 : tenor;
}

/**
 * Hitung biaya pinjaman dengan metode flat: pokok dibagi rata,
 * bunga dihitung dari jumlah pinjaman.
 */
export function hitungPinjaman(input: InputPinjaman): HasilHitung {
  const { jumlahPinjaman, dasarBunga, nilaiBunga, biayaAdmin } = input;
  const tenorHari = hitungTenorDalamHari(input.tenor, input.satuanTenor);
  const jumlahPeriode = input.satuanTenor === 'bulan' ? input.tenor : input.tenor;

  let totalBunga: number;
  if (dasarBunga === 'total') {
    totalBunga = (jumlahPinjaman * nilaiBunga) / 100;
  } else if (dasarBunga === 'perBulan') {
    totalBunga = jumlahPinjaman * (nilaiBunga / 100) * input.tenor;
  } else {
    totalBunga = jumlahPinjaman * (nilaiBunga / 100) * tenorHari;
  }

  const totalBiaya = totalBunga + biayaAdmin;
  const totalPembayaran = jumlahPinjaman + totalBiaya;
  const uangDiterima = Math.max(0, jumlahPinjaman - input.potonganAwal);

  const cicilanPerPeriode = totalPembayaran / jumlahPeriode;
  const bungaPerPeriode = totalBunga / jumlahPeriode;
  const adminPerPeriode = biayaAdmin / jumlahPeriode;
  const pokokPerPeriode = jumlahPinjaman / jumlahPeriode;

  // Dua cara membandingkan biaya per tahun:
  // (a) Bunga sederhana: total biaya dibanding pinjaman, lalu
  //     diskalakan ke 365 hari. Ini cara paling adil bila pinjol
  //     meminta pelunasan sekaligus di akhir tenor.
  const setaraTahunanSederhana =
    jumlahPinjaman > 0 && tenorHari > 0
      ? (totalBiaya / jumlahPinjaman) * (KEMBALIAN_PER_TAHUN / tenorHari) * 100
      : 0;

  // (b) Bunga efektif berkala: bila dicicil berkala, saldo pokok
  //     menurun, sehingga beban bunga relatif terhadap saldo yang
  //     benar-benar dipegang lebih tinggi (rata-rata sekitar
  //     setengah pinjaman).
  const periodePerTahun =
    input.satuanTenor === 'bulan' ? 12 : KEMBALIAN_PER_TAHUN;
  const bungaEfektifBerkala =
    jumlahPinjaman > 0
      ? ((totalBunga / jumlahPinjaman) * periodePerTahun * 100) /
        Math.max(1, jumlahPeriode / 2)
      : 0;

  const biayaPerHari = tenorHari > 0 ? totalBiaya / tenorHari : 0;
  const persenBiayaPerHari =
    jumlahPinjaman > 0 ? (biayaPerHari / jumlahPinjaman) * 100 : 0;

  const jadwal: BarisJadwal[] = [];
  let sisaPokok = jumlahPinjaman;
  for (let i = 1; i <= jumlahPeriode; i++) {
    const terakhir = i === jumlahPeriode;
    const pokok = terakhir ? sisaPokok : pokokPerPeriode;
    const bunga = terakhir ? totalBunga - bungaPerPeriode * (jumlahPeriode - 1) : bungaPerPeriode;
    const admin = terakhir
      ? biayaAdmin - adminPerPeriode * (jumlahPeriode - 1)
      : adminPerPeriode;
    sisaPokok -= pokok;
    jadwal.push({
      periode: i,
      cicilan: pokok + bunga + admin,
      bunga,
      pokok,
      sisaPokok: Math.max(0, sisaPokok),
    });
  }

  const persenBiaya =
    jumlahPinjaman > 0 ? (totalBiaya / jumlahPinjaman) * 100 : 0;

  return {
    jumlahPinjaman,
    uangDiterima,
    totalPembayaran,
    totalBunga,
    totalBiaya,
    persenBiaya,
    setaraTahunanSederhana,
    bungaEfektifBerkala,
    cicilanPerPeriode,
    bungaPerPeriode,
    pokokPerPeriode,
    jumlahPeriode,
    satuanTenor: input.satuanTenor,
    tenorDalamHari: tenorHari,
    biayaPerHari,
    persenBiayaPerHari,
    jadwal,
  };
}

/** Hitung dampak denda bila telat membayar sejumlah hari. */
export function hitungDenda(
  hasil: HasilHitung,
  dendaPerHariPersen: number,
  hariTelat: number,
): DendaTelat {
  const totalDenda = hasil.jumlahPinjaman * (dendaPerHariPersen / 100) * hariTelat;
  const totalPembayaran = hasil.totalPembayaran + totalDenda;
  const totalBiayaDenganDenda = hasil.totalBiaya + totalDenda;
  return {
    hariTelat,
    totalDenda,
    totalPembayaran,
    totalBiayaDenganDenda,
    persenBiayaDenganDenda:
      hasil.jumlahPinjaman > 0
        ? (totalBiayaDenganDenda / hasil.jumlahPinjaman) * 100
        : 0,
  };
}
