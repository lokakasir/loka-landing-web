import type { Shot, UsahaGuide, UsahaTopic } from './types';
import { barang, bukaKasir, daftar, hasil, karyawan, langkahPelunasan, laporan, masalahUmum, qris, tutupKasir } from './umum';

const versi = { appVersion: '1.72.0', updated: '28 Desember 2026' };

const printer: UsahaTopic = {
  id: 'printer',
  title: 'Pasang printer dan scanner',
  who: 'Pemilik atau kasir',
  intro: 'Keduanya tidak wajib. Kamera HP bisa membaca barcode, dan struk bisa dikirim ke pelanggan.',
  steps: [
    'Di perangkat kasir, buka **Pengaturan › Struk & Dokumen › Printer Struk**, pilih printernya, lalu coba cetak.',
    'Scanner USB atau Bluetooth cukup disambungkan ke perangkat. Buka **Kasir**, lalu pindai barangnya.',
    'Tanpa scanner, ketuk **Scan** di Kasir dan arahkan kamera ke barcode.',
  ],
  shots: [],
};

const jual = (o: { slug: string; title?: string; langkah?: string[]; tip?: string; shots?: Shot[] }): UsahaTopic => ({
  id: 'jual',
  title: o.title ?? 'Layani pembeli',
  who: 'Kasir',
  steps: [
    'Buka **Kasir**, lalu ketuk barangnya, cari namanya, atau pindai barcode-nya.',
    'Ubah jumlahnya dengan tombol minus dan plus di keranjang.',
    ...(o.langkah ?? []),
    'Ketuk **Bayar**, pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
    'Ketuk **Proses Pembayaran**, lalu cetak atau kirim struknya. Ketuk **Penjualan Baru** untuk pembeli berikutnya.',
  ],
  tip: o.tip ?? 'Barangnya belum terdaftar? Ketuk **Item Cepat**, ketik nama dan harganya, lalu jual seperti biasa.',
  shots: o.shots ?? [
    { file: `${o.slug}/kasir`, alt: 'Layar Kasir dengan barang di keranjang' },
    { file: `${o.slug}/bayar`, alt: 'Layar Pembayaran yang sudah lunas' },
  ],
});

const kasbon: UsahaTopic = {
  id: 'kasbon',
  title: 'Pelanggan mau bayar nanti',
  who: 'Kasir',
  steps: [
    'Di layar **Pembayaran**, ketuk **Cari pelanggan**, lalu **Pilih pelanggan terdaftar**.',
    'Ketuk **Kasbon**, lalu **Konfirmasi Kasbon**. Utangnya tercatat atas nama pelanggan itu.',
    ...langkahPelunasan,
  ],
  tip: 'Pelanggan mencicil? Terima sebagian dulu di layar Pembayaran, sisanya jadi kasbon.',
  shots: [{ file: 'minimarket/kasbon', alt: 'Konfirmasi Catat sebagai kasbon atas nama Budi Santoso' }],
};

const stok: UsahaTopic = {
  id: 'stok',
  title: 'Barang datang dari supplier',
  who: 'Pemilik atau staf stok',
  steps: [
    'Sekali saja: buka **Lainnya › Pengaturan › Toko**, lalu matikan **Pakai Purchase Order**. Pencatatannya jadi satu langkah.',
    'Buka **Lainnya › Pembelian & Stok › Pembelian**, lalu ketuk **Catat Pembelian**.',
    'Ketuk **Tambah produk**, pilih barangnya, lalu isi jumlah dan harga belinya.',
    'Belum dibayar ke supplier? Matikan **Bayar sekarang** supaya tercatat sebagai hutang.',
    'Ketuk **Simpan Pembelian**. Stok bertambah dan harga modalnya ikut diperbarui.',
  ],
  tip: 'Cocokkan stok rak dan stok aplikasi sebulan sekali lewat **Pembelian & Stok › Stok Opname**.',
  shots: [
    { file: 'umum/stok', alt: 'Halaman Pembelian & Stok' },
    { file: 'umum/beli', alt: 'Formulir Catat Pembelian berisi 40 mi instan' },
  ],
};

