import { cuciMobil } from './cuci-mobil';
import { bengkel, jasaLain, laundry, percetakan, salon, servisHp } from './jasa';
import { kafe, katering, kulinerLain, restoran } from './kuliner';
import { gym, renang } from './member';
import { badminton, biliar, futsal, padel, rentalLain, rentalMobil, rentalPs } from './sewa';
import { apotek, fashion, konterPulsa, minimarket, tokoBangunan, tokoLain } from './toko';
import type { UsahaGuide } from './types';
import ukuran from './ukuran.json';

export type { Shot, UsahaChapter, UsahaGuide, UsahaTopic } from './types';

export const USAHA_GUIDES: UsahaGuide[] = [
  restoran, kafe, katering, kulinerLain,
  minimarket, fashion, apotek, tokoBangunan, konterPulsa, tokoLain,
  laundry, salon, bengkel, cuciMobil, servisHp, gym, renang, percetakan, jasaLain,
  padel, futsal, badminton, biliar, rentalPs, rentalMobil, rentalLain,
];

/** Urutan dan kelompoknya mengikuti pilihan Jenis Bisnis di aplikasi. */
export const USAHA_GROUPS = [
  { title: 'Kuliner', slugs: ['restoran', 'kafe', 'katering', 'kuliner-lain'] },
  { title: 'Toko', slugs: ['minimarket', 'fashion', 'apotek', 'toko-bangunan', 'konter-pulsa', 'toko-lain'] },
  { title: 'Jasa', slugs: ['laundry', 'salon', 'bengkel', 'cuci-mobil', 'servis-hp', 'gym', 'renang', 'percetakan', 'jasa-lain'] },
  { title: 'Penyewaan', slugs: ['padel', 'futsal', 'badminton', 'biliar', 'rental-ps', 'rental-mobil', 'rental-lain'] },
];

export const getUsahaGuide = (slug: string) => USAHA_GUIDES.find(g => g.slug === slug);
export const usahaGuidePdf = (slug: string) => `/downloads/panduan/${slug}.pdf`;
export const usahaGuideImage = (slug: string, file: string) => `/images/panduan/${file.includes('/') ? file : `${slug}/${file}`}.webp`;

/** Ukuran asli gambar, ditulis scripts/panduan-usaha/gambar.mjs. */
export const usahaGuideSize = (slug: string, file: string) => {
  const [w, h] = (ukuran as Record<string, number[]>)[file.includes('/') ? file : `${slug}/${file}`] ?? [900, 1800];
  return { w, h };
};

/** Panduan yang cocok untuk halaman pemasaran /usaha/<slug>. */
const GUIDE_FOR_BUSINESS: Record<string, string> = {
  kafe: 'kafe', resto: 'restoran', toko: 'minimarket', warung: 'kuliner-lain', gym: 'gym', renang: 'renang',
  'rental-ps': 'rental-ps', 'rental-mobil': 'rental-mobil', laundry: 'laundry', salon: 'salon', bengkel: 'bengkel', lapangan: 'padel',
};
export const guideForBusiness = (business: string) => getUsahaGuide(GUIDE_FOR_BUSINESS[business] ?? '');
