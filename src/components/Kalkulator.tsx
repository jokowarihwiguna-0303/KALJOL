import { useMemo, useState } from 'react';
import {
  Calculator,
  ShieldAlert,
  ShieldCheck,
  Info,
  AlertTriangle,
  Scale,
} from 'lucide-react';
import type { DasarBunga, InputPinjaman, SatuanWaktu } from '@/lib/hitung';
import { hitungPinjaman, hitungDenda, hitungTenorDalamHari } from '@/lib/hitung';
import { cekKewajaran, validasiInput } from '@/lib/kewajaran';
import { formatRupiah, formatPersen, parseDesimal, parseRupiah, ubahKeTeksRupiah } from '@/lib/format';
import { tanggalPembaruan, catatan, batasRasioCicilan, sumber } from '@/config/aturan';
import InputRupiah from '@/components/InputRupiah';
import { DaftarPeriksa, HalamanBantuan, PesanPenyemangat } from '@/components/Bantuan';

type FormState = {
  jumlahPinjaman: string;
  tenor: string;
  satuanTenor: SatuanWaktu;
  dasarBunga: DasarBunga;
  nilaiBunga: string;
  biayaAdmin: string;
  potonganAwal: string;
  dendaPerHariPersen: string;
  penghasilan: string;
};

const awal: FormState = {
  jumlahPinjaman: '3000000',
  tenor: '30',
  satuanTenor: 'hari',
  dasarBunga: 'perHari',
  nilaiBunga: '0,3',
  biayaAdmin: '0',
  potonganAwal: '0',
  dendaPerHariPersen: '0',
  penghasilan: '',
};

function kolomLabel() {
  return 'block text-base font-semibold text-slate-800 mb-1.5';
}
function kolomInput(bermasalah: boolean) {
  return [
    'w-full rounded-xl border-2 px-4 py-3 text-lg text-slate-900',
    'bg-white shadow-sm focus:outline-none focus:ring-4 transition',
    bermasalah
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
      : 'border-slate-300 focus:border-teal-500 focus:ring-teal-100',
  ].join(' ');
}

