import type { Shot, UsahaGuide, UsahaTopic } from './types';
import { barang, bukaKasir, daftar, hasil, karyawan, laporan, masalahUmum, qris, tutupKasir } from './umum';

const versi = { appVersion: '1.72.0', updated: '28 Desember 2026' };

const printer: UsahaTopic = {
  id: 'printer',
  title: 'Pasang printer nota',
  who: 'Pemilik atau kasir',
  intro: 'Tidak wajib. Nota juga bisa dikirim ke pelanggan atau disimpan sebagai PDF.',
  steps: [
    'Di perangkat kasir, buka **Pengaturan › Struk & Dokumen**.',
    'Ketuk **Printer Struk**, pilih printernya, lalu coba cetak.',
  ],
  shots: [],
};

type Jasa = {
  slug: string;
  /** Usaha yang menu Pesanan Berjalan-nya masih mati saat baru mendaftar. */
  nyalakanPesanan?: boolean;
  tombolKet?: string;
  name: string;
  judul: string;
  kata: string;
  jenis: string;
  menu: string;
  contoh: string;
  desc: string;
  datang: string;
  /** Yang dititipkan pelanggan, mis. "cucian". */
  titipan: string;
  isian: string;
  langkahLayanan?: string[];
  tipLayanan?: string;
  langkahKetuk?: string;
  terimaTip?: string;
  problems?: UsahaGuide['problems'];
  persiapan?: UsahaTopic[];
  terimaShots?: Shot[];
};

const pesananBerjalan: UsahaTopic = {
  id: 'pesanan-berjalan',
  title: 'Nyalakan "bayar saat diambil"',
  who: 'Pemilik',
  intro: 'Lewati bagian ini bila semua pelanggan membayar di depan.',
  steps: [
    'Buka **Lainnya › Pengaturan › Toko › Tampilan Menu**.',
    'Nyalakan **Pesanan Berjalan**, lalu ketuk **Simpan**.',
    'Di perangkat kasir lain, tutup lalu buka lagi aplikasinya.',
  ],
  tip: 'Setelah ini, tombol **Simpan Pesanan** muncul di Kasir. Notanya tersimpan dan ditagih belakangan.',
  shots: [{ file: 'umum/menu', alt: 'Pengaturan Tampilan Menu dengan Pesanan Berjalan menyala' }],
};