type Toko = {
  slug: string;
  name: string;
  judul: string;
  kata: string;
  jenis: string;
  contoh: string;
  desc: string;
  langkahBarang?: string[];
  tipBarang?: string;
  tabBarang?: string;
  persiapan?: UsahaTopic[];
  jual?: UsahaTopic;
  harian?: UsahaTopic[];
  kasbon?: boolean;
  flow?: UsahaGuide['flow'];
  problems?: UsahaGuide['problems'];
  tanpaStok?: boolean;
  flowShot?: Shot;
};

const toko = (o: Toko): UsahaGuide => ({
  slug: o.slug,
  name: o.name,
  title: `Cara pakai untuk ${o.judul}`,
  desc: o.desc,
  ...versi,
  flow: o.flow ?? [
    { who: 'Kasir', what: 'Buka kasir dan isi uang yang ada di laci.' },
    { who: 'Kasir', what: 'Ketuk atau pindai barangnya, lalu terima pembayaran.' },
    { who: 'Aplikasi', what: 'Stok berkurang sendiri setiap kali barang terjual.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: o.flowShot ?? { file: `${o.slug}/kasir`, alt: `Layar Kasir untuk ${o.judul}`, caption: 'Barang di kiri, keranjang di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar(o.kata, o.jenis),
        barang({
          title: 'Masukkan barang dan harganya',
          contoh: o.contoh,
          tab: o.tabBarang,
          langkah: o.langkahBarang ?? ['Gulir ke bawah untuk mengisi barcode dan jumlah stok. Boleh menyusul.'],
          tip: o.tipBarang ?? 'Barangnya banyak? Mulai dari 20 yang paling laku. Sisanya bisa ditambah sambil berjualan.',
        }),
        ...(o.persiapan ?? []),
        karyawan('Pilih **Kasir** untuk yang menjaga toko dan menerima uang.'),
        qris(),
        printer,
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [bukaKasir(), o.jual ?? jual({ slug: o.slug }), ...(o.harian ?? []), ...(o.kasbon === false ? [] : [kasbon]), ...(o.tanpaStok ? [] : [stok]), tutupKasir()],
    },
    hasil(laporan(['Buka **Untung per Produk** untuk melihat barang mana yang paling menguntungkan.'])),
  ],
  problems: [
    ...(o.problems ?? []),
    { q: 'Barcode tidak dikenali', a: 'Barangnya belum punya barcode di aplikasi. Buka produknya, isi barcode-nya, lalu simpan.' },
    masalahUmum.tidakMuncul,
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
});

export const minimarket = toko({
  slug: 'minimarket',
  name: 'Minimarket dan Kelontong',
  judul: 'minimarket dan kelontong',
  kata: 'sembako',
  jenis: 'Minimarket / Toko Kelontong',
  contoh: '"Kecap Manis 520 ml", Rp22.000',
  desc: 'Dari barang masuk rak sampai terjual, termasuk kasbon pelanggan langganan.',
  flowShot: { file: 'minimarket/kasir', alt: 'Layar Kasir minimarket di HP dengan tiga barang dipilih', caption: 'Ketuk barangnya, lalu ketuk Bayar.' },
  jual: jual({
    slug: 'minimarket',
    shots: [
      { file: 'minimarket/kasir', alt: 'Layar Kasir minimarket dengan tiga barang dipilih' },
      { file: 'minimarket/bayar', alt: 'Layar Pembayaran dengan pilihan nominal' },
    ],
  }),
  persiapan: [
    {
      id: 'grosir',
      title: 'Harga grosir dan jual per dus',
      who: 'Pemilik',
      intro: 'Lewati bagian ini bila semua barang dijual satuan dengan satu harga.',
      steps: [
        'Buka barangnya, lalu gulir ke **Harga grosir**. Isi jumlah minimal dan harga satuannya, misalnya beli 24 jadi Rp3.600.',
        'Barang yang sama dijual per dus atau pak? Simpan barangnya dulu, lalu isi **Satuan jual lain**.',
        'Pelanggan member punya harga sendiri? Isi **Harga member**.',
      ],
      tip: 'Di kasir, harga grosir terpasang sendiri begitu jumlahnya mencukupi.',
      shots: [{ file: 'minimarket/grosir', alt: 'Harga grosir Rp3.600 untuk pembelian minimal 24 pcs' }],
    },
  ],
});

export const fashion = toko({
  slug: 'fashion',
  name: 'Fashion dan Pakaian',
  judul: 'toko pakaian',
  kata: 'baju',
  jenis: 'Fashion / Pakaian',
  contoh: '"Cardigan Rajut", Rp149.000',
  desc: 'Dari memasang ukuran dan warna sampai barang terjual, dengan stok per ukuran.',
  persiapan: [
    {
      id: 'varian',
      title: 'Ukuran dan warna',
      who: 'Pemilik',
      steps: [
        'Saat menambah barang, nyalakan **Punya Varian**.',
        'Tambahkan pilihannya, misalnya S, M, dan L, lalu isi harga dan stok masing-masing.',
        'Simpan. Di kasir, ukuran dipilih saat barangnya diketuk.',
      ],
      tip: 'Stok dihitung per ukuran, jadi Anda tahu ukuran mana yang habis.',
      shots: [{ file: 'fashion/varian', alt: 'Isian varian ukuran pada formulir produk' }],
    },
  ],
});

export const apotek = toko({
  slug: 'apotek',
  name: 'Apotek dan Toko Obat',
  judul: 'apotek',
  kata: 'apotek',
  tabBarang: 'Obat',
  jenis: 'Apotek / Toko Obat',
  contoh: '"Obat Tetes Mata 10 ml", Rp21.000',
  desc: 'Dari obat bebas sampai obat dengan resep, plus pengingat tanggal kedaluwarsa.',
  jual: jual({
    slug: 'apotek',
    title: 'Layani pembeli dan resep',
    langkah: ['Pembeli membawa resep? Ketuk **Keterangan tambahan**, lalu isi nomor resep, nama dokter, dan nama pasien.'],
    shots: [
      { file: 'apotek/kasir', alt: 'Layar Kasir apotek dengan obat di keranjang' },
      { file: 'apotek/ket', alt: 'Isian nomor resep, nama dokter, dan nama pasien' },
    ],
  }),
  harian: [
    {
      id: 'kedaluwarsa',
      title: 'Periksa obat yang hampir kedaluwarsa',
      who: 'Apoteker atau pemilik',
      steps: [
        'Buka **Lainnya › Apotek**, lalu pilih **Kedaluwarsa**.',
        'Lihat obat yang tanggalnya paling dekat, lalu pisahkan dari rak.',
      ],
      tip: 'Daftar ini terisi dari **Batch & Kedaluwarsa** di tiap obat. Saat barang datang, ketuk **Terima Barang** di sana, lalu isi kode batch dan tanggalnya.',
      shots: [{ file: 'apotek/kedaluwarsa', alt: 'Daftar obat menurut tanggal kedaluwarsa' }],
    },
  ],
});

export const tokoBangunan = toko({
  slug: 'toko-bangunan',
  name: 'Toko Bangunan',
  judul: 'toko bangunan',
  kata: 'bangunan',
  jenis: 'Toko Bangunan / Material',
  contoh: '"Engsel Pintu 4 inci", Rp16.000',
  desc: 'Dari jual eceran sampai kirim ke proyek, lengkap dengan penawaran harga dan surat jalan.',
  jual: jual({
    slug: 'toko-bangunan',
    langkah: ['Barangnya dikirim? Ketuk **Keterangan tambahan**, lalu isi alamat kirim dan nama proyek.'],
    shots: [
      { file: 'toko-bangunan/kasir', alt: 'Layar Kasir toko bangunan dengan barang di keranjang' },
      { file: 'toko-bangunan/ket', alt: 'Isian alamat kirim dan nama proyek' },
    ],
  }),
  persiapan: [
    {
      id: 'aktifkan-penawaran',
      title: 'Nyalakan Penawaran Harga',
      who: 'Pemilik',
      intro: 'Untuk pembeli yang minta daftar harga dulu, misalnya tukang atau proyek.',
      steps: ['Buka **Lainnya › Pengaturan › Penjualan**.', 'Nyalakan **Penawaran Harga**.'],
      shots: [{ file: 'toko-bangunan/aktif', alt: 'Pengaturan Penjualan dengan Penawaran Harga menyala' }],
    },
  ],
  harian: [
    {
      id: 'penawaran',
      title: 'Buat penawaran harga',
      who: 'Kasir atau pemilik',
      steps: [
        'Di **Kasir**, masukkan barangnya ke keranjang.',
        'Ketuk ikon label harga **Penawaran** di samping tempat sampah.',
        'Isi nama penerima, alamat, dan masa berlakunya.',
        'Ketuk **Kirim PDF** untuk WhatsApp, atau **Cetak**.',
      ],
      tip: 'Penawaran belum mengurangi stok dan belum masuk penjualan.',
      shots: [{ file: 'toko-bangunan/penawaran', alt: 'Formulir Buat penawaran untuk Pak Hadi' }],
    },
    {
      id: 'jadikan',
      title: 'Pembeli setuju dengan penawarannya',
      who: 'Kasir',
      steps: [
        'Buka **Riwayat**, ketuk tombol titik tiga di kanan atas, lalu **Penawaran**.',
        'Ketuk penawarannya. Harga atau barang berubah? Ketuk **Revisi barang**.',
        'Ketuk **Jadikan transaksi**. Semua barangnya masuk ke keranjang.',
        'Terima pembayaran seperti biasa.',
      ],
      shots: [{ file: 'toko-bangunan/jadikan', alt: 'Rincian penawaran dengan tombol Jadikan transaksi' }],
    },
  ],
});

export const konterPulsa = toko({
  slug: 'konter-pulsa',
  name: 'Konter Pulsa',
  judul: 'konter pulsa',
  kata: 'pulsa',
  jenis: 'Konter Pulsa',
  contoh: '"Earphone Kabel", Rp35.000',
  desc: 'Jual pulsa, token, dan aksesori dalam satu nota, dengan nomor tujuannya tercatat.',
  jual: jual({
    slug: 'konter-pulsa',
    title: 'Jual pulsa dan aksesori',
    langkah: ['Isi **Nomor Tujuan / ID Pelanggan** saat diminta, lalu bacakan ulang ke pembeli.'],
    tip: 'Loka Kasir mencatat penjualannya. Pulsanya tetap Anda kirim dari aplikasi agen yang biasa dipakai.',
    shots: [
      { file: 'konter-pulsa/kasir', alt: 'Layar Kasir konter dengan pulsa di keranjang' },
      { file: 'konter-pulsa/ket', alt: 'Isian Nomor Tujuan atau ID Pelanggan' },
    ],
  }),
  problems: [{ q: 'Diminta mengisi nomor tujuan', a: 'Nomornya memang wajib di konter pulsa, supaya bisa dicek bila pembeli komplain. Isi, lalu lanjutkan pembayaran.' }],
});

export const tokoLain = toko({
  slug: 'toko-lain',
  name: 'Toko Lainnya',
  judul: 'toko jenis lain',
  kata: 'atk',
  jenis: 'Ritel Lainnya',
  contoh: '"Stapler Kecil", Rp15.000',
  desc: 'Untuk toko ATK, mainan, kosmetik, dan toko lain yang menjual barang.',
});
