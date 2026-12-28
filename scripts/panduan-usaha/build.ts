/**
 * Membuat public/downloads/panduan/<slug>.pdf dari src/data/site/panduanUsaha.
 *
 * npm run panduan:usaha [slug]
 * Butuh Google Chrome (atau CHROME_PATH).
 */
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

import { USAHA_GUIDES, usahaGuideImage, usahaGuidePdf, type Shot, type UsahaGuide, type UsahaTopic } from '@/data/site/panduanUsaha';
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY, siteLinks } from '@/data/site/links';

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, '../../public');
const run = promisify(execFile);
const asset = (name: string) => pathToFileURL(join(here, 'huruf', name)).href;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

type Sized = Shot & { src: string; w: number; h: number };
async function sized(slug: string, s: Shot): Promise<Sized> {
  // JPEG disalin apa adanya ke PDF; WebP dibongkar dulu dan membuatnya besar.
  const { data, info } = await sharp(join(publicDir, usahaGuideImage(slug, s.file))).jpeg({ quality: 84, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  return { ...s, src: `data:image/jpeg;base64,${data.toString('base64')}`, w: info.width, h: info.height };
}

const figure = (s: Sized, style: string) =>
  `<figure style="${style}"><img src="${s.src}" alt="${esc(s.alt)}">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}</figure>`;

/** Ukuran dalam mm. Tinggi gambar tegak dibatasi supaya satu topik muat di satu halaman. */
const MAX_TALL = 106;
const CONTENT = 178;
const WIDE = 150;

async function topicHtml(slug: string, t: UsahaTopic) {
  const shots = await Promise.all(t.shots.map(s => sized(slug, s)));
  const wide = shots.filter(s => s.w / s.h > 1.25 && s.w >= 1300);
  const small = shots.filter(s => !wide.includes(s));
  const steps = `<ol>${t.steps.map(s => `<li><span>${rich(s)}</span></li>`).join('')}</ol>`;
  const tip = t.tip ? `<p class="tip">${rich(t.tip)}</p>` : '';
  const head = `<header><h3 id="${t.id}">${esc(t.title)}</h3>${t.who ? `<p class="who">${esc(t.who)}</p>` : ''}</header>${t.intro ? `<p class="intro">${rich(t.intro)}</p>` : ''}`;
  const tall = small.filter(s => s.h > s.w * 1.15);
  // Dua layar HP atau lebih dijajarkan di bawah langkahnya; satu layar di sampingnya.
  const beside = tall.length > 1 ? undefined : (tall[0] ?? small[0]);
  const below = small.filter(s => s !== beside);
  const text = `${steps}${tip}`;
  const main = beside
    ? `<div class="cols"><div class="text">${text}</div>${figure(beside, `width:${Math.min(68, (MAX_TALL * beside.w) / beside.h).toFixed(1)}mm`)}</div>`
    : text;
  const fit = below.length ? Math.min(MAX_TALL, (CONTENT - 6 * (below.length - 1)) / below.reduce((n, s) => n + s.w / s.h, 0)) : 0;
  const row = below.length ? `<div class="row">${below.map(s => figure(s, `width:${Math.min(100, (fit * s.w) / s.h).toFixed(1)}mm`)).join('')}</div>` : '';
  return `<article>${head}${main}${wide.map(s => figure(s, `width:${WIDE}mm`)).join('')}${row}</article>`;
}

async function buildHtml(g: UsahaGuide, pages: Map<string, number>) {
  const l = siteLinks('id');
  const flowShot = await sized(g.slug, g.flowShot);
  const chapters = await Promise.all(g.chapters.map(async (c, i) => {
    const topics = await Promise.all(c.topics.map(t => topicHtml(g.slug, t)));
    const title = `<div class="bab" id="bab-${i + 1}"><h2>${esc(c.title)}</h2><p>${esc(c.desc)}</p></div>`;
    return `<section>${topics.map((t, j) => (j === 0 ? t.replace('<article>', `<article>${title}`) : t)).join('')}</section>`;
  }));
  const line = (id: string, label: string, cls = '') =>
    `<a class="${cls}" href="#${id}"><span>${esc(label)}</span><span>${pages.get(id) ?? ''}</span></a>`;
  const toc = [
    line('alur', 'Alur dalam satu halaman', 'b'),
    ...g.chapters.map(c => `<hr>${c.topics.map(t => line(t.id, t.title)).join('')}`),
    `<hr>${line('masalah', 'Kalau ada yang macet', 'b')}`,
  ].join('');
  const teeth = Array.from({ length: 41 }, (_, i) => `${(i * 2.5).toFixed(2)}% ${i % 2 ? '100%' : '0'}`).join(', ');

  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(g.title)} | Loka Kasir</title><style>
  @font-face { font-family: Jakarta; font-weight: 400; src: url(${asset('PlusJakartaSans-Regular.ttf')}); }
  @font-face { font-family: Jakarta; font-weight: 600; src: url(${asset('PlusJakartaSans-SemiBold.ttf')}); }
  @font-face { font-family: Jakarta; font-weight: 700; src: url(${asset('PlusJakartaSans-Bold.ttf')}); }
  @page { size: A4; margin: 15mm 16mm 17mm; @bottom-left { content: "Loka Kasir untuk ${esc(g.name)}"; font: 9pt Jakarta; color: #5b6478; } @bottom-right { content: counter(page); font: 600 10pt Jakarta; color: #5b6478; } }
  @page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
  * { box-sizing: border-box; }
  body { margin: 0; font: 11.5pt/1.55 Jakarta, sans-serif; color: #0e1530; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
  b { font-weight: 700; }
  p, h1, h2, h3, ol, figure { margin: 0; padding: 0; }

  .cover { page: cover; height: 296.5mm; background: #1b5ae8; color: #fff; padding: 18mm 20mm 0; position: relative; overflow: hidden; break-after: page; }
  .cover .logo { height: 9mm; display: block; }
  .cover h1 { font-size: 33pt; line-height: 1.14; font-weight: 700; letter-spacing: -.02em; margin: 14mm 0 4mm; max-width: 160mm; }
  .cover .sub { font-size: 13pt; line-height: 1.5; max-width: 140mm; }
  .slot { position: absolute; left: 0; right: 0; bottom: 0; height: 15mm; background: #1546c0; }
  .slot::before { content: ""; position: absolute; left: 25mm; right: 25mm; top: 4mm; height: 5mm; border-radius: 3mm; background: #0a2a78; }
  .nota { position: absolute; left: 32mm; right: 32mm; bottom: 8.5mm; background: #fff; color: #0e1530; padding: 13mm 12mm 7mm; }
  .nota::before { content: ""; position: absolute; left: 0; right: 0; top: -2.9mm; height: 3mm; background: #fff; clip-path: polygon(0 100%, ${teeth}, 100% 100%); }
  .nota .kepala { text-align: center; font-weight: 700; font-size: 14pt; margin-bottom: 1mm; }
  .nota .info { display: flex; justify-content: space-between; color: #5b6478; font-size: 9.5pt; margin-bottom: 3mm; }
  .nota hr { border: 0; border-top: .35mm dashed #8d95a8; margin: 1.6mm 0; }
  .nota a { display: flex; justify-content: space-between; gap: 6mm; font-size: 10.4pt; line-height: 1.72; }
  .nota a span:last-child { font-variant-numeric: tabular-nums; }
  .nota a.b { font-weight: 700; }

  section { break-before: page; }
  .bab { border-bottom: .6mm solid #1b5ae8; padding-bottom: 3mm; margin-bottom: 6mm; }
  .bab h2, #alur { font-size: 22pt; line-height: 1.2; letter-spacing: -.015em; }
  .bab p { color: #48516a; margin-top: 1mm; }
  article { break-inside: avoid; margin-bottom: 9mm; }
  article header { display: flex; align-items: baseline; justify-content: space-between; gap: 6mm; margin-bottom: 2.5mm; }
  h3 { font-size: 15pt; line-height: 1.3; }
  .who { color: #1b5ae8; font-weight: 600; font-size: 10.5pt; white-space: nowrap; }
  .intro { color: #48516a; margin-bottom: 2.5mm; }
  ol { list-style: none; counter-reset: n; }
  ol li { counter-increment: n; position: relative; padding-left: 9mm; margin-bottom: 2.6mm; break-inside: avoid; }
  ol li::before { content: counter(n); position: absolute; left: 0; top: .2mm; font-weight: 700; color: #1b5ae8; font-size: 13pt; line-height: 1.35; }
  .tip { background: #eef2fd; border-radius: 2mm; padding: 3mm 4mm; margin-top: 3.5mm; font-size: 10.8pt; }
  .cols { display: flex; gap: 8mm; align-items: flex-start; }
  .cols .text { flex: 1; min-width: 0; }
  figure { flex: none; margin-top: 4mm; }
  .cols figure { margin-top: 0; }
  figure img { display: block; width: 100%; border: .3mm solid #d5daE6; border-radius: 2mm; }
  figcaption { color: #48516a; font-size: 9.5pt; margin-top: 1.5mm; }
  .row { display: flex; gap: 6mm; align-items: flex-start; }

  table { width: 100%; border-collapse: collapse; margin: 5mm 0 3mm; }
  td { padding: 3.2mm 0; border-bottom: .3mm solid #d5dae6; vertical-align: top; }
  td:first-child { width: 42mm; font-weight: 700; color: #1b5ae8; padding-right: 4mm; }
  dl { margin: 0; }
  dt { font-weight: 700; font-size: 12.5pt; margin-bottom: .8mm; }
  dd { margin: 0 0 5mm; }
  .bantuan { border-top: .35mm dashed #8d95a8; margin-top: 8mm; padding-top: 6mm; break-inside: avoid; }
  .bantuan h3 { margin-bottom: 1.5mm; }
  .bantuan a { font-weight: 600; color: #1b5ae8; }
  </style></head><body>
  <div class="cover">
    <img class="logo" src="${asset('logo_white.svg')}" alt="Loka Kasir">
    <h1>${esc(g.title)}</h1>
    <p class="sub">${esc(g.desc)}</p>
    <div class="slot"></div>
    <nav class="nota"><p class="kepala">Isi panduan</p><p class="info"><span>${esc(g.updated)}</span><span>Loka Kasir ${esc(g.appVersion)}</span></p>${toc}</nav>
  </div>
  <section>
    <h2 id="alur">Alur dalam satu halaman</h2>
    <table>${g.flow.map(f => `<tr><td>${esc(f.who)}</td><td>${rich(f.what)}</td></tr>`).join('')}</table>
    ${figure(flowShot, flowShot.w > flowShot.h ? 'width:100%' : 'width:80mm')}
    <p class="tip">Tanda <b>›</b> artinya "lalu ketuk". Di tablet, menu ada di sisi kiri layar. Di HP, sebagian menu ada di <b>Lainnya</b>.</p>
  </section>
  ${chapters.join('')}
  <section>
    <div class="bab"><h2 id="masalah">Kalau ada yang macet</h2><p>Coba ini dulu sebelum menghubungi kami.</p></div>
    <dl>${g.problems.map(p => `<dt>${esc(p.q)}</dt><dd>${rich(p.a)}</dd>`).join('')}</dl>
    <div class="bantuan"><h3>Masih bingung?</h3>
    <p>Hubungi tim Loka Kasir lewat WhatsApp <a href="${l.whatsapp(`Halo tim Loka, saya butuh bantuan memakai Loka Kasir untuk ${g.name}.`)}">${WHATSAPP_DISPLAY}</a> atau email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. Panduan ini juga bisa dibuka di <a href="https://lokakasir.id/panduan/usaha/${g.slug}">lokakasir.id/panduan/usaha/${g.slug}</a>.</p></div>
  </section>
  </body></html>`;
}

/** Halaman tujuan setiap tautan #id di daftar isi, dibaca dari /Dests PDF-nya. */
function readPages(pdf: Buffer) {
  const s = pdf.toString('latin1');
  const obj = (n: number) => {
    const at = s.search(new RegExp(`(?:^|[\\r\\n])${n} 0 obj\\b`));
    return at < 0 ? '' : s.slice(at, s.indexOf('endobj', at));
  };
  const ref = (body: string, key: string) => Number(new RegExp(`/${key}\\s+(\\d+) 0 R`).exec(body)?.[1] ?? NaN);
  const catalog = obj(Number(/(\d+) 0 obj\s*<<\s*\/Type\s*\/Catalog/.exec(s)?.[1] ?? NaN));
  const order: number[] = [];
  const walk = (n: number) => {
    const body = obj(n);
    if (!/\/Type\s*\/Pages\b/.test(body)) return void order.push(n);
    for (const m of (/\/Kids\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '').matchAll(/(\d+) 0 R/g)) walk(Number(m[1]));
  };
  walk(ref(catalog, 'Pages'));
  const pages = new Map<string, number>();
  for (const m of obj(ref(catalog, 'Dests')).matchAll(/\/([^\s[\]/<>()]+)\s*\[\s*(\d+) 0 R/g)) pages.set(m[1], order.indexOf(Number(m[2])) + 1);
  return { pages, total: order.length };
}

const chrome = process.env.CHROME_PATH ?? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
if (!chrome) throw new Error('Chrome tidak ditemukan. Setel CHROME_PATH.');

async function build(g: UsahaGuide) {
  const outFile = join(publicDir, usahaGuidePdf(g.slug));
  mkdirSync(dirname(outFile), { recursive: true });
  const work = join(tmpdir(), `panduan-usaha-${process.pid}-${g.slug}`);
  mkdirSync(work, { recursive: true });
  const html = join(work, 'panduan.html');
  try {
    let pages = new Map<string, number>();
    let total = 0;
    for (let pass = 0; pass < 2; pass++) {
      writeFileSync(html, await buildHtml(g, pages));
      await run(chrome!, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--generate-pdf-document-outline', '--allow-file-access-from-files', `--user-data-dir=${join(work, 'profil')}`, `--print-to-pdf=${outFile}`, pathToFileURL(html).href]);
      ({ pages, total } = readPages(readFileSync(outFile)));
    }
    const missing = ['alur', 'masalah', ...g.chapters.flatMap(c => c.topics.map(t => t.id))].filter(id => !pages.get(id));
    if (missing.length) throw new Error(`${g.slug}: halaman tidak ditemukan untuk ${missing.join(', ')}`);
    console.log(`✅ ${g.slug}: ${total} halaman, ${(statSync(outFile).size / 1048576).toFixed(1)} MB`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

const only = process.argv[2];
const todo = USAHA_GUIDES.filter(g => !only || g.slug === only);
if (!todo.length) throw new Error(`Tidak ada panduan "${only}".`);
for (let i = 0; i < todo.length; i += 3) await Promise.all(todo.slice(i, i + 3).map(build));
