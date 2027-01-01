/**
 * 30 pesan penyemangat orisinal. Nada: tenang, hangat, tidak
 * menghakimi, realistis, tanpa toxic positivity, selaras nilai
 * kesabaran dan ikhtiar.
 */
export const pesanPenyemangat: string[] = [
  'Meminta bantuan itu berani, bukan lemah. Anda sudah melakukan langkah yang benar dengan mencari informasi dulu.',
  'Nilai Anda bukan ditentukan oleh jumlah utang. Anda tetap utuh, tetap berharga.',
  'Satu langkah kecil hari ini tetap lebih maju daripada tidak melangkah sama sekali.',
  'Sabar bukan berarti diam. Sabar berarti terus bergerak pelan tanpa panik.',
  'Masalah keuangan itu tentang angka, bukan tentang harga diri Anda. Angka bisa dihitung, diatur, dan diselesaikan pelan-pelan.',
  'Tidak apa-apa menunda keinginan hari ini agar besok lebih lega. Itu bukan kemunduran, itu strategi.',
  'Anda tidak terlambat. Banyak orang baru mulai berbenah setelah keadaan lebih sulit dari sekarang.',
  'Berhenti meminjam untuk menutup pinjaman lama bukan kalah. Itu cara melindungi diri dari lingkaran yang makin dalam.',
  'Ikhlas mengakui kesalahan itu langkah pertama yang paling berat sekaligus paling berharga.',
  'Setiap rupiah yang Anda selamatkan hari ini adalah napas kecil untuk hari esok.',
  'Anda tidak sendiri. Banyak orang melalui hal yang sama dan berhasil keluar, pelan tapi pasti.',
  'Cemas itu wajar. Tapi cemas tidak menentukan akhir cerita Anda; tindakan kecil yang menentukan.',
  'Berpihak pada diri sendiri berarti berhenti menyalahkan diri, lalu mulai menghitung dan mengatur.',
  'Utang adalah situasi, bukan identitas. Situasi bisa berubah.',
  'Kalau hari ini terasa berat, cukup selesaikan satu hal: satu telepon, satu catatan, satu pembicaraan jujur.',
  'Menolak tawaran pinjaman yang tidak jelas biayanya adalah kemenangan, sekecil apa pun rasanya.',
  'Anggap ini musim yang sedang sulit. Musim selalu berganti, dan Anda sedang bersiap menghadapinya.',
  'Kesabaran Anda hari ini adalah bentuk ikhtiar. Tidak usaha yang sia-sia.',
  'Tidak semua orang berangkat dari kondisi yang sama. Membandingkan diri dengan orang lain hanya menyita tenaga Anda.',
  'Menghadapi penagih dengan tetap tenang bukan berarti Anda lemah; itu tanda Anda mengendalikan situasi.',
  'Anak-anak butuh orang tua yang hadir, bukan barang yang baru. Pilihan yang berat hari ini bisa jadi berkah nanti.',
  'Catatan kecil tentang pemasukan dan pengeluaran bukan hal sepele. Itu peta untuk keluar dari kebuntuan.',
  'Anda berhak mendapat penjelasan biaya yang jelas sebelum menandatangani apa pun. Bertanya itu hak Anda.',
  'Melewatkan gaya hidup sebentar demi ketenangan panjang adalah perhitungan yang cerdas.',
  'Tetap hidup sederhana sementara itu bukan aib. Itu cara banyak orang bangkit kembali.',
  'Yang penting bukan seberapa cepat Anda keluar dari masalah, tapi bahwa arahnya sekarang ke depan.',
  'Pelan-pelan saja. Yang penting konsisten. Air menetes juga bisa mengukir batu.',
  'Bercerita kepada orang yang Anda percaya bisa meringankan separuh beban. Coba mulai dari satu orang.',
  'Hari yang sulit tidak membuat Anda gagal. Gagal adalah saat Anda berhenti mencoba, dan Anda belum berhenti.',
  'Doakan, berikhtiar, lalu beri diri Anda ruang untuk istirahat. Anda tidak harus menyelesaikan semuanya hari ini.',
];

/** Ambil satu pesan acak (berbeda dari pesan terakhir bila bisa). */
export function ambilPesanAcak(terakhir?: string): string {
  if (pesanPenyemangat.length === 0) return '';
  for (let i = 0; i < 5; i++) {
    const p = pesanPenyemangat[Math.floor(Math.random() * pesanPenyemangat.length)];
    if (p !== terakhir) return p;
  }
  return pesanPenyemangat[0];
}
