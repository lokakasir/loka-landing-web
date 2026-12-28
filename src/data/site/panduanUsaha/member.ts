import type { UsahaGuide } from './types';
import { barang, bukaKasir, daftar, hasil, JAGA, karyawan, laporan, LOKET, masalahUmum, qris, tutupKasir } from './umum';

const versi = { appVersion: '1.72.0', updated: '28 Desember 2026' };

export const gym: UsahaGuide = {
  slug: 'gym',
  name: 'Gym dan Fitness',
  title: 'Cara pakai untuk gym',
  desc: 'Dari orang mendaftar, check-in setiap latihan, sampai diingatkan untuk memperpanjang.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Orang baru datang. Tambah member, pilih paketnya, lalu terima pembayaran.' },
    { who: 'Member', what: 'Setiap datang, menunjukkan kartu di HP untuk check-in.' },
    { who: 'Aplikasi', what: 'Masa aktif dan sisa kunjungan dihitung sendiri.' },
    { who: 'Kasir', what: 'Paket hampir habis? Ingatkan lewat WhatsApp, lalu perpanjang.' },
  ],
  flowShot: { file: 'gym/member', alt: 'Halaman Member Gym dengan daftar member aktif', caption: 'Semua urusan member ada di Member Gym.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('gym', 'Gym & Fitness'),
        {
          id: 'paket',
          title: 'Buat paket member',
          who: 'Pemilik',
          steps: [
            'Buka **Member Gym**, geser ke **Paket member**, lalu ketuk **Tambah paket**.',
            'Isi nama dan harganya, misalnya "Member 6 Bulan", Rp1.200.000.',
            'Pilih masa aktifnya: 30, 90, 180, atau 365 hari.',
            'Paketnya dibatasi jumlah datang? Isi **Kuota kunjungan**. Bila tidak, biarkan **Tanpa batas**.',
            'Ketuk **Simpan**. Ulangi untuk paket lainnya.',
          ],
          shots: [{ file: 'gym/paket-baru', alt: 'Formulir Tambah paket Member 6 Bulan' }],
        },
        barang({ title: 'Masukkan minuman dan layanan lain', menu: 'Membership & Produk', layar: 'Penjualan', contoh: '"Handuk Kecil", Rp25.000', tip: 'Tiket harian, sewa handuk, dan minuman dimasukkan di sini.' }),
        {
          id: 'qr-daftar',
          title: 'Pasang QR pendaftaran',
          who: 'Pemilik',
          intro: 'Tidak wajib. Calon member bisa melihat harga dan mendaftar sendiri dari HP.',
          steps: [
            'Di **Member Gym**, ketuk ikon QR di kanan atas.',
            'Ketuk **Simpan / Bagikan**, cetak, lalu tempel di meja depan.',
          ],
          shots: [{ file: 'gym/daftar-online', alt: 'QR Daftar dan Info Harga milik gym' }],
        },
        karyawan('Pilih **Kasir** untuk penjaga loket yang menerima uang.'),
        qris(),
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(undefined, LOKET),
        {
          id: 'member-baru',
          title: 'Daftarkan member baru',
          who: 'Kasir',
          steps: [
            'Di **Member Gym**, ketuk ikon tambah orang di kanan atas.',
            'Isi nama dan nomor WhatsApp, lalu ketuk **Lanjut ke Kasir**.',
            'Ketuk paketnya, lalu ketuk **Bayar**.',
            'Pilih cara bayar dan nominalnya, lalu ketuk **Proses Pembayaran**. Masa aktifnya langsung berjalan.',
          ],
          shots: [
            { file: 'gym/member-baru', alt: 'Formulir Tambah member' },
            { file: 'gym/pilih', alt: 'Paket Member 1 Bulan dipilih untuk Dewi Anggraini' },
          ],
        },
        {
          id: 'kartu',
          title: 'Kirim kartu member',
          who: 'Kasir',
          steps: [
            'Setelah pembayaran berhasil, ketuk **Kartu member**.',
            'Ketuk **Kirim kartu & halaman member** untuk mengirimnya lewat WhatsApp.',
            'Butuh kartu cetak? Pilih **Kartu Fisik**.',
          ],
          shots: [{ file: 'gym/kartu', alt: 'Kartu member berisi QR untuk check-in' }],
        },
        {
          id: 'checkin',
          title: 'Check-in member',
          who: 'Kasir atau member sendiri',
          steps: [
            'Di **Member Gym**, ketuk **Check-in Member**.',
            'Ketuk **Scan**, lalu arahkan kamera ke kartu. Lupa bawa kartu? Ketuk **Cari member**.',
            'Tulisan hijau **Silakan masuk** berarti paketnya masih aktif.',
          ],
          tip: 'Punya HP atau tablet lebih? Buka **Mode Kiosk** dan pasang di pintu supaya member check-in sendiri.',
          shots: [{ file: 'gym/masuk', alt: 'Hasil check-in Silakan masuk untuk Dewi Anggraini' }],
        },
        {
          id: 'perpanjang',
          title: 'Ingatkan dan perpanjang',
          who: 'Kasir',
          steps: [
            'Di **Member Gym**, pilih **Akan habis** untuk melihat siapa yang perlu diingatkan.',
            'Ketuk namanya, lalu ketuk **Ingatkan** untuk mengirim WhatsApp.',
            'Mau lanjut? Ketuk **Jual / perpanjang paket**, lalu terima pembayaran.',
            'Izin tidak latihan? Ketuk **Cuti** supaya masa aktifnya berhenti dulu.',
          ],
          shots: [
            { file: 'gym/habis', alt: 'Daftar member yang akan habis' },
            { file: 'gym/rinci', alt: 'Halaman member dengan tombol perpanjang, ingatkan, dan cuti' },
          ],
        },
        tutupKasir(undefined, LOKET),
      ],
    },
    hasil(laporan(['Buka **Member Gym › Kunjungan** untuk melihat siapa saja yang datang.'])),
  ],
  problems: [
    { q: 'Paket sudah dibayar, tetapi member belum aktif', a: 'Paketnya dijual tanpa nama. Pilih pelanggannya dulu di **Penjualan** sebelum menjual paket, atau selalu mulai dari **Tambah member**.' },
    { q: 'Check-in ditolak', a: 'Masa aktif atau kuota kunjungannya habis. Buka halaman membernya, lalu ketuk **Jual / perpanjang paket**.' },
    masalahUmum.loketBelumBuka,
    masalahUmum.printer,
  ],
};

