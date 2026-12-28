import type { UsahaGuide, UsahaTopic } from './types';
import { barang, bukaKasir, daftar, hasil, JAGA, karyawan, laporan, masalahUmum, qris, tutupKasir } from './umum';

const versi = { appVersion: '1.72.0', updated: '28 Desember 2026' };
const peranKasir = 'Pilih **Kasir** untuk yang melayani pelanggan dan menerima uang.';

const lapangan = (o: { slug: string; name: string; kata: string; jenis: string; contoh: string; isian: string }): UsahaGuide => ({
  slug: o.slug,
  name: o.name,
  title: `Cara pakai untuk ${o.name.toLowerCase()}`,
  desc: 'Dari pelanggan memilih jam main sampai sewanya lunas, termasuk booking lewat link.',
  ...versi,
  flow: [
    { who: 'Pelanggan', what: 'Memilih jam lewat link booking, atau menghubungi kasir.' },
    { who: 'Kasir', what: 'Ketuk jam kosong di Kalender, isi nama, lalu simpan.' },
    { who: 'Kasir', what: 'Pelanggan datang. Ketuk pesanannya, lalu Bayar di Kasir.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan tutup kasir.' },
  ],
  flowShot: { file: 'padel/kalender', alt: 'Kalender dua lapangan dengan jam yang sudah dipesan', caption: 'Biru berarti sudah dipesan. Yang bertulis Kosong tinggal diketuk.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar(o.kata, o.jenis, 'Jenis Bisnis inilah yang memunculkan menu Kalender untuk lapangan.'),
        {
          id: 'lapangan',
          title: 'Tambahkan lapangan dan tarifnya',
          who: 'Pemilik',
          steps: [
            'Buka **Kalender**, lalu ketuk **Tambah Lapangan**.',
            'Isi nama lapangan, pilih cabang olahraganya, lalu isi tarif per jam, jam buka, dan jam tutup.',
            'Ketuk **Simpan**. Ulangi untuk lapangan berikutnya.',
          ],
          shots: [{ file: 'padel/lapangan-baru', alt: 'Formulir tambah lapangan dengan jam buka dan tarif per jam' }],
        },
        {
          id: 'link',
          title: 'Buka booking lewat link',
          who: 'Pemilik',
          steps: [
            'Di **Kalender**, buka tab **Lapangan**, lalu ketuk **Link booking online**.',
            'Isi nomor WhatsApp toko, ketuk **Simpan**, lalu nyalakan **Aktifkan**.',
            'Ketuk **Bagikan** atau **Salin link**, lalu pasang di bio Instagram atau status WhatsApp.',
          ],
          shots: [{ file: 'padel/link', alt: 'Panel Link booking online' }],
        },
        barang({ title: 'Masukkan minuman dan barang sewa', menu: 'Produk', contoh: o.contoh, tip: 'Lewati bagian ini bila Anda hanya menyewakan lapangan.' }),
        karyawan(peranKasir),
        qris(),
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(),
        {
          id: 'pesan',
          title: 'Catat pesanan lapangan',
          who: 'Kasir',
          steps: [
            'Buka **Kalender**, pilih tanggalnya, lalu ketuk jam yang bertulis **Kosong**.',
            'Atur **Durasi** dengan tombol minus dan plus. Total sewanya langsung dihitung.',
            'Isi nama pemesan dan nomor HP.',
            'Pelanggan membayar uang muka? Isi **Uang Muka (DP)**.',
            `${o.isian} boleh dikosongkan. Ketuk **Simpan**.`,
          ],
          tip: 'Jam yang sudah terisi tidak bisa dipesan dua kali, termasuk dari link booking.',
          shots: [{ file: `${o.slug}/pesan`, alt: 'Panel Pesan Lapangan dengan durasi, total sewa, dan nama pemesan' }],
        },
        {
          id: 'konfirmasi',
          title: 'Konfirmasi atau ubah pesanan',
          who: 'Kasir',
          steps: [
            'Ketuk pesanan di kalender untuk membuka rinciannya.',
            'Ketuk **Tandai Dikonfirmasi**, lalu **Kirim konfirmasi WA** untuk mengabari pemesan.',
            'Pindah jam? Ketuk **Ubah jadwal**. Batal main? Ketuk **Batalkan Pemesanan**.',
          ],
          shots: [{ file: 'padel/rincian', alt: 'Rincian pesanan dengan tombol konfirmasi, ubah jadwal, dan batalkan' }],
        },
        {
          id: 'bayar',
          title: 'Terima pembayaran',
          who: 'Kasir',
          steps: [
            'Ketuk pesanannya, lalu ketuk **Bayar di Kasir**. Sisa tagihannya sudah terisi.',
            'Pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
            'Ketuk **Proses Pembayaran**, lalu cetak atau kirim struknya.',
          ],
          shots: [{ file: 'padel/bayar', alt: 'Layar Pembayaran sewa lapangan yang sudah lunas' }],
        },
        tutupKasir(),
      ],
    },
    {
      title: 'Dari sisi pelanggan',
      desc: 'Yang dilihat pelanggan saat membuka link booking.',
      topics: [
        {
          id: 'pelanggan',
          title: 'Booking lapangan sendiri',
          who: 'Pelanggan',
          steps: [
            'Buka link booking, lalu pilih tanggal dan lapangan.',
            'Pilih durasi dan jam yang masih kosong.',
            'Isi nama dan nomor WhatsApp, lalu kirim. Toko mengonfirmasi lewat WhatsApp.',
          ],
          shots: [{ file: `${o.slug}/web`, alt: 'Halaman booking dengan pilihan tanggal, lapangan, dan jam' }],
        },
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Jamnya tidak bisa dipesan', a: 'Jam di luar jam buka dan jam yang sudah lewat memang tertutup. Periksa jam buka di tab **Lapangan**.' },
    { q: 'Lapangan tidak muncul di link booking', a: 'Buka tab **Lapangan**, ketuk lapangannya, lalu pastikan **Disewakan** menyala.' },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
});

export const padel = lapangan({ slug: 'padel', name: 'Lapangan Padel', kata: 'padel', jenis: 'Lapangan Padel', contoh: '"Grip Raket", Rp30.000', isian: 'Jumlah pemain dan sewa raket' });
export const futsal = lapangan({ slug: 'futsal', name: 'Futsal dan Mini Soccer', kata: 'futsal', jenis: 'Mini Soccer / Futsal', contoh: '"Kaos Kaki Futsal", Rp30.000', isian: 'Nama tim dan sewa rompi' });
export const badminton = lapangan({ slug: 'badminton', name: 'Lapangan Badminton', kata: 'badminton', jenis: 'Lapangan Badminton', contoh: '"Senar Raket", Rp60.000', isian: 'Jumlah pemain dan sewa raket' });

const tarifSewa = (contoh: string): UsahaTopic => ({
  id: 'tarif',
  title: 'Buat tarif sewa',
  who: 'Pemilik',
  steps: [
    'Buka **Lainnya › Produk**, lalu ketuk **Produk** untuk menambah.',
    `Isi namanya, misalnya "${contoh}", dan harga jualnya.`,
    'Buka **Ditagih per waktu**. Pilih **Meter (maju)** untuk tarif per jam, atau **Paket (mundur)** untuk waktu tetap.',
    'Untuk paket, isi durasinya dalam menit. Lalu ketuk **Tambah Produk**.',
  ],
  tip: 'Pada Meter, harga jual dibaca sebagai tarif per jam. Pada Paket, harga jual adalah harga satu paket.',
  shots: [{ file: 'rental-lain/tarif', alt: 'Bagian Ditagih per waktu dengan pilihan Paket dan Meter' }],
});

const sewaWaktu = (o: { slug: string; name: string; judul: string; kata: string; jenis: string; unit: string; pakai: string; contohUnit: string; tarif: string; contoh: string; foto: { denah: string; mulai: string; sesi: string; bayar: string; tambah: string; pilih?: string } }): UsahaGuide => {
  const u = o.unit.toLowerCase();
  const mulai: UsahaTopic = {
    id: 'mulai',
    title: `Mulai sewa ${u}`,
    who: 'Kasir',
    steps: [
      `Buka **${o.unit}**, lalu ketuk ${u} yang berstatus **Tersedia**.`,
      'Pilih tarifnya: per jam, atau paket dengan waktu tetap.',
      'Pilih **Bayar nanti** atau **Bayar dulu**. Sewa per jam selalu dibayar di akhir.',
      'Ketuk **Mulai sewa**. Waktunya langsung berjalan.',
    ],
    tip: 'Lupa menekan Mulai? Di **Mulai sejak**, pilih 5 sampai 30 menit lalu, atau **Jam lain**.',
    shots: [...(o.foto.pilih ? [{ file: o.foto.pilih, alt: 'Pilihan tarif per jam dan paket' }] : []), { file: o.foto.mulai, alt: 'Panel Konfirmasi sewa dengan tarif, cara bayar, dan waktu mulai' }],
  };
  return {
    slug: o.slug,
    name: o.name,
    title: `Cara pakai untuk ${o.judul}`,
    desc: `Dari ${o.pakai} sampai tagihannya lunas. Waktunya dihitung aplikasi, Anda tidak perlu mencatat jam.`,
    ...versi,
    flow: [
      { who: 'Kasir', what: `Pelanggan datang. Ketuk ${u} yang kosong, pilih tarif, lalu mulai.` },
      { who: 'Aplikasi', what: 'Waktu dan tagihannya berjalan sendiri.' },
      { who: 'Kasir', what: 'Ada pesanan minum? Tambahkan ke tagihan yang sama.' },
      { who: 'Kasir', what: 'Selesai main. Ketuk Selesai, lalu Tagih, dan terima pembayaran.' },
    ],
    flowShot: { file: o.foto.denah, alt: `Daftar ${u} dengan waktu yang sedang berjalan`, caption: 'Ungu sedang dipakai, hijau tersedia, cokelat menunggu ditagih.' },
    chapters: [
      {
        title: 'Persiapan',
        desc: 'Dikerjakan pemilik, cukup sekali.',
        topics: [
          daftar(o.kata, o.jenis),
          tarifSewa(o.tarif),
          barang({ title: 'Masukkan makanan dan minuman', menu: 'Produk', contoh: o.contoh, tip: 'Lewati bagian ini bila Anda hanya menyewakan. Bila ada, tagihannya bisa digabung dengan sewa.' }),
          {
            id: 'unit',
            title: `Tambahkan ${u}`,
            who: 'Pemilik',
            steps: [
              `Buka **${o.unit}**, lalu ketuk **Tambah ${o.unit}**.`,
              `Isi namanya, misalnya ${o.contohUnit}, lalu pilih **Rental (PS, biliar)**.`,
              'Centang tarif yang boleh dipakai di **Pilihan sewa**. Boleh lebih dari satu.',
              'Simpan, lalu ulangi untuk yang lain.',
            ],
            shots: [{ file: o.foto.tambah, alt: `Formulir ${u} dengan pilihan sewa yang dicentang` }],
          },
          karyawan(peranKasir),
          qris(),
        ],
      },
      {
        title: 'Setiap hari',
        desc: 'Urutan kerja dari buka sampai tutup.',
        topics: [
          bukaKasir(),
          mulai,
          {
            id: 'jajan',
            title: 'Tambah makanan dan minuman',
            who: 'Kasir',
            steps: [
              `Ketuk ${u} yang sedang dipakai, lalu ketuk **Tambah Pesanan**.`,
              'Pilih makanan atau minumannya, lalu simpan.',
              'Tagihannya jadi satu dengan sewa.',
            ],
            shots: [{ file: o.foto.sesi, alt: 'Rincian sewa yang sedang berjalan dengan tombol Tambah Pesanan dan Selesai' }],
          },
          {
            id: 'selesai',
            title: 'Selesai dan bayar',
            who: 'Kasir',
            steps: [
              `Ketuk ${u}nya, lalu ketuk **Selesai**. Periksa tagihannya, lalu ketuk **Selesai** sekali lagi.`,
              'Ketuk **Tagih**.',
              'Pilih cara bayar dan nominalnya, lalu ketuk **Proses Pembayaran**.',
            ],
            tip: 'Waktu yang sudah dihentikan tidak bisa dilanjutkan. Pastikan pelanggan memang sudah selesai.',
            shots: [{ file: o.foto.bayar, alt: 'Layar Pembayaran untuk sewa' }],
          },
          tutupKasir(`Masih ada ${u} yang dipakai? Aplikasi mengingatkan sebelum kasir ditutup.`),
        ],
      },
      hasil(laporan([`Buka **${o.unit}**, lalu **Riwayat sesi**, untuk melihat semua sewa yang sudah selesai.`])),
    ],
    problems: [
      { q: `${o.unit} tidak bisa dimulai`, a: `Belum ada tarifnya. Ketuk titik tiga di ${u} itu, buka ubah, pilih **Rental (PS, biliar)**, lalu centang tarifnya.` },
      { q: 'Tidak bisa memilih Bayar dulu', a: 'Sewa per jam dihitung di akhir. Untuk bayar di depan, pilih paket dengan waktu tetap.' },
      masalahUmum.kasirBelumBuka,
      masalahUmum.printer,
    ],
  };
};

export const biliar = sewaWaktu({ slug: 'biliar', name: 'Biliar', judul: 'biliar', kata: 'biliar', jenis: 'Biliar', unit: 'Meja', pakai: 'pelanggan memilih meja', contohUnit: 'Biliar 1', tarif: 'Meja Biliar (Per Jam)', contoh: '"Kopi Hitam", Rp8.000', foto: { denah: 'biliar/meja', mulai: 'biliar/mulai', sesi: 'biliar/sesi', bayar: 'biliar/bayar', tambah: 'biliar/tarif' } });
export const rentalPs = sewaWaktu({ slug: 'rental-ps', name: 'Rental PlayStation', judul: 'rental PlayStation', kata: 'ps', jenis: 'Rental PlayStation', unit: 'Unit', pakai: 'pelanggan memilih PS', contohUnit: 'PS 1', tarif: 'Paket 1 Jam', contoh: '"Popcorn Karamel", Rp15.000', foto: { denah: 'rental-ps/unit', mulai: 'rental-ps/mulai', sesi: 'rental-ps/sesi', bayar: 'biliar/bayar', tambah: 'rental-ps/tambah-unit', pilih: 'rental-ps/pilih' } });

export const rentalLain: UsahaGuide = {
  slug: 'rental-lain',
  name: 'Karaoke dan Penyewaan Lainnya',
  title: 'Cara pakai untuk karaoke dan penyewaan lainnya',
  desc: 'Dari pelanggan memilih ruangan sampai tagihannya lunas. Waktunya dihitung aplikasi, Anda tidak perlu mencatat jam.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Pelanggan datang. Buka Unit Berjalan, lalu mulai pemakaian.' },
    { who: 'Aplikasi', what: 'Waktu dan tagihannya berjalan sendiri.' },
    { who: 'Kasir', what: 'Ada pesanan makan atau minum? Tambahkan ke tagihan yang sama.' },
    { who: 'Kasir', what: 'Selesai. Ketuk Tagih, lalu terima pembayaran.' },
  ],
  flowShot: { file: 'rental-lain/berjalan', alt: 'Unit Berjalan dengan ruangan yang sedang dipakai dan yang belum ditagih', caption: 'Semua ruangan yang sedang dipakai ada di Unit Berjalan.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('karaoke', 'Penyewaan Lainnya'),
        tarifSewa('Room Kecil (Per Jam)'),
        barang({ title: 'Masukkan makanan dan minuman', menu: 'Produk', contoh: '"Paket Camilan Room", Rp65.000', tip: 'Lewati bagian ini bila Anda hanya menyewakan. Bila ada, tagihannya bisa digabung dengan sewa.' }),
        {
          id: 'unit',
          title: 'Tambahkan ruangan atau unit',
          who: 'Pemilik',
          steps: [
            'Buka **Lainnya › Unit**, lalu ketuk tombol **+**.',
            'Isi namanya, misalnya Room 5, lalu pilih **Rental (PS, biliar)**.',
            'Centang tarif yang boleh dipakai di **Pilihan sewa**. Boleh lebih dari satu.',
            'Ketuk **Tambah**, lalu ulangi untuk yang lain.',
          ],
          shots: [{ file: 'rental-lain/tambah-unit', alt: 'Formulir Tambah Unit Room 5 dengan dua pilihan sewa' }],
        },
        karyawan(peranKasir),
        qris(),
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari buka sampai tutup.',
      topics: [
        bukaKasir(),
        {
          id: 'mulai',
          title: 'Mulai pemakaian',
          who: 'Kasir',
          steps: [
            'Buka **Lainnya › Unit Berjalan**, lalu ketuk **Mulai Pemakaian**.',
            'Isi **Penanda** dengan nama ruangannya, misalnya Room 2.',
            'Ketuk tombol putar di tarif yang dipilih. Waktunya langsung berjalan.',
          ],
          tip: 'Lupa menekan Mulai? Di **Mulai sejak**, pilih 5 sampai 30 menit lalu, atau **Jam lain**.',
          shots: [{ file: 'rental-lain/mulai', alt: 'Panel Mulai Pemakaian untuk Room 2 dengan pilihan tarif' }],
        },
        {
          id: 'jajan',
          title: 'Tambah pesanan atau waktu',
          who: 'Kasir',
          steps: [
            'Di **Unit Berjalan**, cari ruangannya.',
            'Pesan makan atau minum? Ketuk **Tambah Pesanan**. Tagihannya jadi satu dengan sewa.',
            'Paketnya habis dan mau lanjut? Ketuk **Tambah Waktu**.',
          ],
          shots: [{ file: 'rental-lain/sesi', alt: 'Kartu Room 3 dengan tombol Tambah Pesanan, Tambah Waktu, dan Tagih' }],
        },
        {
          id: 'selesai',
          title: 'Tagih dan terima pembayaran',
          who: 'Kasir',
          steps: [
            'Ketuk **Tagih** di kartu ruangannya.',
            'Pilih **Tunai**, **QRIS**, atau **Transfer Bank**, lalu pilih nominalnya.',
            'Ketuk **Proses Pembayaran**, lalu cetak atau kirim struknya.',
          ],
          tip: 'Kartu bertanda **Belum ditagih** berarti waktunya sudah berhenti, tetapi uangnya belum diterima.',
          shots: [{ file: 'rental-lain/bayar', alt: 'Layar Pembayaran sewa ruangan yang sudah lunas' }],
        },
        tutupKasir('Masih ada ruangan yang dipakai? Tagih dulu sebelum menutup kasir.'),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Tarif tidak muncul saat mulai pemakaian', a: 'Produk sewanya belum ditagih per waktu. Buka produknya, lalu di **Ditagih per waktu** pilih **Meter (maju)** atau **Paket (mundur)**.' },
    masalahUmum.kasirBelumBuka,
    masalahUmum.printer,
  ],
};