const jasa = (o: Jasa): UsahaGuide => ({
  slug: o.slug,
  name: o.name,
  title: `Cara pakai untuk ${o.judul}`,
  desc: o.desc,
  ...versi,
  flow: [
    { who: 'Kasir', what: `${o.datang} Pilih layanannya, isi nama pelanggan, lalu simpan.` },
    { who: 'Pekerja', what: 'Buka Antrean Pekerjaan. Tandai diproses, lalu tandai selesai.' },
    { who: 'Kasir', what: `Pelanggan mengambil ${o.titipan}. Terima pembayaran, lalu tandai sudah diambil.` },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: { file: `${o.slug}/kasir`, alt: `Layar Kasir untuk ${o.judul}`, caption: 'Layanan di kiri, nota di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar(o.kata, o.jenis),
        barang({ title: 'Masukkan layanan dan harganya', menu: o.menu, contoh: o.contoh, langkah: o.langkahLayanan, tip: o.tipLayanan }),
        ...(o.nyalakanPesanan ? [pesananBerjalan] : []),
        ...(o.persiapan ?? []),
        karyawan('Pilih **Kasir** untuk yang menerima pelanggan dan uang.'),
        qris(),
        printer,
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(),
        {
          id: 'terima',
          title: `Terima ${o.titipan}`,
          who: 'Kasir',
          steps: [
            o.langkahKetuk ?? 'Buka **Kasir**, lalu ketuk layanannya. Ubah jumlahnya bila perlu.',
            'Ketuk **Pelanggan**, isi nama dan nomor WhatsApp-nya, lalu simpan.',
            `Ketuk **${o.tombolKet ?? 'Keterangan tambahan'}**, isi ${o.isian}, lalu ketuk **Selesai**.`,
            'Dibayar nanti? Ketuk **Simpan Pesanan**, periksa **Nama pemesan**, lalu ketuk **Simpan Pesanan** sekali lagi.',
            'Dibayar sekarang? Ketuk **Bayar**.',
          ],
          tip: o.terimaTip,
          shots: o.terimaShots ?? [
            { file: `${o.slug}/kasir`, alt: 'Layar Kasir dengan layanan di nota' },
            { file: `${o.slug}/ket`, alt: `Isian keterangan ${o.titipan}` },
          ],
        },
        {
          id: 'antrean',
          title: 'Jalankan Antrean Pekerjaan',
          who: 'Pekerja atau kasir',
          steps: [
            'Buka **Antrean Pekerjaan**. Di HP, ketuk **Antrean** di menu bawah.',
            'Mulai mengerjakan? Ketuk **Tandai Diproses**.',
            'Sudah beres? Ketuk **Tandai Selesai**.',
            'Cari nota lama dengan nomor nota atau nama pelanggan.',
          ],
          shots: [{ file: `${o.slug}/antrean`, alt: 'Antrean Pekerjaan dengan status tiap nota' }],
        },
        {
          id: 'ambil',
          title: 'Pelanggan mengambil dan membayar',
          who: 'Kasir',
          steps: [
            'Buka **Pesanan Berjalan**, cari namanya, lalu ketuk **Bayar**.',
            'Pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
            'Ketuk **Proses Pembayaran**, lalu cetak atau kirim notanya.',
            'Di **Antrean Pekerjaan**, ketuk **Tandai Sudah Diambil**.',
          ],
          shots: [
            { file: `${o.slug}/berjalan`, alt: 'Pesanan Berjalan dengan tombol Bayar di tiap nota' },
            { file: `${o.slug}/bayar`, alt: 'Layar Pembayaran yang sudah lunas' },
          ],
        },
        tutupKasir(),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    ...(o.problems ?? []),
    ...(o.nyalakanPesanan ? [{ q: 'Tombol Simpan Pesanan tidak ada', a: 'Pemilik perlu menyalakan **Pesanan Berjalan** di **Pengaturan › Toko › Tampilan Menu**. Setelah itu tutup lalu buka lagi aplikasi di perangkat kasir.' }] : []),
    { q: 'Tidak bisa menyimpan pesanan', a: 'Nama pelanggan wajib diisi supaya barangnya tidak tertukar. Ketuk **Pelanggan**, isi namanya, lalu simpan lagi.' },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
});

export const laundry = jasa({
  slug: 'laundry',
  name: 'Laundry',
  judul: 'laundry',
  kata: 'laundry',
  jenis: 'Laundry',
  menu: 'Layanan',
  contoh: '"Cuci Kilat", Rp12.000 per kg',
  desc: 'Dari cucian ditimbang sampai diambil, dengan status di setiap nota.',
  datang: 'Cucian datang dan ditimbang.',
  titipan: 'cucian',
  isian: 'jumlah potong, estimasi selesai, dan parfumnya',
  langkahLayanan: ['Di **Harga dihitung**, pilih **Per kg** untuk kiloan atau **Per potong** untuk satuan.'],
  langkahKetuk: 'Buka **Kasir**, lalu ketuk layanannya. Untuk kiloan, isi **Berat (kg)**, lalu ketuk **Tambahkan**.',
  terimaTip: 'Beratnya boleh pakai koma, misalnya 3,5. Totalnya langsung dihitung.',
  terimaShots: [
    { file: 'laundry/berat', alt: 'Isian berat 3,5 kg dengan total Rp28.000' },
    { file: 'laundry/ket', alt: 'Isian keterangan cucian' },
    { file: 'laundry/simpan', alt: 'Panel Simpan dulu, bayar nanti atas nama Dina' },
  ],
});
export const bengkel = jasa({ slug: 'bengkel', nyalakanPesanan: true, name: 'Bengkel', judul: 'bengkel', kata: 'bengkel', jenis: 'Bengkel Kendaraan', menu: 'Jasa & Sparepart', contoh: '"Aki Motor 5A", Rp215.000', desc: 'Dari motor masuk sampai diserahkan, dengan jasa dan sparepart dalam satu nota.', datang: 'Kendaraan masuk.', titipan: 'kendaraan', isian: 'plat nomor, merk dan tipe kendaraan, kilometer, dan keluhannya', tipLayanan: 'Sparepart juga dimasukkan di sini. Isi stoknya supaya berkurang sendiri saat dipasang.', terimaTip: 'Ada tambahan sparepart di tengah pengerjaan? Buka **Pesanan Berjalan**, lalu ketuk **Tambah Item** di nota itu.' });
export const servisHp = jasa({ slug: 'servis-hp', nyalakanPesanan: true, tombolKet: 'Detail tambahan', name: 'Servis HP', judul: 'servis HP', kata: 'servis hp', jenis: 'Konter & Servis HP', menu: 'Jasa & Sparepart', contoh: '"Ganti Speaker", Rp130.000', desc: 'Dari HP diterima sampai diambil, dengan keluhan dan kelengkapan yang tercatat.', datang: 'HP rusak diterima.', titipan: 'HP', isian: 'merek dan tipe HP, keluhan, kelengkapan yang diterima, dan garansinya', terimaTip: 'Catat kelengkapannya, misalnya "unit dan charger", supaya tidak ada salah paham saat diambil.' });
export const percetakan = jasa({ slug: 'percetakan', nyalakanPesanan: true, name: 'Percetakan dan Fotokopi', judul: 'percetakan', kata: 'print', jenis: 'Percetakan & Fotokopi', menu: 'Layanan & Produk', contoh: '"Cetak Stiker A3", Rp15.000', desc: 'Dari pesanan cetak masuk sampai diambil, dengan ukuran, bahan, dan tenggatnya.', datang: 'Pesanan cetak masuk.', titipan: 'pesanan cetak', isian: 'ukuran, bahan, dan tenggat selesai', terimaTip: 'Fotokopi yang langsung jadi tidak perlu disimpan. Ketuk layanannya, lalu **Bayar**.' });
export const jasaLain = jasa({ slug: 'jasa-lain', nyalakanPesanan: true, name: 'Jahit dan Jasa Lainnya', judul: 'jahit dan jasa lainnya', kata: 'jahit', jenis: 'Jasa Lainnya', menu: 'Layanan & Produk', contoh: '"Pasang Kancing", Rp5.000', desc: 'Untuk jahit, servis elektronik, dan jasa lain yang barangnya diambil belakangan.', datang: 'Barang dititipkan.', titipan: 'barang titipan', isian: 'barang yang diterima dan keluhan atau permintaannya' });

export const salon: UsahaGuide = {
  slug: 'salon',
  name: 'Salon dan Barbershop',
  title: 'Cara pakai untuk salon dan barbershop',
  desc: 'Dari pelanggan duduk sampai membayar, termasuk paket creambath yang dipakai beberapa kali.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Pelanggan datang. Pilih layanannya di Kasir.' },
    { who: 'Kasir', what: 'Isi nama pelanggan dan terapisnya.' },
    { who: 'Kasir', what: 'Selesai dilayani. Terima pembayaran, atau pakai sesi dari paketnya.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: { file: 'salon/kasir', alt: 'Layar Kasir salon dengan dua layanan di nota', caption: 'Layanan di kiri, nota di kanan. Semua mulai dari sini.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('salon', 'Salon & Barbershop'),
        barang({ title: 'Masukkan layanan dan harganya', menu: 'Layanan & Produk', contoh: '"Smoothing", Rp300.000', tip: 'Produk seperti vitamin rambut juga dimasukkan di sini. Isi stoknya supaya berkurang sendiri saat terjual.' }),
        {
          id: 'paket',
          title: 'Buat paket beberapa sesi',
          who: 'Pemilik',
          intro: 'Contohnya bayar 10 kali creambath di depan. Lewati bila tidak menjual paket.',
          steps: [
            'Buat dulu produk biasa untuk paketnya, misalnya "Paket 10x Creambath", dengan harga paketnya.',
            'Buka **Riwayat**, ketuk tombol titik tiga di kanan atas, lalu **Paket Sesi**.',
            'Ketuk **Tambah paket**. Pilih produk paketnya, layanan yang didapat, dan jumlah sesinya.',
            'Ketuk **Simpan**.',
          ],
          shots: [
            { file: 'salon/paket-form', alt: 'Formulir Tambah paket dengan jumlah sesi 10' },
            { file: 'salon/paket', alt: 'Daftar Paket Sesi berisi paket 10 kali creambath' },
          ],
        },
        karyawan('Pilih **Kasir** untuk yang menerima pelanggan dan uang.'),
        qris(),
        printer,
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(),
        {
          id: 'layani',
          title: 'Catat layanan pelanggan',
          who: 'Kasir',
          steps: [
            'Buka **Kasir**, lalu ketuk layanannya. Boleh lebih dari satu.',
            'Ketuk **Pelanggan**, isi nama dan nomor WhatsApp-nya, lalu simpan.',
            'Ketuk **Keterangan tambahan**, isi terapis dan jam mulainya, lalu ketuk **Selesai**.',
          ],
          shots: [{ file: 'salon/ket', alt: 'Isian Terapis / Kapster dan Jam Mulai' }],
        },
        {
          id: 'bayar',
          title: 'Terima pembayaran',
          who: 'Kasir',
          steps: [
            'Ketuk **Bayar**, pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
            'Ketuk **Proses Pembayaran**, lalu cetak atau kirim notanya.',
            'Ketuk **Penjualan Baru** untuk pelanggan berikutnya.',
          ],
          shots: [{ file: 'salon/bayar', alt: 'Layar Pembayaran salon yang sudah lunas' }],
        },
        {
          id: 'pakai-paket',
          title: 'Jual dan pakai paket',
          who: 'Kasir',
          steps: [
            'Menjual paket: pilih **Pelanggan** dulu, ketuk produk paketnya, lalu terima pembayaran. Sesinya masuk ke nama pelanggan itu.',
            'Memakai paket: pilih **Pelanggan** yang sama, ketuk layanannya, lalu ketuk **Pakai paket** di nota.',
            'Sisa sesinya berkurang satu dan layanannya tidak ditagih lagi.',
          ],
          shots: [],
        },
        tutupKasir(),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Pilihan Pakai paket tidak muncul', a: 'Pelanggannya belum dipilih, atau paketnya sudah habis. Ketuk **Pelanggan**, lalu pilih nama yang membeli paket.' },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
};
