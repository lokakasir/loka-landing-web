import type { UsahaGuide, UsahaTopic } from './types';
import { barang, bukaKasir, daftar, hasil, karyawan, langkahPelunasan, laporan, masalahUmum, qris, tutupKasir } from './umum';

const versi = { appVersion: '1.72.0', updated: '28 Desember 2026' };

const meja: UsahaTopic = {
  id: 'meja',
  title: 'Buat daftar meja',
  who: 'Pemilik',
  intro: 'Lewati bagian ini bila semua pesanan dibawa pulang.',
  steps: [
    'Buka **Meja**, lalu ketuk **Tambah Meja**. Di HP tombolnya bertanda **+**.',
    'Isi nama meja, misalnya A1, lalu simpan. Ulangi untuk meja lainnya.',
    'Mau pelanggan memesan sendiri dari HP? Ketuk **QR Meja**, cetak, lalu tempel di mejanya.',
  ],
  shots: [{ file: 'kafe/meja-denah', alt: 'Daftar meja dengan status Terisi dan Tersedia' }],
};

const pesanMeja: UsahaTopic = {
  id: 'pesan-meja',
  title: 'Catat pesanan makan di tempat',
  who: 'Kasir atau pramusaji',
  steps: [
    'Buka **Kasir**, pastikan **Di Tempat** terpilih, lalu ketuk menu yang dipesan.',
    'Permintaan khusus seperti "tidak pedas" ditulis di **Tambah catatan** pada menunya.',
    'Ketuk **Pilih meja**, lalu pilih mejanya.',
    'Ketuk **Simpan Pesanan**. Isi nama pemesan bila perlu, lalu ketuk **Simpan Pesanan** sekali lagi.',
  ],
  tip: 'Pesanan yang disimpan langsung masuk ke dapur dan belum dibayar. Tagihannya menunggu di Pesanan Berjalan.',
  shots: [
    { file: 'kafe/kasir', alt: 'Layar Kasir dengan dua menu di pesanan' },
    { file: 'kafe/simpan', alt: 'Panel Simpan dulu, bayar nanti untuk Meja A3' },
  ],
};

const dapur: UsahaTopic = {
  id: 'dapur',
  title: 'Masak dari Pesanan Dapur',
  who: 'Dapur',
  steps: [
    'Buka **Pesanan Dapur**. Pesanan baru ada di kolom **Masuk**.',
    'Ketuk **Mulai Masak** per menu, atau **Masak Semua** untuk satu pesanan.',
    'Selesai dimasak? Ketuk **Semua Siap**. Pesanannya pindah ke **Siap Saji**.',
  ],
  tip: 'Dapur bisa memakai HP atau tablet sendiri, jadi tidak perlu berteriak ke kasir.',
  shots: [{ file: 'kafe/dapur', alt: 'Papan Pesanan Dapur dengan kolom Masuk, Dimasak, dan Siap Saji' }],
};

const tagihMeja: UsahaTopic = {
  id: 'tagih',
  title: 'Tambah pesanan dan tagih meja',
  who: 'Kasir',
  steps: [
    'Buka **Pesanan Berjalan**, lalu cari meja atau nama pemesannya.',
    'Ada pesanan susulan? Ketuk **Tambah Item**. Notanya tetap satu.',
    'Tamu pindah tempat? Ketuk **Pindah / gabung meja**. Bayar sendiri-sendiri? Ketuk **Pisah**.',
    'Ketuk **Bayar**, pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
    'Ketuk **Proses Pembayaran**. Kembaliannya sudah dihitung, struknya bisa dicetak atau dikirim.',
  ],
  shots: [
    { file: 'kafe/berjalan', alt: 'Pesanan Berjalan dengan tombol Tambah Item dan Bayar' },
    { file: 'kafe/bayar', alt: 'Layar Pembayaran tunai dengan kembalian Rp30.000' },
  ],
};

const bawaPulang = (menu = 'Menu', shot = { file: 'kafe/lunas', alt: 'Layar pembayaran berhasil dengan pilihan cetak struk' }): UsahaTopic => ({
  id: 'bawa-pulang',
  title: 'Bawa pulang dan ojek online',
  who: 'Kasir',
  steps: [
    `Buka **Kasir**, pilih **Bawa Pulang** atau **Ojol**, lalu ketuk ${menu.toLowerCase()} yang dibeli.`,
    'Ketuk **Bayar**, pilih cara bayar dan nominalnya.',
    'Ketuk **Proses Pembayaran**, lalu cetak atau kirim struknya.',
    'Ketuk **Penjualan Baru** untuk pembeli berikutnya.',
  ],
  shots: [shot],
});