export const rentalMobil: UsahaGuide = {
  slug: 'rental-mobil',
  name: 'Rental Mobil',
  title: 'Cara pakai untuk rental mobil',
  desc: 'Dari mobil dipesan, diserahkan, sampai kembali dan lunas, lengkap dengan jaminan dan foto kondisinya.',
  ...versi,
  flow: [
    { who: 'Kasir', what: 'Penyewa memesan. Pilih mobil dan tanggalnya, lalu catat uang mukanya.' },
    { who: 'Kasir', what: 'Mobil diambil. Catat jaminan, kilometer, bensin, dan foto kondisinya.' },
    { who: 'Kasir', what: 'Mobil kembali. Bandingkan kondisinya, lalu terima sisa pembayaran.' },
    { who: 'Kasir', what: 'Hitung uang di laci dan selesai jaga.' },
  ],
  flowShot: { file: 'rental-mobil/jalan', alt: 'Daftar mobil dengan satu unit yang sedang disewa', caption: 'Setiap mobil menunjukkan penyewa, sisa waktu, dan jadwal 7 hari ke depan.' },
  chapters: [
    {
      title: 'Persiapan',
      desc: 'Dikerjakan pemilik, cukup sekali.',
      topics: [
        daftar('sewa mobil', 'Rental Mobil'),
        {
          id: 'unit',
          title: 'Tambahkan mobil dan tarifnya',
          who: 'Pemilik',
          steps: [
            'Buka **Rental Mobil**, pilih **Unit**, lalu ketuk **Tambah Unit**.',
            'Isi nama dan plat mobilnya, misalnya "Avanza AB 1284 KZ".',
            'Isi tarif per hari. Tarif 12 jam, tarif sopir, dan denda telat boleh dikosongkan.',
            'Ketuk **Simpan**. Ulangi untuk mobil lainnya.',
          ],
          tip: 'Denda telat dihitung sendiri saat mobil kembali, jadi tidak perlu berdebat soal jam.',
          shots: [
            { file: 'rental-mobil/unit', alt: 'Formulir Tambah Unit Avanza dengan tarif per hari dan denda telat' },
            { file: 'rental-mobil/daftar-unit', alt: 'Daftar dua mobil yang disewakan' },
          ],
        },
        barang({ title: 'Masukkan barang tambahan', menu: 'Produk', contoh: '"Jas Hujan", Rp30.000', tip: 'Lewati bagian ini bila Anda hanya menyewakan mobil.' }),
        karyawan(peranKasir),
        qris(),
      ],
    },
    {
      title: 'Setiap hari',
      desc: 'Urutan kerja dari mobil dipesan sampai kembali.',
      topics: [
        {
          id: 'sewa',
          title: 'Catat sewa',
          who: 'Kasir',
          steps: [
            'Buka **Rental Mobil**, lalu ketuk **Sewa** di mobil yang tersedia.',
            'Atur tanggal ambil dan **Lama sewa**. Totalnya langsung dihitung.',
            'Pakai sopir, diantar, atau dijemput? Nyalakan pilihannya.',
            'Isi nama penyewa, nomor HP, dan nomor KTP atau SIM.',
            'Ada uang muka? Isi jumlahnya, lalu ketuk **Simpan**.',
          ],
          shots: [{ file: 'rental-mobil/sewa', alt: 'Formulir Sewa Baru Avanza selama 2 hari' }],
        },
        bukaKasir('Cukup sekali per giliran. Menerima uang muka atau pelunasan sesudahnya tidak ditanya lagi.', JAGA),
        {
          id: 'serah',
          title: 'Serahkan mobil',
          who: 'Kasir',
          steps: [
            'Penyewa datang mengambil? Ketuk **Serah Terima** di mobilnya.',
            'Isi jaminan bila ada. Uangnya dicatat sebagai titipan, bukan penjualan.',
            'Isi kilometer, bensin, dan kondisi mobil saat berangkat.',
            'Foto semua sisi mobil, lalu ketuk **Serah Terima**.',
          ],
          tip: 'Fotonya jadi bukti bila ada baret baru saat mobil kembali.',
          shots: [{ file: 'rental-mobil/serah', alt: 'Formulir Serah terima unit dengan jaminan, kilometer, dan foto kondisi' }],
        },
        {
          id: 'kembali',
          title: 'Mobil kembali',
          who: 'Kasir',
          steps: [
            'Ketuk **Pengembalian** di mobilnya.',
            'Isi kilometer, bensin, dan kondisinya. Foto sisi yang sama seperti saat berangkat.',
            'Uang jaminan dikembalikan sekarang? Nyalakan **Kembalikan jaminan sekarang** supaya tercatat keluar dari laci.',
            'Ketuk **Pengembalian**. Sisa tagihannya langsung muncul.',
          ],
          shots: [{ file: 'rental-mobil/kembali', alt: 'Formulir Mobil kembali dengan kilometer, bensin, dan foto' }],
        },
        {
          id: 'lunas',
          title: 'Terima sisa pembayaran',
          who: 'Kasir',
          steps: [
            'Di **Terima Pembayaran**, pilih **Tunai**, **QRIS**, atau **Transfer Bank**.',
            'Ketuk **Uang Pas**, atau ketik uang yang diterima.',
            'Ketuk tombol **Bayar** di bawah, lalu cetak struknya bila perlu.',
          ],
          shots: [{ file: 'rental-mobil/tagih', alt: 'Terima Pembayaran dengan sisa tagihan Rp500.000' }],
        },
        tutupKasir('Jaminan yang belum dikembalikan masih ada di laci, jadi ikut dihitung.', JAGA),
      ],
    },
    hasil(laporan()),
  ],
  problems: [
    { q: 'Mobil tidak bisa disewa di tanggal itu', a: 'Sudah ada sewa lain di tanggal yang sama. Lihat **7 hari ke depan** di kartu mobilnya, lalu pilih tanggal atau mobil lain.' },
    { q: 'Diminta mengisi Modal Awal saat menerima uang', a: 'Itu tanda mulai jaga. Isi uang yang ada di laci, lalu ketuk **Mulai Jaga**.' },
    masalahUmum.printer,
  ],
};
