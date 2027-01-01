import { describe, it, expect } from 'vitest';
import {
  formatRupiah,
  formatPersen,
  parseDesimal,
  parseRupiah,
  ubahKeTeksRupiah,
} from './format';

describe('formatRupiah', () => {
  it('memformat dengan awalan Rp dan pemisah ribuan', () => {
    expect(formatRupiah(1000000)).toContain('1.000.000');
  });

  it('mengembalikan tanda hubung untuk angka tidak valid', () => {
    expect(formatRupiah(NaN)).toBe('—');
  });
});

describe('formatPersen', () => {
  it('memformat dengan koma desimal', () => {
    expect(formatPersen(0.3)).toBe('0,3%');
    expect(formatPersen(109.5, 1)).toBe('109,5%');
  });
});

describe('parseDesimal (kolom persen)', () => {
  it('koma adalah pemisah desimal', () => {
    expect(parseDesimal('0,3')).toBeCloseTo(0.3);
  });

  it('titik juga diterima sebagai pemisah desimal', () => {
    expect(parseDesimal('0.3')).toBeCloseTo(0.3);
  });

  it('angka bulat tanpa pemisah', () => {
    expect(parseDesimal('30')).toBe(30);
  });

  it('kosong menjadi NaN', () => {
    expect(parseDesimal('')).toBeNaN();
  });
});

describe('parseRupiah (kolom uang)', () => {
  it('titik ribuan dibuang', () => {
    expect(parseRupiah('1.000.000')).toBe(1000000);
  });

  it('angka polos tetap benar', () => {
    expect(parseRupiah('1000000')).toBe(1000000);
  });

  it('kosong menjadi NaN', () => {
    expect(parseRupiah('')).toBeNaN();
  });
});

describe('ubahKeTeksRupiah', () => {
  it('menambahkan pemisah titik', () => {
    expect(ubahKeTeksRupiah(1000000)).toBe('1.000.000');
    expect(ubahKeTeksRupiah(0)).toBe('0');
  });
});