const printerDapur: UsahaTopic = {
  id: 'printer',
  title: 'Atur printer struk dan dapur',
  who: 'Pemilik atau kasir',
  steps: [
    'Di perangkat kasir, buka **Pengaturan › Struk & Dokumen**.',
    'Ketuk **Printer Struk**, pilih printernya, lalu coba cetak.',
    'Punya printer di dapur? Tambahkan printer dapur di halaman yang sama, lalu nyalakan **Cetak Tiket Dapur**.',
  ],
  tip: 'Tidak punya printer pun tetap bisa berjualan. Struknya bisa dikirim atau disimpan sebagai PDF.',
  shots: [],
};

const makanDiTempat = (o: { slug: string; name: string; kata: string; jenis: string; contoh: string; desc: string }): UsahaGuide => ({
  slug: o.slug,
  name: o.name,
  title: `Cara pakai untuk ${o.name.toLowerCase()}`,
  desc: o.desc,
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Tamu memesan. Pilih menu dan mejanya, lalu simpan.' },
    { who: 'Dapur', what: 'Pesanan muncul di Pesanan Dapur. Masak, lalu tandai siap.' },
    { who: 'Kasir', what: 'Tamu selesai makan. Buka Pesanan Berjalan, lalu terima pembayaran.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: { file: 'kafe/kasir', alt: 'Layar Kasir di tablet dengan menu dan pesanan', caption: 'Menu di kiri, pesanan di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar(o.kata, o.jenis),
        barang({ title: 'Masukkan menu', menu: 'Daftar Menu', contoh: o.contoh, langkah: ['Ada ukuran atau panas dan dingin dengan harga berbeda? Nyalakan **Punya Varian**.'] }),
        meja,
        karyawan('Pilih **Kasir** untuk yang menerima uang, **Pramusaji / CS** untuk yang mencatat pesanan.'),
        qris(),
        printerDapur,
      ],
    },
    { title: 'Setiap hari', desc: 'Urutan kerja dari buka sampai tutup.', topics: [bukaKasir(), pesanMeja, dapur, tagihMeja, bawaPulang(), tutupKasir('Masih ada meja yang belum bayar? Tagih dulu dari Pesanan Berjalan sebelum menutup kasir.')] },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Pesanan tidak muncul di dapur', a: 'Pesanan masuk ke dapur setelah **Simpan Pesanan** diketuk. Di layar dapur, ketuk **Muat Ulang**.' },
    { q: 'Menu tidak muncul di Kasir', a: masalahUmum.tidakMuncul.a },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
});

export const restoran = makanDiTempat({ slug: 'restoran', name: 'Restoran', kata: 'rumah makan', jenis: 'Restoran / Rumah Makan', contoh: '"Ayam Bakar Madu", Rp32.000', desc: 'Dari tamu duduk, pesanan masuk dapur, sampai tagihan mejanya lunas.' });
export const kafe = makanDiTempat({ slug: 'kafe', name: 'Kafe', kata: 'kopi', jenis: 'Kafe / Kedai Kopi', contoh: '"Es Kopi Pandan", Rp22.000', desc: 'Dari pesan kopi di meja, dibuat di dapur, sampai dibayar di kasir.' });

