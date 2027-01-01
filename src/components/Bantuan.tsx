import { useState } from 'react';
import { RefreshCw, ClipboardCheck, LifeBuoy } from 'lucide-react';
import { ambilPesanAcak, pesanPenyemangat } from '@/config/penyemangat';
import { kontakOjk } from '@/config/aturan';

interface Butir {
  teks: string;
  penjelasan: string;
}

const butir: Butir[] = [
  {
    teks: 'Apakah aplikasinya terdaftar di OJK?',
    penjelasan:
      'Cek daftar resmi di situs OJK atau lewat telepon/WhatsApp 157. Pinjol ilegal tidak tercantum di sana, dan biasanya biayanya jauh lebih kejam.',
  },
  {
    teks: 'Apakah total biaya tertulis jelas?',
    penjelasan:
      'Sebelum mengisi data, pastikan Anda tahu persis: berapa bunga per hari, berapa biaya admin, ada potongan di muka, dan berapa denda kalau telat. Kalau tidak tertulis jelas, anggap itu tanda bahaya.',
  },
  {
    teks: 'Apakah aplikasi meminta akses kontak atau galeri?',
    penjelasan:
      'Pinjol resmi tidak boleh mengakses kontak, galeri, atau SMS Anda. Aplikasi yang memintanya berisiko menyebar data Anda kepada orang lain kalau Anda telat.',
  },
  {
    teks: 'Apakah pinjaman ini benar-benar dibutuhkan, bukan keinginan?',
    penjelasan:
      'Coba jujur pada diri sendiri: kalau ditunda sebulan, apakah masalahnya benar-benar darurat? Biaya pinjol mahal; untuk keinginan, menabung dulu hampir selalu lebih baik.',
  },
  {
    teks: 'Apakah cicilannya masih masuk penghasilan Anda?',
    penjelasan:
      'Patokan yang biasa dianjurkan: seluruh cicilan tidak lebih dari 30% penghasilan bulanan. Lewat itu, kebutuhan penting seperti makan dan transportasi bisa terganggu.',
  },
];

export function DaftarPeriksa() {
  const [tercentang, setTercentang] = useState<boolean[]>(
    () => butir.map(() => false),
  );
  const terisi = tercentang.filter(Boolean).length;

  return (
    <section
      aria-labelledby="judul-periksa"
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8"
    >
      <h2
        id="judul-periksa"
        className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-1"
      >
        <ClipboardCheck className="w-6 h-6 text-teal-600" aria-hidden />
        Daftar Periksa Sebelum Meminjam
      </h2>
      <p className="text-slate-600 mb-5">
        Sebelum mengajukan pinjaman, cek satu per satu. Centang yang sudah
        Anda pastikan.
      </p>
      <ul className="space-y-3">
        {butir.map((b, i) => (
          <li
            key={b.teks}
            className={`rounded-xl border-2 p-4 transition ${
              tercentang[i]
                ? 'border-teal-300 bg-teal-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={tercentang[i]}
                onChange={() =>
                  setTercentang((t) =>
                    t.map((c, j) => (j === i ? !c : c)),
                  )
                }
                className="mt-1 w-5 h-5 accent-teal-600"
              />
              <span>
                <span className="block font-semibold text-slate-900">
                  {b.teks}
                </span>
                <span className="block text-slate-700 mt-0.5">
                  {b.penjelasan}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-slate-700" role="status">
        {terisi === butir.length
          ? 'Semua butir sudah Anda periksa. Kalau semuanya lolos, tetap baca perjanjian sebelum tanda tangan.'
          : `${terisi} dari ${butir.length} butir sudah diperiksa.`}
      </p>
    </section>
  );
}

export function HalamanBantuan() {
  return (
    <section
      aria-labelledby="judul-bantuan"
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8 space-y-6"
    >
      <div>
        <h2
          id="judul-bantuan"
          className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-1"
        >
          <LifeBuoy className="w-6 h-6 text-teal-600" aria-hidden />
          Bantuan & Cara Melapor
        </h2>
        <p className="text-slate-600">
          Kalau Anda ragu dengan sebuah aplikasi pinjaman, atau merasa
          diperlakukan tidak pantas, ada jalan keluarnya.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Cara cek legalitas dan lapor
        </h3>
        <ul className="space-y-2 text-slate-800">
          <li>
            Telepon OJK:{' '}
            <a
              href={`tel:${kontakOjk.telepon}`}
              className="font-bold text-teal-700 underline"
            >
              {kontakOjk.telepon}
            </a>{' '}
            (gratis, dari mana saja)
          </li>
          <li>
            WhatsApp OJK:{' '}
            <a
              href={`https://wa.me/6281157157157`}
              className="font-bold text-teal-700 underline"
            >
              {kontakOjk.whatsapp}
            </a>
          </li>
          <li>
            Situs laporan:{' '}
            <a
              href={kontakOjk.situs}
              target="_blank"
              rel="noreferrer noopener"
              className="font-bold text-teal-700 underline"
            >
              sipasti.ojk.go.id
            </a>
          </li>
        </ul>
        <p className="mt-3 text-slate-700">
          Lewat kanal tersebut Anda bisa menanyakan apakah sebuah aplikasi
          terdaftar, dan melaporkan pinjol ilegal atau penagihan yang tidak
          pantas.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Kalau Anda diteror penagih
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-slate-800">
          <li>
            <strong>Simpan bukti.</strong> Screenshot percakapan, rekam
            panggilan kalau memungkinkan, catat nomor yang menghubungi.
          </li>
          <li>
            <strong>Cabut izin aplikasi.</strong> Di pengaturan ponsel,
            hapus izin kontak, galeri, dan SMS untuk aplikasi pinjol itu.
            Lebih aman lagi, hapus aplikasinya setelah mencatat kewajiban
            Anda.
          </li>
          <li>
            <strong>Lapor.</strong> Kirim bukti ke OJK lewat kanal di atas.
            Penyebaran data pribadi dan pelecehan penagihan adalah
            pelanggaran yang bisa ditindak.
          </li>
          <li>
            <strong>Beri tahu orang terdekat.</strong> Kalau penagih mulai
            menghubungi keluarga atau rekan, jelaskan dulu ke mereka. Anda
            tidak perlu menghadapinya sendirian.
          </li>
        </ol>
      </div>

      <PesanPenyemangat />
    </section>
  );
}

export function PesanPenyemangat() {
  const [pesan, setPesan] = useState(() =>
    ambilPesanAcak(pesanPenyemangat[0]),
  );

  return (
    <div className="rounded-2xl border-2 border-teal-300 bg-teal-50 p-5">
      <h3 className="text-lg font-bold text-teal-900 mb-2">
        Satu pesan untuk Anda
      </h3>
      <p className="text-lg text-teal-900 leading-relaxed" role="status">
        {pesan}
      </p>
      <button
        type="button"
        onClick={() => setPesan((p) => ambilPesanAcak(p))}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 font-bold text-white hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-200 transition"
      >
        <RefreshCw className="w-4 h-4" aria-hidden />
        Pesan lain
      </button>
    </div>
  );
}
