import type { UsahaTopic } from './types';

/**
 * Topik yang langkahnya sama di semua jenis usaha. Yang berbeda hanya kata dan
 * gambarnya, jadi cukup diubah di sini bila aplikasinya berubah.
 */
export const daftar = (kata: string, jenis: string, tip?: string): UsahaTopic => ({
  id: 'daftar',
  title: `Daftar dan pilih ${jenis}`,
  who: 'Pemilik',
  steps: [
    'Buka aplikasi, lalu ketuk **Daftar gratis 14 hari**.',
    'Isi nama dan email, ketuk **Kirim kode verifikasi**, lalu masukkan kode dari email.',
    'Isi nomor WhatsApp, kata sandi, dan nama bisnis.',
    `Di **Jenis Bisnis**, ketik "${kata}" lalu pilih **${jenis}**.`,
    'Ketuk **Daftarkan Bisnis**.',
  ],
  tip: tip ?? 'Jenis Bisnis menentukan menu dan isian yang muncul, jadi pilih yang paling dekat dengan usaha Anda.',
  shots: [{ file: 'daftar', alt: `Pilihan jenis usaha dengan kata cari ${kata}` }],
});

export const barang = (o: { title: string; menu?: string; tab?: string; layar?: string; contoh: string; langkah?: string[]; tip?: string }): UsahaTopic => ({
  id: 'barang',
  title: o.title,
  who: 'Pemilik',
  steps: [
    o.menu ? `Buka **Lainnya › ${o.menu}**, lalu ketuk **Produk** di kanan atas.` : `Buka **${o.tab ?? 'Produk'}** di menu bawah, lalu ketuk tombol **Produk** di kanan atas.`,
    `Isi nama dan harga jual, misalnya ${o.contoh}.`,
    ...(o.langkah ?? []),
    `Ketuk **Tambah Produk**. Barangnya langsung muncul di ${o.layar ?? 'Kasir'}.`,
  ],
  tip: o.tip ?? 'Isi juga **Harga Modal** supaya laba di laporan tepat. Boleh menyusul.',
  shots: [{ file: 'produk', alt: `Formulir Tambah Produk berisi ${o.contoh}` }],
});

export const karyawan = (peran: string, tip = 'Kasir tidak bisa melihat laporan laba, kecuali Anda memberi izinnya.'): UsahaTopic => ({
  id: 'karyawan',
  title: 'Tambahkan karyawan',
  who: 'Pemilik',
  intro: 'Lewati bagian ini bila Anda berjualan sendiri.',
  steps: [
    'Buka **Lainnya › Tim**, lalu ketuk tombol tambah di samping kotak cari.',
    'Isi nama, pilih peran, lalu isi PIN 4 angka dan kata sandi.',
    peran,
    'Setelah disimpan, username-nya dibuat otomatis. Salin dan berikan ke karyawannya.',
  ],
  tip,
  shots: [{ file: 'umum/tim', alt: 'Daftar karyawan beserta perannya' }],
});

export const qris = (): UsahaTopic => ({
  id: 'qris',
  title: 'Pasang QRIS toko',
  who: 'Pemilik',
  steps: [
    'Buka **Lainnya › Pengaturan › Penjualan › Transaksi & Pembayaran**.',
    'Nyalakan **Terima Pembayaran QRIS**.',
    'Ketuk **Unggah QRIS**, lalu pilih foto QRIS toko yang tajam dan tidak terpotong.',
    'Pastikan **QR bernominal otomatis** menyala, lalu ketuk **Simpan Perubahan**.',
  ],
  tip: 'Dengan QR bernominal otomatis, pelanggan tinggal memindai tanpa mengetik angka. Coba pindai sekali sebelum dipakai.',
  shots: [{ file: 'umum/qris', alt: 'Pengaturan QRIS dengan tombol Unggah QRIS' }],
});

