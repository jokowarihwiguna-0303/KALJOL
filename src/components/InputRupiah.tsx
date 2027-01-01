import { parseRupiah, ubahKeTeksRupiah } from '@/lib/format';

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (teks: string) => void;
  bantuan?: string;
}

/**
 * Input angka Rupiah yang menampilkan pemisah titik otomatis
 * (mis. 1.000.000) saat pengguna mengetik, tanpa mengubah nilai
 * yang dipakai perhitungan.
 */
export default function InputRupiah({ id, label, value, onChange, bantuan }: Props) {
  const idBantuan = `${id}-bantuan`;
  const tampil =
    value === '' ? '' : ubahKeTeksRupiah(parseRupiah(value));

  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold text-slate-800 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <span className="absolute inset-y-0 left-4 flex items-center text-lg text-slate-500">
          Rp
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="0"
          className="w-full rounded-xl border-2 border-slate-300 bg-white pl-12 pr-4 py-3 text-lg text-slate-900 shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-100 focus:border-teal-500 transition"
          value={tampil}
          aria-describedby={bantuan ? idBantuan : undefined}
          onChange={(e) => {
            const angka = e.target.value.replace(/[^\d]/g, '');
            onChange(angka);
          }}
        />
      </div>
      {bantuan && (
        <p id={idBantuan} className="text-sm text-slate-600 mt-1">
          {bantuan}
        </p>
      )}
    </div>
  );
}
