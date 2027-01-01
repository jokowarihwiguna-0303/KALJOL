# Project memory

## Product intent & audience

- Situs statis "Hitung Dulu Sebelum Pinjam": kalkulator biaya pinjaman online (pinjol) untuk masyarakat Indonesia; gratis, open source (MIT), tanpa iklan, tanpa backend/login/database/cookie pelacak/analytics — semua di browser, tidak ada data pengguna yang dikirim atau disimpan.
- Tujuan: menunjukkan biaya sebenarnya SEBELUM meminjam dan membantu yang sudah terjerat memahami posisinya.
- Audiens: masyarakat awam Indonesia; bahasa Indonesia sederhana.

## Brand personality & voice

- Tenang, hangat, tidak menghakimi, tidak menakut-nakuti; empatik tanpa toxic positivity (mis. "meminta bantuan itu berani", "nilai dirimu bukan utangmu").
- Penjelasan teknis (mis. bunga efektif) diberi keterangan bahasa awam; peringatan rasio cicilan bersifat lembut, bukan alarm.

## Visual design & UX direction

- Mobile-first, ringan, kontras tinggi, font besar; palet teal hangat yang menenangkan.
- Form aksesibel: label lengkap, navigasi keyboard, nilai awal 0/placeholder "0" pada kolom opsional (admin, denda).
- Input Rupiah diformat otomatis dengan pemisah titik (1.000.000) saat mengetik; nilai hitung tersimpan sebagai number, terpisah dari teks tampilan.
- Kolom persen/desimal (bunga, denda): type="text" dengan inputMode="decimal", tanpa format ribuan.
- Semua angka, termasuk batas OJK, ditampilkan dalam format Indonesia (koma desimal: "0,3% per hari").
- Hasil: angka berformat Rupiah, jadwal pembayaran dalam panel bisa dibuka-tutup, kotak penjelasan/catatan kontekstual.
- Disclaimer wajib di footer dan area hasil.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind (JSX, lucide-react); vitest untuk unit test (27 lulus, build terverifikasi).
- Semua batas OJK terpusat di `src/config/aturan.js` dengan tanggal pembaruan + catatan "Angka dapat berubah, cocokkan dengan ojk.go.id": batasHarianTenorPendek 0.3 (tenor ≤ 6 bulan), batasHarianTenorPanjang 0.2 (tenor > 6 bulan), batasTotalPersenPokok 100; batas harian dipilih otomatis sesuai tenor.
- Satu fungsi parse angka untuk semua input: kolom persen menerima koma maupun titik sebagai desimal ("0,3" = "0.3" = 0.3, koma tidak pernah dibuang); pemisah ribuan (titik) hanya untuk kolom Rupiah. Ada unit test parser ("0,3", "0.3", "1.000.000", "1000000").
- Logika perhitungan dipisah dari UI; biaya admin dibagi rata ke tiap periode pada jadwal.
- Rumus terverifikasi test: biaya bunga = pinjaman × (bunga%/100) × tenor hari; total bayar = pinjaman + biaya bunga + admin; cicilan/hari = total bayar / tenor hari. Potongan di muka mengurangi uang diterima dan biaya bunga dihitung dari pokok (uji: 1 juta, potongan 100 ribu → diterima 900 ribu, biaya 90 ribu, total 1,09 juta).
- Bunga ditampilkan sebagai dua angka: "Setara per tahun (bunga sederhana)" dan "Bunga efektif jika dicicil per hari" dengan penjelasan bahasa awam.
- Fitur lengkap: kalkulator (tenor hari/bulan, bunga per hari/per bulan/total, admin, potongan, denda/hari → uang diterima, total bayar, total biaya Rp+%, cicilan, jadwal), Cek Kewajaran vs batas OJK, Simulasi Telat 7/14/30 hari, Rasio Cicilan (peringatan lembut >30%), Daftar Periksa (5 butir), Halaman Bantuan (OJK 157, WA, sipasti.ojk.go.id, langkah jika diteror penagih), 30 Kata Penyemangat acak, Disclaimer.
- Riwayat bug penting: bug desimal koma (0,3 terbaca 3) sudah diperbaiki via parser tunggal; `formatPersen` sempat hilang lalu dipulihkan — hindari regresi serupa.

## Open questions & assumptions

- Asumsi: bunga "per bulan" dimungkinkan selain per hari/total (opsi di form).
- Menunggu arahan pengguna untuk pengembangan berikutnya (mis. README.md berbahasa Indonesia belum dibuat).