/** Sebutan buka dan tutup kasir berbeda di beberapa jenis usaha. */
type Istilah = { judulBuka: string; judulTutup: string; buka: string; tutup: string; tombol: string; siap: string; foto: string; fotoTutup: string; dariBeranda: boolean };
const KASIR: Istilah = { judulBuka: 'Buka kasir', judulTutup: 'Tutup kasir', buka: 'Buka Kasir', tutup: 'Tutup Kasir', tombol: 'Shift', siap: 'Persiapan Kasir', foto: 'umum/buka-kasir', fotoTutup: 'umum/tutup-kasir', dariBeranda: true };
export const LOKET: Istilah = { judulBuka: 'Buka loket', judulTutup: 'Tutup loket', buka: 'Buka Loket', tutup: 'Tutup Loket', tombol: 'Loket', siap: 'Persiapan Loket', foto: 'gym/loket', fotoTutup: 'gym/tutup', dariBeranda: true };
export const JAGA: Istilah = { judulBuka: 'Mulai jaga', judulTutup: 'Selesai jaga', buka: 'Mulai Jaga', tutup: 'Selesai Jaga', tombol: 'Jaga', siap: 'Persiapan Jaga', foto: 'rental-mobil/jaga', fotoTutup: 'rental-mobil/tutup', dariBeranda: false };

export const bukaKasir = (tip?: string, i: Istilah = KASIR): UsahaTopic => ({
  id: 'buka-kasir',
  title: i.judulBuka,
  who: 'Kasir',
  steps: [
    i.dariBeranda ? `Ketuk **${i.buka}** di Beranda.` : `Terima uang seperti biasa. Untuk yang pertama hari itu, aplikasi menampilkan **${i.siap}**.`,
    'Isi **Modal Awal**, yaitu uang yang sudah ada di laci. Kosongkan bila laci kosong.',
    `Ketuk **${i.buka}**. Bila diminta, masukkan PIN Anda.`,
  ],
  tip,
  shots: [{ file: i.foto, alt: `Panel ${i.siap} dengan isian Modal Awal` }],
});

export const tutupKasir = (tip?: string, i: Istilah = KASIR): UsahaTopic => ({
  id: 'tutup-kasir',
  title: i.judulTutup,
  who: 'Kasir',
  steps: [
    `Ketuk **${i.tombol}** di kanan atas, lalu **${i.tutup}**.`,
    'Hitung semua uang di laci, termasuk modal awal, lalu masukkan jumlahnya.',
    'Lihat hasilnya: kas sesuai, kurang, atau lebih.',
    `Ketuk **${i.tutup}**, lalu konfirmasi.`,
  ],
  tip,
  shots: [{ file: i.fotoTutup, alt: `Layar ${i.tutup} dengan uang di laci sesuai` }],
});

/** Pelanggan membayar belakangan. Dipakai toko dan katering. */
export const langkahPelunasan = [
  'Buka **Riwayat**, lalu pilih **Belum Lunas**. Ketuk nota pelanggannya.',
  'Ketuk **Terima Pembayaran**, pilih cara bayar dan jumlahnya, lalu selesaikan.',
];

export const laporan = (tambahan: string[] = []): UsahaTopic => ({
  id: 'laporan',
  title: 'Cek penjualan hari ini',
  who: 'Pemilik',
  steps: [
    'Buka **Lainnya › Laporan**. Penjualan, jumlah transaksi, dan laba kotor hari ini ada di atas.',
    'Buka **Rapor Toko** untuk nilai minggu ini dan saran yang bisa langsung dikerjakan.',
    'Buka **Selisih Kas** bila uang di laci pernah kurang atau lebih.',
    ...tambahan,
  ],
  shots: [{ file: 'umum/laporan', alt: 'Halaman Laporan dengan penjualan hari ini' }],
});

export const hasil = (topic: UsahaTopic) => ({ title: 'Melihat hasil', desc: 'Untuk pemilik, bisa dari HP.', topics: [topic] });

export const masalahUmum = {
  kasirBelumBuka: { q: 'Tidak bisa menerima pembayaran', a: 'Kasirnya belum dibuka. Ketuk **Buka Kasir** di Beranda, isi modal awal, lalu coba lagi.' },
  loketBelumBuka: { q: 'Tidak bisa menerima pembayaran', a: 'Loketnya belum dibuka. Ketuk **Buka Loket** di Beranda, isi modal awal, lalu coba lagi.' },
  tidakMuncul: { q: 'Barang tidak muncul di Kasir', a: 'Pastikan barangnya berstatus **Aktif** di daftar produk, lalu tarik layar Kasir ke bawah untuk memuat ulang.' },
  printer: { q: 'Struk tidak keluar', a: 'Buka **Pengaturan › Struk & Dokumen › Printer Struk**, pilih lagi printernya, lalu coba cetak. Pengaturan printer berlaku per perangkat.' },
};
