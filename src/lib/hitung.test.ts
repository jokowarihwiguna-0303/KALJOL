import { describe, it, expect } from 'vitest';
import {
  hitungPinjaman,
  hitungDenda,
  hitungTenorDalamHari,
  type InputPinjaman,
} from './hitung';

function dasar(tambahan: Partial<InputPinjaman> = {}): InputPinjaman {
  return {
    jumlahPinjaman: 1_000_000,
    tenor: 10,
    satuanTenor: 'hari',
    dasarBunga: 'perHari',
    nilaiBunga: 0.3,
    biayaAdmin: 0,
    potonganAwal: 0,
    dendaPerHariPersen: 1,
    ...tambahan,
  };
}

describe('hitungTenorDalamHari', () => {
  it('mengubah bulan menjadi hari (30 hari per bulan)', () => {
    expect(hitungTenorDalamHari(2, 'bulan')).toBe(60);
  });

  it('tidak mengubah hari', () => {
    expect(hitungTenorDalamHari(45, 'hari')).toBe(45);
  });
});

describe('hitungPinjaman', () => {
  it('menghitung bunga per hari dengan benar', () => {
    const hasil = hitungPinjaman(dasar());
    // 1.000.000 x 0,3% x 10 hari = 30.000
    expect(hasil.totalBunga).toBeCloseTo(30_000);
    expect(hasil.totalPembayaran).toBeCloseTo(1_030_000);
    expect(hasil.uangDiterima).toBe(1_000_000);
    expect(hasil.jumlahPeriode).toBe(10);
    expect(hasil.cicilanPerPeriode).toBeCloseTo(103_000);
  });

  it('mengurangi potongan di muka dari uang diterima', () => {
    const hasil = hitungPinjaman(dasar({ potonganAwal: 150_000 }));
    expect(hasil.uangDiterima).toBe(850_000);
    expect(hasil.totalPembayaran).toBeCloseTo(1_030_000);
  });

  it('tidak menghasilkan uang diterima negatif', () => {
    const hasil = hitungPinjaman(dasar({ potonganAwal: 2_000_000 }));
    expect(hasil.uangDiterima).toBe(0);
  });

  it('menambahkan biaya admin ke total biaya', () => {
    const hasil = hitungPinjaman(dasar({ biayaAdmin: 50_000 }));
    expect(hasil.totalBiaya).toBeCloseTo(80_000);
    expect(hasil.totalPembayaran).toBeCloseTo(1_080_000);
  });

  it('menghitung bunga persen total selama tenor', () => {
    const hasil = hitungPinjaman(
      dasar({ dasarBunga: 'total', nilaiBunga: 5, tenor: 30 }),
    );
    expect(hasil.totalBunga).toBeCloseTo(50_000);
  });

  it('menghitung bunga per bulan untuk tenor bulanan', () => {
    const hasil = hitungPinjaman(
      dasar({
        satuanTenor: 'bulan',
        tenor: 3,
        dasarBunga: 'perBulan',
        nilaiBunga: 2,
      }),
    );
    // 1.000.000 x 2% x 3 bulan = 60.000
    expect(hasil.totalBunga).toBeCloseTo(60_000);
    expect(hasil.jumlahPeriode).toBe(3);
    expect(hasil.tenorDalamHari).toBe(90);
  });

  it('membuat jadwal yang totalnya sama dengan total pembayaran', () => {
    const hasil = hitungPinjaman(dasar({ biayaAdmin: 20_000 }));
    const totalJadwal = hasil.jadwal.reduce((a, b) => a + b.cicilan, 0);
    expect(totalJadwal).toBeCloseTo(hasil.totalPembayaran);
    // sisa pokok di baris terakhir nol
    expect(hasil.jadwal[hasil.jadwal.length - 1].sisaPokok).toBe(0);
  });

  it('menghitung bunga efektif sederhana dan berkala', () => {
    const hasil = hitungPinjaman(dasar());
    // Sederhana: 3% biaya x (365/10) = 109,5% per tahun
    expect(hasil.setaraTahunanSederhana).toBeCloseTo(109.5);
    // Berkala: 3% x 365 / (10/2) = 219% per tahun
    expect(hasil.bungaEfektifBerkala).toBeCloseTo(219);
  });

  it('bunga efektif sederhana untuk tenor bulanan', () => {
    const hasil = hitungPinjaman(
      dasar({
        satuanTenor: 'bulan',
        tenor: 3,
        dasarBunga: 'perBulan',
        nilaiBunga: 2,
        biayaAdmin: 0,
      }),
    );
    // 6% biaya x (365/90) = 24,33% per tahun
    expect(hasil.setaraTahunanSederhana).toBeCloseTo(24.33, 1);
  });

  it('biaya per hari sesuai total biaya dibagi tenor hari', () => {
    const hasil = hitungPinjaman(dasar());
    expect(hasil.biayaPerHari).toBeCloseTo(3_000);
    expect(hasil.persenBiayaPerHari).toBeCloseTo(0.3);
  });
});

describe('contoh dari spesifikasi', () => {
  it('uji 1: 3 juta, 0,3%/hari, 30 hari, tanpa admin/potongan', () => {
    const hasil = hitungPinjaman(
      dasar({
        jumlahPinjaman: 3_000_000,
        tenor: 30,
        nilaiBunga: 0.3,
        biayaAdmin: 0,
        potonganAwal: 0,
      }),
    );
    expect(hasil.totalBunga).toBeCloseTo(270_000);
    expect(hasil.totalBiaya).toBeCloseTo(270_000);
    expect(hasil.totalPembayaran).toBeCloseTo(3_270_000);
    expect(hasil.cicilanPerPeriode).toBeCloseTo(109_000);
    expect(hasil.bungaPerPeriode).toBeCloseTo(9_000);
    expect(hasil.persenBiayaPerHari).toBeCloseTo(0.3);
  });

  it('uji 2: 1 juta, potongan 100 ribu, 0,3%/hari, 30 hari', () => {
    const hasil = hitungPinjaman(
      dasar({
        jumlahPinjaman: 1_000_000,
        tenor: 30,
        nilaiBunga: 0.3,
        biayaAdmin: 0,
        potonganAwal: 100_000,
      }),
    );
    expect(hasil.uangDiterima).toBe(900_000);
    expect(hasil.totalBiaya).toBeCloseTo(90_000);
    expect(hasil.totalPembayaran).toBeCloseTo(1_090_000);
  });
});

describe('hitungDenda', () => {
  it('menghitung denda 1% per hari', () => {
    const hasil = hitungPinjaman(dasar());
    const denda = hitungDenda(hasil, 1, 7);
    // 1.000.000 x 1% x 7 = 70.000
    expect(denda.totalDenda).toBeCloseTo(70_000);
    expect(denda.totalPembayaran).toBeCloseTo(1_030_000 + 70_000);
  });

  it('denda nol bila persen nol', () => {
    const hasil = hitungPinjaman(dasar());
    const denda = hitungDenda(hasil, 0, 30);
    expect(denda.totalDenda).toBe(0);
    expect(denda.persenBiayaDenganDenda).toBeCloseTo(hasil.persenBiaya);
  });
});
