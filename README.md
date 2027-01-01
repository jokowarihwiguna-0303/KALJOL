# KALJOL – Kalkulator Pinjol

Hitung biaya sebenarnya sebelum meminjam secara online. Gratis, tanpa iklan, tanpa login, dan open source.

**Coba langsung:** https://kalkulator-biaya-pin-cwh8.bolt.host

## Untuk apa?

Banyak orang baru tahu total biaya pinjaman online setelah uang cair. KALJOL membantu Anda melihat angkanya lebih dulu: berapa uang yang benar-benar diterima, total yang harus dibayar, biaya dalam Rupiah dan persen, cicilan, dan dampak jika telat bayar.

## Fitur

- Kalkulator biaya pinjaman (bunga, biaya admin, potongan di muka, denda)
- Cek kewajaran terhadap batas OJK
- Simulasi telat bayar
- Rasio cicilan terhadap penghasilan
- Daftar periksa sebelum meminjam
- Informasi cara cek legalitas dan melapor
- Pesan penyemangat

## Privasi

Semua perhitungan berjalan di browser Anda. Tidak ada data yang disimpan atau dikirim ke server mana pun. Tidak ada iklan dan tidak ada pelacak.

## Menjalankan di komputer sendiri

    npm install
    npm run dev

## Memperbarui aturan OJK

Batas bunga dan biaya disimpan di `src/config/aturan.js`. Aturan dapat berubah, jadi cocokkan selalu dengan situs resmi OJK (ojk.go.id) dan perbarui tanggal serta sumbernya di file tersebut.

## Bantuan resmi

- Cek legalitas dan lapor pinjol ilegal: OJK 157, WhatsApp 081-157-157-157, sipasti.ojk.go.id

## Disclaimer

KALJOL hanya alat simulasi untuk edukasi. Ini bukan nasihat keuangan atau hukum, dan tidak berafiliasi dengan OJK atau perusahaan pinjaman mana pun. Hasil dapat berbeda dari perhitungan penyedia pinjaman. Selalu baca perjanjian pinjaman Anda.

## Berkontribusi

Saran, laporan kesalahan hitung, dan perbaikan sangat diterima. Buka tab Issues untuk melapor, atau kirim Pull Request.

## Lisensi

MIT. Lihat file LICENSE.