export default function Kalkulator() {
  const [form, setForm] = useState<FormState>(awal);
  const [dikirim, setDikirim] = useState(false);

  const input: InputPinjaman = useMemo(
    () => ({
      jumlahPinjaman: parseRupiah(form.jumlahPinjaman),
      tenor: parseDesimal(form.tenor),
      satuanTenor: form.satuanTenor,
      dasarBunga: form.dasarBunga,
      nilaiBunga: parseDesimal(form.nilaiBunga),
      biayaAdmin: parseRupiah(form.biayaAdmin),
      potonganAwal: parseRupiah(form.potonganAwal),
      dendaPerHariPersen: parseDesimal(form.dendaPerHariPersen),
    }),
    [form],
  );

  const kesalahan = validasiInput(input);
  const valid = kesalahan.length === 0;

  const hasil = useMemo(
    () => (valid ? hitungPinjaman(input) : null),
    [input, valid],
  );

  const telat = useMemo(() => {
    if (!hasil) return [];
    return [7, 14, 30].map((h) =>
      hitungDenda(hasil, input.dendaPerHariPersen, h),
    );
  }, [hasil, input.dendaPerHariPersen]);

  const kewajaran = useMemo(() => {
    if (!hasil || telat.length === 0) return null;
    return cekKewajaran(hasil, telat[telat.length - 1]);
  }, [hasil, telat]);

  const rasioCicilan = useMemo(() => {
    if (!hasil) return null;
    const penghasilan = parseRupiah(form.penghasilan);
    if (!Number.isFinite(penghasilan) || penghasilan <= 0) return null;
    const persen = (hasil.cicilanPerPeriode / penghasilan) * 100;
    return {
      persen,
      melebihi: persen > batasRasioCicilan.persenAman,
    };
  }, [hasil, form.penghasilan]);

  const ubah = (bagian: Partial<FormState>) =>
    setForm((f) => ({ ...f, ...bagian }));

  return (
    <section aria-labelledby="judul-kalkulator" className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8">
        <h2
          id="judul-kalkulator"
          className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-1"
        >
          <Calculator className="w-6 h-6 text-teal-600" aria-hidden />
          Kalkulator Biaya Pinjaman
        </h2>
        <p className="text-slate-600 mb-6">
          Isi angka sesuai yang ditawarkan aplikasinya. Tidak ada data yang
          disimpan atau dikirim ke mana pun.
        </p>

        <form
          className="grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setDikirim(true);
          }}
        >
          <div>
            <label htmlFor="jumlah" className={kolomLabel()}>
              Jumlah pinjaman (Rp)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-4 flex items-center text-lg text-slate-500">
                Rp
              </span>
              <input
                id="jumlah"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                className="w-full rounded-xl border-2 border-slate-300 bg-white pl-12 pr-4 py-3 text-lg text-slate-900 shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-100 focus:border-teal-500 transition"
                value={
                  form.jumlahPinjaman === ''
                    ? ''
                    : ubahKeTeksRupiah(parseRupiah(form.jumlahPinjaman))
                }
                onChange={(e) =>
                  ubah({ jumlahPinjaman: e.target.value.replace(/[^\d]/g, '') })
                }
              />
            </div>
          </div>

          <div>
            <label htmlFor="tenor" className={kolomLabel()}>
              Tenor (lama pinjaman)
            </label>
            <div className="flex gap-2">
              <input
                id="tenor"
                type="number"
                inputMode="numeric"
                min="0"
                className={kolomInput(false)}
                value={form.tenor}
                onChange={(e) => ubah({ tenor: e.target.value })}
              />
              <select
                aria-label="Satuan tenor"
                className="rounded-xl border-2 border-slate-300 bg-white px-3 text-lg text-slate-900 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 focus:outline-none transition"
                value={form.satuanTenor}
                onChange={(e) =>
                  ubah({ satuanTenor: e.target.value as SatuanWaktu })
                }
              >
                <option value="hari">hari</option>
                <option value="bulan">bulan</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="dasar" className={kolomLabel()}>
              Cara bunga ditawarkan
            </label>
            <select
              id="dasar"
              className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg text-slate-900 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 focus:outline-none transition"
              value={form.dasarBunga}
              onChange={(e) => ubah({ dasarBunga: e.target.value as DasarBunga })}
            >
              <option value="perHari">Persen per hari (mis. 0,3%)</option>
              <option value="perBulan">Persen per bulan</option>
              <option value="total">Persen total selama tenor</option>
            </select>
          </div>

          <div>
            <label htmlFor="bunga" className={kolomLabel()}>
              Bunga (%) {form.dasarBunga === 'total' && '— total selama tenor'}
            </label>
            <input
              id="bunga"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0"
              className={kolomInput(false)}
              value={form.nilaiBunga}
              onChange={(e) =>
                ubah({ nilaiBunga: e.target.value.replace(/[^\d.,]/g, '') })
              }
            />
          </div>

          <InputRupiah
            id="admin"
            label="Biaya admin / platform (Rp)"
            value={form.biayaAdmin}
            onChange={(teks) => ubah({ biayaAdmin: teks })}
          />

          <InputRupiah
            id="potongan"
            label="Potongan di muka (Rp)"
            value={form.potonganAwal}
            onChange={(teks) => ubah({ potonganAwal: teks })}
          />

          <div>
            <label htmlFor="denda" className={kolomLabel()}>
              Denda per hari telat (% dari pinjaman)
            </label>
            <input
              id="denda"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0"
              className={kolomInput(false)}
              value={form.dendaPerHariPersen}
              onChange={(e) =>
                ubah({ dendaPerHariPersen: e.target.value.replace(/[^\d.,]/g, '') })
              }
            />
          </div>

          <div>
            <label htmlFor="penghasilan" className={kolomLabel()}>
              Penghasilan bulanan (Rp){' '}
              <span className="font-normal text-slate-500">
                — boleh dikosongkan
              </span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-4 flex items-center text-lg text-slate-500">
                Rp
              </span>
              <input
                id="penghasilan"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                className="w-full rounded-xl border-2 border-slate-300 bg-white pl-12 pr-4 py-3 text-lg text-slate-900 shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-100 focus:border-teal-500 transition"
                value={
                  form.penghasilan === ''
                    ? ''
                    : ubahKeTeksRupiah(parseRupiah(form.penghasilan))
                }
                onChange={(e) =>
                  ubah({ penghasilan: e.target.value.replace(/[^\d]/g, '') })
                }
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-xl bg-teal-600 px-8 py-3.5 text-lg font-bold text-white shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-200 transition"
            >
              Hitung Biayanya
            </button>
          </div>
        </form>

        {dikirim && !valid && (
          <div
            role="alert"
            className="mt-6 rounded-xl border-2 border-amber-300 bg-amber-50 p-4"
          >
            <p className="font-bold text-amber-900 mb-1">
              Cek dulu isian berikut:
            </p>
            <ul className="list-disc list-inside text-amber-900 space-y-0.5">
              {kesalahan.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {hasil && valid && (
        <Hasil
          hasil={hasil}
          telat={telat}
          kewajaran={kewajaran}
          dendaPerHariPersen={input.dendaPerHariPersen}
          rasio={rasioCicilan}
        />
      )}

      <DaftarPeriksa />

      <HalamanBantuan />
    </section>
  );
}

function Hasil({
  hasil,
  telat,
  kewajaran,
  dendaPerHariPersen,
  rasio,
}: {
  hasil: NonNullable<ReturnType<typeof hitungPinjaman>>;
  telat: ReturnType<typeof hitungDenda>[];
  kewajaran: ReturnType<typeof cekKewajaran> | null;
  dendaPerHariPersen: number;
  rasio: { persen: number; melebihi: boolean } | null;
}) {
  const [bukaJadwal, setBukaJadwal] = useState(false);
  const satuan = hasil.satuanTenor;

  return (
    <div className="space-y-6">
      {kewajaran && (
        <div
          role="status"
          className={
            kewajaran.aman
              ? 'rounded-2xl border-2 border-teal-300 bg-teal-50 p-5'
              : 'rounded-2xl border-2 border-rose-300 bg-rose-50 p-5'
          }
        >
          <h3
            className={`flex items-center gap-2 text-xl font-bold mb-2 ${
              kewajaran.aman ? 'text-teal-900' : 'text-rose-900'
            }`}
          >
            {kewajaran.aman ? (
              <>
                <ShieldCheck className="w-6 h-6" aria-hidden />
                Di dalam batas yang dianjurkan OJK
              </>
            ) : (
              <>
                <ShieldAlert className="w-6 h-6" aria-hidden />
                Ada yang perlu Anda waspadai
              </>
            )}
          </h3>
          {kewajaran.aman ? (
            <p className="text-teal-900">
              Angka pinjaman ini masih di dalam batas biaya yang dianjurkan
              OJK. Tetap baca perjanjian dengan teliti sebelum menandatangani.
            </p>
          ) : (
            <ul className="list-disc list-inside space-y-1 text-rose-900">
              {kewajaran.peringatan.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-sm text-slate-700 flex items-start gap-1.5">
            <Info className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
            Batas OJK dapat berubah (diperbarui {tanggalPembaruan}). {catatan}.
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Kartu
          judul="Uang yang benar-benar diterima"
          nilai={formatRupiah(hasil.uangDiterima)}
          keterangan={
            hasil.uangDiterima < hasil.jumlahPinjaman
              ? `Setelah dipotong ${formatRupiah(hasil.jumlahPinjaman - hasil.uangDiterima)} di muka`
              : 'Tidak ada potongan di muka'
          }
          tebal
        />
        <Kartu
          judul="Total yang harus dibayar"
          nilai={formatRupiah(hasil.totalPembayaran)}
          keterangan={`Pinjaman ${formatRupiah(hasil.jumlahPinjaman)} + biaya ${formatRupiah(hasil.totalBiaya)}`}
        />
        <Kartu
          judul="Total biaya"
          nilai={`${formatRupiah(hasil.totalBiaya)}`}
          keterangan={`Sama dengan ${formatPersen(hasil.persenBiaya, 1)} dari pinjaman`}
        />
        <Kartu
          judul="Setara per tahun (bunga sederhana)"
          nilai={`${formatPersen(hasil.setaraTahunanSederhana, 1)} / tahun`}
          keterangan="Jika pinjaman ini berdiri setahun dengan biaya yang sama"
        />
        <Kartu
          judul="Bunga efektif jika dicicil"
          nilai={`${formatPersen(hasil.bungaEfektifBerkala, 1)} / tahun`}
          keterangan="Karena pokok berkurang tiap cicilan, beban bunganya terasa lebih berat dari angka di atas"
        />
        <Kartu
          judul={`Cicilan per ${satuan}`}
          nilai={formatRupiah(hasil.cicilanPerPeriode)}
          keterangan={`${hasil.jumlahPeriode} kali pembayaran`}
        />
          <Kartu
            judul="Bunga + biaya per hari"
            nilai={`${formatRupiah(hasil.biayaPerHari)} (${formatPersen(hasil.persenBiayaPerHari, 3)})`}
            keterangan={`Batas OJK tenor ini: ${formatPersen(kewajaran ? kewajaran.batasHarianPersen : 0, 1)} per hari`}
          />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Cara membaca dua angka di atas
        </h3>
        <p className="text-slate-700 leading-relaxed">
          "Setara per tahun" adalah cara paling mudah membandingkan: kalau
          biaya sebesar ini berlangsung setahun, berapa persen pinjaman
          Anda. "Bunga efektif jika dicicil" lebih dekat ke cara bank
          menghitung: karena cicilan mengurangi pokok sedikit demi sedikit,
          bunga yang Anda tanggung terhadap uang yang benar-benar Anda
          pegang jadi lebih tinggi. Banyak pinjol juga meminta pelunasan
          sekaligus di akhir, bukan dicicil — cek perjanjian Anda untuk
          tahu pola pembayarannya yang sebenarnya.
        </p>
      </div>

      {rasio && (
        <div
          className={
            rasio.melebihi
              ? 'rounded-2xl border-2 border-amber-300 bg-amber-50 p-5'
              : 'rounded-2xl border-2 border-teal-300 bg-teal-50 p-5'
          }
        >
          <h3 className="text-xl font-bold text-slate-900 mb-1">
            Cicilan vs penghasilan
          </h3>
          <p className="text-lg text-slate-800">
            Cicilan per {satuan} adalah{' '}
            <strong>{formatPersen(rasio.persen, 1)}</strong> dari penghasilan
            bulanan Anda.
          </p>
          {rasio.melebihi && (
            <p className="mt-2 text-amber-900">
              Ini lewat batas {formatPersen(batasRasioCicilan.persenAman, 0)} yang biasanya
              dianjurkan. Kalau dipaksa, kebutuhan penting lain bisa terganggu.
              Tidak apa-apa menunda dulu.
            </p>
          )}
        </div>
      )}

      <PesanPenyemangat />

      <div className="rounded-2xl border-2 border-slate-300 bg-slate-50 p-5">
        <p className="text-slate-800 leading-relaxed">
          <strong className="text-slate-900">Disclaimer:</strong> Alat ini
          hanya simulasi edukasi, bukan nasihat keuangan atau hukum, dan
          bukan afiliasi OJK atau perusahaan pinjaman mana pun. Hasil bisa
          berbeda dari perhitungan penyedia. Batas OJK dapat berubah —
          cocokkan dengan perjanjian dan informasi OJK terbaru melalui{' '}
          <a
            href={sumber.sipasti}
            target="_blank"
            rel="noreferrer noopener"
            className="font-semibold text-teal-700 underline"
          >
            sipasti.ojk.go.id
          </a>.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          Simulasi telat bayar
          <span className="block text-base font-normal text-slate-600 mt-1">
            Kalau telat, berlaku denda {formatPersen(dendaPerHariPersen, 2)}{' '}
            dari pinjaman per hari.
          </span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Tabel dampak denda bila telat 7, 14, dan 30 hari
            </caption>
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Telat</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Denda</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Total bayar</th>
                <th scope="col" className="py-2 font-semibold text-slate-700">Total biaya</th>
              </tr>
            </thead>
            <tbody>
              {telat.map((t) => (
                <tr key={t.hariTelat} className="border-b border-slate-200">
                  <td className="py-2.5 pr-4 font-bold text-slate-900">{t.hariTelat} hari</td>
                  <td className="py-2.5 pr-4 text-slate-800">{formatRupiah(t.totalDenda)}</td>
                  <td className="py-2.5 pr-4 text-slate-800">{formatRupiah(t.totalPembayaran)}</td>
                  <td className="py-2.5 text-slate-800">
                    {formatRupiah(t.totalBiayaDenganDenda)}{' '}
                    <span className="text-slate-500">
                      ({formatPersen(t.persenBiayaDenganDenda, 0)})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8">
        <button
          type="button"
          aria-expanded={bukaJadwal}
          onClick={() => setBukaJadwal((b) => !b)}
          className="flex w-full items-center justify-between text-left text-xl font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-100 rounded-xl"
        >
          Jadwal pembayaran
          <span className="text-teal-700 text-base font-semibold">
            {bukaJadwal ? 'Sembunyikan' : 'Tampilkan'}
          </span>
        </button>
        {bukaJadwal && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Jadwal pembayaran per periode
              </caption>
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Periode</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Cicilan</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-700">Bunga</th>
                  <th scope="col" className="py-2 font-semibold text-slate-700">Sisa pokok</th>
                </tr>
              </thead>
              <tbody>
                {hasil.jadwal.map((b) => (
                  <tr key={b.periode} className="border-b border-slate-100">
                    <td className="py-2 pr-4 text-slate-900">{b.periode}</td>
                    <td className="py-2 pr-4 text-slate-800">{formatRupiah(b.cicilan)}</td>
                    <td className="py-2 pr-4 text-slate-800">{formatRupiah(b.bunga)}</td>
                    <td className="py-2 text-slate-800">{formatRupiah(b.sisaPokok)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function Kartu({
  judul,
  nilai,
  keterangan,
  tebal,
}: {
  judul: string;
  nilai: string;
  keterangan: string;
  tebal?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        tebal
          ? 'border-teal-300 bg-teal-50'
          : 'border-slate-200 bg-white shadow-sm'
      }`}
    >
      <p className="text-base font-semibold text-slate-600 mb-1">{judul}</p>
      <p
        className={`text-2xl font-bold text-slate-900 ${
          tebal ? 'text-teal-900' : ''
        }`}
      >
        {nilai}
      </p>
      <p className="text-sm text-slate-600 mt-1">{keterangan}</p>
    </div>
  );
}
