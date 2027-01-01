import Kalkulator from '@/components/Kalkulator';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
          <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
            Gratis &bull; Tanpa iklan &bull; Data tidak dikirim ke mana pun
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
            Hitung Dulu Sebelum Pinjam
          </h1>
          <p className="text-lg text-slate-600 mt-2 leading-relaxed">
            Lihat biaya sebenarnya dari pinjaman online sebelum Anda
            memutuskan. Tenang saja — tidak ada data yang disimpan, semuanya
            dihitung di perangkat Anda.
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
        <Kalkulator />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-3xl mx-auto px-4 py-6 text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-800 mb-1">Disclaimer</p>
          <p>
            Alat ini hanya simulasi edukasi, bukan nasihat keuangan atau hukum,
            dan bukan afiliasi OJK atau perusahaan pinjaman mana pun. Hasil
            bisa berbeda dari perhitungan penyedia. Batas OJK dapat berubah —
            cocokkan dengan perjanjian dan informasi OJK terbaru.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