export const renang: UsahaGuide = {
  slug: 'renang',
  name: 'Les Renang',
  title: 'Cara pakai untuk les renang',
  desc: 'Dari murid mendaftar, jadwal kelas, absen, sampai paket kursusnya diperpanjang.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Murid baru datang. Tambah murid, pilih paketnya, lalu terima pembayaran.' },
    { who: 'Pemilik', what: 'Jadwal kelas dibuat sekaligus untuk beberapa minggu.' },
    { who: 'Kasir', what: 'Absen murid setiap datang. Sisa pertemuannya berkurang sendiri.' },
    { who: 'Kasir', what: 'Paket hampir habis? Ingatkan orang tuanya, lalu perpanjang.' },
  ],
  flowShot: { file: 'renang/murid', alt: 'Halaman Murid Renang dengan daftar murid aktif', caption: 'Murid, kelas, dan absensi ada di Murid Renang.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('renang', 'Les Renang'),
        {
          id: 'paket',
          title: 'Buat paket kursus',
          who: 'Pemilik',
          steps: [
            'Buka **Murid Renang**, geser ke **Paket kursus**, lalu ketuk **Tambah paket**.',
            'Isi nama dan harganya, misalnya "Kursus Grup 8x / Bulan", Rp500.000.',
            'Isi masa aktif dan jumlah pertemuannya, lalu ketuk **Simpan**.',
          ],
          shots: [],
        },
        {
          id: 'kelas',
          title: 'Buat kelas dan jadwalnya',
          who: 'Pemilik',
          intro: 'Lewati bagian ini bila semua lesnya privat.',
          steps: [
            'Di **Murid Renang**, buka **Kelas**, lalu ketuk **Kelola kelas** dan **Kelas baru**.',
            'Isi nama kelas, pelatih, kapasitas, hari, dan jam mulainya, lalu ketuk **Simpan**.',
            'Ketuk **Buat jadwal** di kelas itu, lalu pilih untuk berapa minggu. Tanpa langkah ini, kelasnya belum tampil di jadwal.',
          ],
          shots: [
            { file: 'renang/kelas-baru', alt: 'Formulir Kelas baru untuk hari Selasa dan Kamis pukul 18.00' },
            { file: 'renang/buat-jadwal', alt: 'Panel Buat jadwal untuk 4 minggu' },
          ],
        },
        barang({ title: 'Masukkan tiket dan perlengkapan', menu: 'Kursus & Produk', layar: 'Penjualan', contoh: '"Topi Renang", Rp35.000', tip: 'Tiket masuk, sewa pelampung, dan minuman dimasukkan di sini.' }),
        karyawan('Pilih **Kasir** untuk yang menerima murid dan uang.'),
        qris(),
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari mulai sampai selesai jaga.',
      topics: [
        {
          id: 'murid-baru',
          title: 'Daftarkan murid baru',
          who: 'Kasir',
          steps: [
            'Di **Murid Renang**, ketuk ikon tambah orang di kanan atas.',
            'Isi nama murid dan nomor WhatsApp orang tuanya, lalu ketuk **Lanjut ke Kasir**.',
            'Ketuk paket kursusnya, lalu ketuk **Bayar**.',
            'Pilih cara bayar dan nominalnya, lalu selesaikan pembayarannya.',
          ],
          shots: [
            { file: 'renang/murid-baru', alt: 'Formulir Tambah murid' },
            { file: 'renang/pilih', alt: 'Paket kursus dipilih untuk Keisha Ramadhani' },
          ],
        },
        { ...bukaKasir(undefined, JAGA), shots: [{ file: 'renang/jaga', alt: 'Panel Persiapan Jaga dengan isian Modal Awal' }] },
        {
          id: 'absen',
          title: 'Absen murid',
          who: 'Kasir atau pelatih',
          steps: [
            'Di **Murid Renang**, ketuk **Absen Murid**.',
            'Ketuk **Cari murid**, lalu pilih namanya. Punya kartu? Ketuk **Scan**.',
            'Nama yang sudah hadir tampil di **Absen hari ini**.',
          ],
          shots: [{ file: 'renang/absen', alt: 'Absen Murid dengan satu murid yang sudah hadir' }],
        },
        {
          id: 'jadwal',
          title: 'Lihat jadwal kelas',
          who: 'Kasir atau pelatih',
          steps: [
            'Di **Murid Renang**, buka **Kelas**. Jadwal minggu ini tampil per hari.',
            'Ketuk satu kelas untuk melihat pesertanya.',
          ],
          shots: [{ file: 'renang/kelas', alt: 'Jadwal kelas minggu ini' }],
        },
        {
          id: 'perpanjang',
          title: 'Ingatkan dan perpanjang',
          who: 'Kasir',
          steps: [
            'Di **Murid Renang**, pilih **Akan habis**.',
            'Ketuk namanya, lalu ketuk **Ingatkan** untuk mengirim WhatsApp.',
            'Mau lanjut? Ketuk **Jual / perpanjang paket**, lalu terima pembayaran.',
          ],
          shots: [],
        },
        tutupKasir(undefined, JAGA),
      ],
    },
    hasil(laporan(['Buka **Murid Renang › Rekap Coach** untuk melihat jumlah pertemuan tiap pelatih.'])),
  ],
  problems: [
    { q: 'Kelas tidak muncul di jadwal', a: 'Jadwalnya belum dibuat. Buka **Kelas › Kelola kelas**, lalu ketuk **Buat jadwal**.' },
    { q: 'Paket sudah dibayar, tetapi murid belum aktif', a: 'Paketnya dijual tanpa nama. Selalu mulai dari **Tambah murid**, lalu **Lanjut ke Kasir**.' },
    { q: 'Diminta mengisi Modal Awal saat menerima uang', a: 'Itu tanda mulai jaga. Isi uang yang ada di laci, lalu ketuk **Mulai Jaga**. Cukup sekali per giliran.' },
    masalahUmum.printer,
  ],
};
