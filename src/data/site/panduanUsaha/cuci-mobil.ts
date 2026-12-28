import type { UsahaGuide } from './types';

export const cuciMobil: UsahaGuide = {
  slug: 'cuci-mobil',
  name: 'Cuci Mobil',
  title: 'Cara pakai untuk cuci mobil',
  desc: 'Dari mobil datang sampai kuncinya diserahkan, termasuk booking lewat link dan pesan kopi dari meja.',
  appVersion: '1.72.0',
  updated: '28 Desember 2026',
  flow: [
    { who: 'CS atau kasir', what: 'Mobil datang. Pilih paket cuci, isi plat nomor, lalu simpan.' },
    { who: 'Pencuci atau CS', what: 'Mobil ada di Antrean Cuci. Ubah tahapnya: dicuci, finishing, siap diambil.' },
    { who: 'Pelanggan', what: 'Sambil menunggu, pesan kopi dari QR di meja. Tagihannya ikut nota cuci.' },
    { who: 'Kasir', what: 'Dapat kabar saat mobil siap diambil. Terima pembayaran, lalu serahkan mobilnya.' },
  ],
  flowShot: { file: 'kabar-masuk', alt: 'Layar Antrean Cuci di tablet kasir dengan kabar mobil baru masuk', caption: 'Kasir langsung dikabari saat CS memasukkan mobil dari HP-nya.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        {
          id: 'daftar',
          title: 'Daftar dan pilih Cuci Mobil',
          who: 'Pemilik',
          steps: [
            'Buka aplikasi, lalu ketuk **Daftar gratis 14 hari**.',
            'Isi nama dan email, ketuk **Kirim kode verifikasi**, lalu masukkan kode dari email.',
            'Isi nomor WhatsApp, kata sandi, dan nama bisnis.',
            'Di **Jenis Bisnis**, ketik "cuci" lalu pilih **Cuci Mobil**.',
            'Ketuk **Daftarkan Bisnis**.',
          ],
          tip: 'Jenis Bisnis menentukan menu yang muncul. Antrean Cuci dan Booking Cuci hanya ada di jenis Cuci Mobil.',
          shots: [{ file: 'daftar', alt: 'Pilihan jenis usaha dengan kata cari cuci' }],
        },
        {
          id: 'layanan',
          title: 'Masukkan paket cuci dan menu kafe',
          who: 'Pemilik',
          steps: [
            'Buka **Lainnya › Layanan & Menu**, lalu ketuk **Produk**.',
            'Pilih **Layanan cuci** untuk paket cuci, atau **Menu kafe** untuk makanan dan minuman.',
            'Isi nama dan harga jual.',
            'Harga mobil kecil dan besar berbeda? Nyalakan **Punya Varian**, atau buat dua paket terpisah.',
            'Ketuk **Tambah Produk**.',
          ],
          tip: 'Pilihan "Layanan cuci" inilah yang membuat kasir ditanya plat nomor dan mobilnya masuk Antrean Cuci.',
          shots: [{ file: 'layanan', alt: 'Formulir Tambah Produk dengan pilihan Layanan cuci atau Menu kafe' }],
        },
        {
          id: 'karyawan',
          title: 'Tambahkan karyawan',
          who: 'Pemilik',
          steps: [
            'Buka **Lainnya › Tim**, lalu ketuk tombol tambah di samping kotak cari.',
            'Isi nama, pilih peran, lalu isi PIN 4 angka dan kata sandi.',
            'Pilih **Kasir** untuk yang menerima uang, dan **Pramusaji / CS** untuk yang menyambut mobil.',
            'Setelah disimpan, username-nya dibuat otomatis. Salin dan berikan ke karyawannya.',
          ],
          tip: 'CS bisa memasukkan mobil dan mengubah tahap cuci dari HP sendiri, tapi tidak bisa menerima pembayaran.',
          shots: [{ file: 'tim', alt: 'Daftar karyawan dengan peran Kasir dan Pramusaji / CS' }],
        },
        {
          id: 'meja',
          title: 'Siapkan meja dan QR-nya',
          who: 'Pemilik',
          intro: 'Lewati bagian ini bila tempat Anda tidak menjual makanan dan minuman.',
          steps: [
            'Buka **Lainnya › Meja**, lalu ketuk tombol **+** untuk menambah meja.',
            'Ketuk titik tiga di meja, lalu pilih **QR Meja**.',
            'Ketuk **Cetak**, lalu tempel di mejanya.',
            'Ingin semua sekaligus? Ketuk titik tiga di kanan atas, lalu **Cetak semua QR**.',
          ],
          shots: [{ file: 'qr-meja', alt: 'QR untuk satu meja dengan tombol Cetak', caption: 'Contoh saja. QR setiap meja berbeda.' }],
        },
        {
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
          shots: [{ file: 'qris', alt: 'Pengaturan QRIS dengan tombol Unggah QRIS' }],
        },
        {
          id: 'jalur',
          title: 'Buka booking lewat link',
          who: 'Pemilik',
          intro: 'Satu jalur berarti satu mobil yang bisa dicuci pada jam yang sama.',
          steps: [
            'Buka **Lainnya › Kelola Toko › Jalur Cuci**, lalu ketuk **Tambah Jalur**.',
            'Isi nama jalur, jam buka, jam tutup, dan lama mencuci satu mobil. Ketuk **Simpan**.',
            'Ketuk ikon rantai di kanan atas untuk membuka **Link booking online**.',
            'Isi nomor WhatsApp toko, nyalakan **Aktifkan**, lalu ketuk **Bagikan** atau **Salin link**.',
          ],
          tip: 'Pasang link ini di bio Instagram atau status WhatsApp. Pelanggan membayar di tempat, tidak ada uang muka.',
          shots: [
            { file: 'jalur', alt: 'Formulir Tambah Jalur dengan jam buka dan waktu per mobil' },
          ],
        },
        {
          id: 'printer',
          title: 'Atur printer dan slip cuci',
          who: 'Pemilik atau kasir',
          steps: [
            'Di tablet kasir, buka **Pengaturan › Struk & Dokumen**.',
            'Ketuk **Printer Struk**, lalu pilih printernya dan coba cetak.',
            'Nyalakan **Cetak Slip Cuci & Dapur** supaya slip keluar saat mobil disimpan di tablet ini.',
            'Nyalakan **Cetak Slip Mobil dari CS** supaya slip juga keluar saat CS menyimpan mobil dari HP-nya.',
          ],
          tip: 'Plat nomor dicetak besar di slip, jadi bisa diselipkan di kaca mobil.',
          shots: [{ file: 'slip', alt: 'Pengaturan printer dan cetak slip cuci' }],
        },
      ],
    },
    {
      title: 'Setiap hari di kasir',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        {
          id: 'buka-kasir',
          title: 'Buka kasir',
          who: 'Kasir',
          steps: [
            'Ketuk **Buka Kasir** di Beranda.',
            'Isi **Modal Awal**, yaitu uang yang sudah ada di laci. Kosongkan bila laci kosong.',
            'Ketuk **Buka Kasir**, lalu masukkan PIN Anda.',
          ],
          tip: 'Buka kasir lebih dulu setiap pagi. Mobil yang dimasukkan CS dari HP masuk ke kasir yang sedang buka.',
          shots: [{ file: 'buka-kasir', alt: 'Panel Persiapan Kasir dengan isian Modal Awal' }],
        },
        {
          id: 'mobil-datang',
          title: 'Mobil datang tanpa booking',
          who: 'Kasir atau CS',
          steps: [
            'Buka **Kasir**, lalu ketuk paket cucinya.',
            'Pelanggan menunggu di meja? Ketuk **Pilih meja**.',
            'Ketuk **Simpan Pesanan**, lalu isi **Plat Nomor**. Jenis mobil, barang di mobil, dan kondisi sebelum dicuci boleh dikosongkan.',
            'Ketuk **Selesai**, lalu **Simpan Pesanan** sekali lagi. Mobil masuk Antrean Cuci.',
          ],
          tip: 'Catat barang dan baret yang sudah ada sebelum dicuci. Catatannya tampil di kartu antrean dan di struk.',
          shots: [
            { file: 'kasir', alt: 'Layar Kasir di tablet dengan paket cuci di keranjang dan Meja 4 terpilih' },
            { file: 'plat', alt: 'Isian plat nomor, jenis mobil, barang di mobil, dan kondisi sebelum dicuci' },
          ],
        },
        {
          id: 'booking',
          title: 'Mobil yang sudah booking',
          who: 'Kasir atau CS',
          steps: [
            'Buka **Booking Cuci**, lalu ketuk nama pelanggannya.',
            'Ketuk **Mobil Datang** saat mobilnya tiba.',
            'Cocokkan plat nomornya. Tambahkan barang di mobil, kondisi, dan meja bila perlu.',
            'Ketuk **Masukkan ke Antrean**. Notanya dibuat otomatis.',
          ],
          tip: 'Di rincian booking ada juga **Ubah jadwal**, **Ingatkan via WA**, dan **Batalkan Pemesanan**.',
          shots: [
            { file: 'booking', alt: 'Kalender Booking Cuci dengan dua jalur' },
            { file: 'mobil-datang', alt: 'Panel Mobil Datang dengan plat nomor dari booking' },
          ],
        },
        {
          id: 'antrean',
          title: 'Jalankan Antrean Cuci',
          who: 'Kasir atau CS',
          intro: 'Setiap mobil punya satu tombol untuk maju ke tahap berikutnya.',
          steps: [
            'Mobil baru berstatus **Menunggu antrean**. Ketuk **Mulai cuci** saat mulai dikerjakan.',
            'Ketuk **Lanjut finishing** saat masuk tahap pengeringan dan lap.',
            'Ketuk **Tandai siap diambil** saat selesai. Kasir langsung dikabari beserta tagihannya.',
            'Ketuk **Selesai, serahkan mobil** saat kuncinya diberikan.',
          ],
          tip: 'Antrean panjang? Cari dengan plat nomor, nama, atau jenis mobil.',
          shots: [{ file: 'antrean', alt: 'Antrean Cuci berisi mobil di beberapa tahap' }],
        },
        {
          id: 'kopi',
          title: 'Pesanan kopi dari meja',
          who: 'Kasir',
          steps: [
            'Pelanggan memindai QR di meja, memilih menu, lalu mengetuk **Kirim pesanan**.',
            'Di kasir muncul **Pesanan pembeli masuk**. Ketuk, periksa, lalu ketuk **Terima**.',
            'Kalau meja itu sudah dipakai mobil yang sedang dicuci, kopinya masuk ke nota yang sama.',
          ],
          shots: [
            { file: 'pesan-meja', alt: 'Halaman pesan di HP pelanggan dengan Kopi Susu' },
            { file: 'terima', alt: 'Pesanan pembeli dari Meja 4 dengan tombol Tolak dan Terima' },
            { file: 'satu-nota', alt: 'Nota Meja 4 berisi cuci mobil dan kopi susu', caption: 'Cuci dan kopi jadi satu tagihan.' },
          ],
        },
        {
          id: 'bayar',
          title: 'Terima pembayaran dan serahkan mobil',
          who: 'Kasir',
          steps: [
            'Ketuk **Selesai, serahkan mobil** di Antrean Cuci. Kalau belum dibayar, aplikasi mengingatkan. Ketuk **Bayar dulu**.',
            'Pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
            'Ketuk **Proses Pembayaran**. Kembaliannya sudah dihitung.',
            'Cetak atau kirim struknya. Mobil langsung tercatat sudah diserahkan.',
          ],
          tip: 'Pelanggan langganan mau bayar belakangan? Pakai **Konfirmasi Kasbon** di layar bayar, supaya utangnya tercatat atas namanya.',
          shots: [
            { file: 'belum-bayar', alt: 'Pengingat Mobil ini belum dibayar dengan tombol Bayar dulu' },
            { file: 'bayar', alt: 'Layar Pembayaran tunai dengan kembalian' },
          ],
        },
        {
          id: 'tutup-kasir',
          title: 'Tutup kasir',
          who: 'Kasir',
          steps: [
            'Ketuk **Shift**, lalu **Tutup Kasir**.',
            'Hitung semua uang di laci, termasuk modal awal, lalu masukkan jumlahnya.',
            'Lihat hasilnya: kas sesuai, kurang, atau lebih.',
            'Ketuk **Tutup Kasir**, lalu konfirmasi.',
          ],
          shots: [{ file: 'tutup-kasir', alt: 'Layar Tutup Kasir dengan uang di laci sesuai' }],
        },
      ],
    },
    {
      title: 'CS pakai HP sendiri',
      desc: 'Menyambut mobil di depan, tanpa antre ke tablet kasir.',
      topics: [
        {
          id: 'cs-masuk',
          title: 'Masuk pertama kali',
          who: 'CS',
          steps: [
            'Pasang Loka Kasir di HP, lalu ketuk **Masuk**.',
            'Isi username dan kata sandi dari pemilik.',
            'Pilih terminal yang sama dengan tablet kasir, lalu ketuk **Hubungkan**.',
          ],
          tip: 'CS tidak perlu membuka kasir. Yang penting, kasir di tablet sudah buka.',
          shots: [],
        },
        {
          id: 'cs-mobil',
          title: 'Masukkan mobil dari HP',
          who: 'CS',
          steps: [
            'Buka **Kasir**, ketuk paket cucinya, lalu **Lanjutkan**.',
            'Isi plat nomor dan keterangan mobilnya.',
            'Ketuk **Simpan Pesanan**. Tablet kasir berbunyi dan menampilkan plat serta tagihannya.',
          ],
          shots: [
            { file: 'cs-pilih', alt: 'Paket Cuci Mobil + Wax terpilih di HP CS' },
            { file: 'cs-plat', alt: 'Isian plat nomor di HP CS' },
          ],
        },
        {
          id: 'cs-antrean',
          title: 'Ubah tahap cuci dari HP',
          who: 'CS',
          steps: [
            'Buka **Antrean** di menu bawah.',
            'Ketuk tombol di kartu mobil setiap kali tahapnya berganti.',
            'Begitu ditandai siap diambil, kasir langsung dapat kabar beserta tagihannya.',
          ],
          shots: [
            { file: 'kabar-siap', alt: 'Kabar B 1902 KZT siap diambil, Rp85.000 belum dibayar' },
            { file: 'cs-antrean', alt: 'Antrean cuci di HP CS' },
          ],
        },
      ],
    },
    {
      title: 'Dari sisi pelanggan',
      desc: 'Yang dilihat pelanggan saat membuka link booking.',
      topics: [
        {
          id: 'pelanggan-booking',
          title: 'Booking jam cuci',
          who: 'Pelanggan',
          steps: [
            'Buka link booking, lalu pilih paket cuci, tanggal, dan jam yang masih kosong.',
            'Isi plat nomor, nama, dan nomor WhatsApp, lalu ketuk **Booking sekarang**.',
            'Simpan halaman terakhirnya. Dari situ jadwal bisa dilihat atau diubah.',
          ],
          shots: [
            { file: 'web-jam', alt: 'Halaman booking dengan pilihan paket, tanggal, dan jam' },
            { file: 'web-tercatat', alt: 'Halaman Booking tercatat dengan nomor booking' },
          ],
        },
      ],
    },
    {
      title: 'Melihat hasil',
      desc: 'Untuk pemilik, bisa dari HP.',
      topics: [
        {
          id: 'laporan',
          title: 'Cek penjualan hari ini',
          who: 'Pemilik',
          steps: [
            'Buka **Lainnya › Laporan**. Penjualan, jumlah transaksi, dan laba kotor hari ini ada di atas.',
            'Buka **Rapor Toko** untuk nilai minggu ini dan saran yang bisa langsung dikerjakan.',
            'Buka **Selisih Kas** bila uang di laci pernah kurang atau lebih.',
          ],
          tip: 'Laba kotor baru tepat kalau Harga Modal di setiap layanan dan menu sudah diisi.',
          shots: [{ file: 'laporan', alt: 'Halaman Laporan dengan penjualan hari ini' }],
        },
      ],
    },
  ],
  problems: [
    { q: 'CS tidak bisa menyimpan mobil', a: 'Biasanya karena belum ada kasir yang buka. Minta kasir mengetuk **Buka Kasir** di tablet, lalu CS menyimpan lagi.' },
    { q: 'Kasir tidak ditanya plat nomor', a: 'Paketnya tersimpan sebagai Menu kafe. Buka produknya di **Layanan & Menu**, lalu ganti ke **Layanan cuci**.' },
    { q: 'Paket tidak muncul di link booking', a: 'Link booking hanya menampilkan produk berjenis **Layanan cuci**. Periksa jenis produknya.' },
    { q: 'Tidak ada jam yang bisa dipilih', a: 'Tambahkan jalur di **Kelola Toko › Jalur Cuci**, dan pastikan **Menerima booking** menyala.' },
    { q: 'Slip dari CS tidak tercetak', a: 'Di tablet kasir, periksa printernya dan nyalakan **Cetak Slip Mobil dari CS**. Pengaturan ini berlaku per perangkat.' },
  ],
};