export const katering: UsahaGuide = {
  slug: 'katering',
  name: 'Katering',
  title: 'Cara pakai untuk katering',
  desc: 'Dari pesanan 150 porsi masuk, uang muka diterima, sampai sisanya lunas.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Pelanggan memesan. Pilih menu, isi jumlah porsi dan tanggal acaranya.' },
    { who: 'Kasir', what: 'Terima uang muka. Sisanya tercatat sebagai kasbon.' },
    { who: 'Dapur', what: 'Pesanannya tampil di Pesanan Dapur.' },
    { who: 'Kasir', what: 'Acara selesai. Terima pelunasan dari Riwayat.' },
  ],
  flowShot: { file: 'katering/kasir', alt: 'Layar Kasir katering dengan 150 porsi prasmanan', caption: 'Menu di kiri, pesanan di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('catering', 'Katering / Pesanan Besar'),
        barang({ title: 'Masukkan menu per porsi', menu: 'Menu & Paket', contoh: '"Nasi Kotak Rendang", Rp35.000', tip: 'Tulis harga untuk satu porsi. Jumlah porsinya diisi saat ada pesanan.' }),
        karyawan('Pilih **Kasir** untuk yang mencatat pesanan dan menerima uang.'),
        qris(),
        printerDapur,
      ],
    },
    {
      title: 'Setiap ada pesanan',
      desc: 'Urutan kerja dari pesanan masuk sampai lunas.',
      topics: [
        bukaKasir(),
        {
          id: 'pesanan',
          title: 'Catat pesanan',
          who: 'Kasir',
          steps: [
            'Buka **Kasir**, lalu ketuk menu yang dipesan.',
            'Ketuk angka jumlahnya di keranjang, ketik porsinya, misalnya 150, lalu ketuk **Simpan**.',
            'Ketuk **Keterangan tambahan**. Isi tanggal acara, alamat antar, dan jam antar, lalu ketuk **Selesai**.',
          ],
          shots: [
            { file: 'katering/jumlah', alt: 'Papan angka untuk mengisi 150 porsi' },
            { file: 'katering/ket', alt: 'Isian tanggal acara, alamat antar, dan jam antar' },
          ],
        },
        {
          id: 'dp',
          title: 'Terima uang muka',
          who: 'Kasir',
          steps: [
            'Ketuk **Bayar**, lalu pilih **Tunai**, **QRIS**, atau **Transfer Bank**.',
            'Ketuk **Nominal Lain**, ketik uang mukanya, lalu ketuk **Tambahkan Pembayaran**.',
            'Ketuk **Konfirmasi Kasbon**. Sisa tagihannya sudah tertulis di tombol itu.',
            'Isi nama dan nomor WhatsApp pelanggan, ketuk **Lanjutkan kasbon**, lalu konfirmasi.',
          ],
          tip: 'Dibayar lunas di depan? Pilih **Bayar Pas**, lalu ketuk **Proses Pembayaran**.',
          shots: [
            { file: 'katering/dp', alt: 'Uang muka Rp5.000.000 dengan sisa tagihan Rp3.425.000' },
            { file: 'katering/kasbon', alt: 'Isian nama dan nomor WhatsApp untuk sisa tagihan' },
          ],
        },
        {
          id: 'pelunasan',
          title: 'Terima pelunasan',
          who: 'Kasir',
          steps: [...langkahPelunasan],
          tip: 'Sudah dekat tanggalnya tetapi belum lunas? Ketuk ikon pesan di nota itu untuk mengingatkan lewat WhatsApp.',
          shots: [
            { file: 'katering/belum-lunas', alt: 'Riwayat Penjualan dengan satu nota belum lunas' },
            { file: 'katering/nota', alt: 'Nota Ibu Marni dengan tombol Terima Pembayaran' },
          ],
        },
        tutupKasir('Uang muka tunai ikut dihitung karena uangnya sudah masuk laci.'),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Tidak bisa membayar karena keterangan belum lengkap', a: 'Tanggal acara dan alamat antar wajib diisi. Ketuk **Keterangan tambahan** di Kasir, lengkapi, lalu coba lagi.' },
    { q: 'Menu tidak muncul di Kasir', a: masalahUmum.tidakMuncul.a },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
};

export const kulinerLain: UsahaGuide = {
  slug: 'kuliner-lain',
  name: 'Warung, Roti, dan Kuliner Lainnya',
  title: 'Cara pakai untuk warung, toko roti, dan kuliner lainnya',
  desc: 'Untuk jualan yang langsung dibayar dan dibawa pulang, dari buka sampai tutup kasir.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Buka kasir dan isi uang yang ada di laci.' },
    { who: 'Kasir', what: 'Ketuk yang dibeli, lalu terima pembayaran.' },
    { who: 'Aplikasi', what: 'Kembaliannya dihitung dan penjualannya dicatat.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: { file: 'kuliner-lain/kasir', alt: 'Layar Kasir toko roti dengan tiga barang di pesanan', caption: 'Menu di kiri, pesanan di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('roti', 'Makanan & Minuman Lainnya'),
        barang({ title: 'Masukkan menu', menu: 'Daftar Menu', contoh: '"Roti Sobek Cokelat", Rp18.000', langkah: ['Ada ukuran atau rasa dengan harga berbeda? Nyalakan **Punya Varian**.'] }),
        karyawan('Pilih **Kasir** untuk yang melayani pembeli dan menerima uang.'),
        qris(),
        printerDapur,
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(),
        bawaPulang('Menu', { file: 'kuliner-lain/bayar', alt: 'Layar Pembayaran toko roti yang sudah lunas' }),
        {
          id: 'simpan',
          title: 'Bayar belakangan',
          who: 'Kasir',
          intro: 'Untuk pembeli yang makan dulu, lalu membayar.',
          steps: [
            'Di **Kasir**, ketuk yang dipesan, lalu ketuk **Simpan Pesanan** dan isi namanya.',
            'Selesai makan, buka **Pesanan Berjalan**, cari namanya, lalu ketuk **Bayar**.',
            'Pilih cara bayar dan nominalnya, lalu ketuk **Proses Pembayaran**.',
          ],
          shots: [],
        },
        tutupKasir(),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Menu tidak muncul di Kasir', a: masalahUmum.tidakMuncul.a },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
};
