/**
 * Panduan bergambar per jenis usaha.
 *
 * Satu sumber untuk halaman /panduan/usaha/<slug> dan PDF-nya
 * (npm run panduan:usaha). Setiap langkah dan gambar berasal dari aplikasi yang
 * dijalankan dengan toko contoh, bukan dari ingatan. Label tombol ditulis persis
 * seperti di aplikasi, diapit ** supaya tampil tebal.
 */
export type Shot = {
  /** Nama berkas di /public/images/panduan/<slug>/, tanpa ekstensi. Pakai "umum/<nama>" untuk gambar bersama. */
  file: string;
  alt: string;
  caption?: string;
};

export type UsahaTopic = {
  id: string;
  title: string;
  /** Siapa yang mengerjakan, mis. "Kasir". */
  who?: string;
  intro?: string;
  steps: string[];
  tip?: string;
  shots: Shot[];
};

export type UsahaChapter = { title: string; desc: string; topics: UsahaTopic[] };

export type UsahaGuide = {
  slug: string;
  name: string;
  title: string;
  desc: string;
  /** Alur sehari-hari dalam beberapa baris, tampil paling atas. */
  flow: { who: string; what: string }[];
  flowShot: Shot;
  chapters: UsahaChapter[];
  problems: { q: string; a: string }[];
  appVersion: string;
  updated: string;
};
