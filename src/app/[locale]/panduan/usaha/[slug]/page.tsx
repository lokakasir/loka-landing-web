import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { Fragment } from 'react';
import { FileDown, Lightbulb } from 'lucide-react';

import { LOCALES, type Locale } from '@/data/localized';
import { siteDetails } from '@/data/siteDetails';
import { siteLinks } from '@/data/site/links';
import { getPanduanCopy } from '@/data/site/panduan';
import { USAHA_GUIDES, getUsahaGuide, usahaGuideImage, usahaGuidePdf, usahaGuideSize, type Shot, type UsahaTopic } from '@/data/site/panduanUsaha';
import { alternatesFor } from '@/lib/hreflang';
import { Breadcrumb, ButtonLink, WhatsAppIcon } from '@/components/site/ui';
import PanduanShell from '@/components/site/panduan/PanduanShell';

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap(locale => USAHA_GUIDES.map(g => ({ locale, slug: g.slug })));
}

async function resolve(params: Params['params']) {
  const { locale, slug } = await params;
  const guide = getUsahaGuide(slug);
  if (!(LOCALES as readonly string[]).includes(locale) || !guide) notFound();
  return { locale: locale as Locale, guide };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, guide } = await resolve(params);
  return {
    title: `${guide.title} | ${siteDetails.siteName}`,
    description: guide.desc,
    alternates: alternatesFor(locale, `/panduan/usaha/${guide.slug}`),
  };
}

function pdfSize(slug: string) {
  try {
    const mb = statSync(join(process.cwd(), 'public', usahaGuidePdf(slug))).size / (1024 * 1024);
    return ` (${mb.toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB)`;
  } catch {
    return '';
  }
}

/** `**label**` menjadi tebal, sama seperti di PDF-nya. */
const rich = (text: string) =>
  text.split('**').map((part, i) => (i % 2 ? <b key={i} className="font-semibold text-ink">{part}</b> : <Fragment key={i}>{part}</Fragment>));

function Figure({ slug, shot, eager }: { slug: string; shot: Shot; eager?: boolean }) {
  const { w, h } = usahaGuideSize(slug, shot.file);
  const wide = w / h > 1.25;
  return (
    <figure className={wide ? 'w-full' : 'w-full max-w-[280px] min-w-0 sm:flex-1'}>
      <Image
        src={usahaGuideImage(slug, shot.file)}
        alt={shot.alt}
        width={w}
        height={h}
        priority={eager}
        sizes={wide ? '(min-width: 1024px) 760px, 100vw' : '280px'}
        className="h-auto w-full rounded-xl border border-line"
      />
      {shot.caption && <figcaption className="mt-2 text-sm leading-snug text-body">{shot.caption}</figcaption>}
    </figure>
  );
}

function Topic({ slug, topic }: { slug: string; topic: UsahaTopic }) {
  return (
    <section id={topic.id} className="flex scroll-mt-28 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-xl leading-snug font-bold md:text-[22px]">{topic.title}</h3>
        {topic.who && <p className="text-sm font-semibold text-brand">Dikerjakan {topic.who}</p>}
      </div>
      {topic.intro && <p className="text-[15px] leading-relaxed text-body md:text-base">{rich(topic.intro)}</p>}
      <ol className="flex flex-col gap-3">
        {topic.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3 text-[15px] leading-[1.6] text-body md:text-base">
            <span className="w-5 shrink-0 font-bold text-brand tabular-nums">{i + 1}</span>
            <span>{rich(step)}</span>
          </li>
        ))}
      </ol>
      {topic.tip && (
        <p className="flex items-start gap-3 rounded-xl bg-warn-soft p-4 text-sm leading-[1.6] md:text-[15px]">
          <Lightbulb size={20} aria-hidden className="mt-0.5 shrink-0 text-[#b7791f]" />
          <span>{rich(topic.tip)}</span>
        </p>
      )}
      {topic.shots.length > 0 && (
        <div className="flex flex-wrap items-start gap-4">
          {topic.shots.map(s => <Figure key={s.file} slug={slug} shot={s} />)}
        </div>
      )}
    </section>
  );
}

export default async function UsahaGuidePage({ params }: Params) {
  const { locale, guide } = await resolve(params);
  const l = siteLinks(locale);
  const c = getPanduanCopy(locale);

  return (
    <PanduanShell locale={locale} active={`usaha/${guide.slug}`}>
      <article className="flex flex-col gap-10 md:gap-12">
        <header className="flex flex-col gap-4">
          <Breadcrumb items={[{ label: c.crumb, href: l.panduan }, { label: c.usahaTitle }, { label: guide.name }]} />
          <h1 className="text-[30px] leading-[1.2] font-bold tracking-[-0.02em] md:text-[40px]">{guide.title}</h1>
          <p className="text-base leading-[1.7] text-body md:text-[17px]">{guide.desc}</p>
          <div>
            <a href={usahaGuidePdf(guide.slug)} download className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink/90">
              <FileDown size={18} aria-hidden />{c.pdfCta}{pdfSize(guide.slug)}
            </a>
          </div>
        </header>

        <section className="flex flex-col gap-5">
          <h2 className="text-2xl leading-tight font-bold md:text-[28px]">Alur dalam satu halaman</h2>
          <dl className="border-t border-line">
            {guide.flow.map(f => (
              <div key={f.what} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="font-semibold text-brand">{f.who}</dt>
                <dd className="text-[15px] leading-relaxed text-body md:text-base">{rich(f.what)}</dd>
              </div>
            ))}
          </dl>
          <Figure slug={guide.slug} shot={guide.flowShot} eager />
        </section>

        <nav aria-label="Isi panduan" className="flex flex-col gap-4 rounded-2xl bg-soft p-5 md:p-6">
          <p className="text-[17px] font-bold">Isi panduan</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {guide.chapters.map(ch => (
              <div key={ch.title} className="flex flex-col gap-1.5">
                <p className="text-sm font-semibold">{ch.title}</p>
                <ul className="flex flex-col">
                  {ch.topics.map(t => <li key={t.id}><a href={`#${t.id}`} className="block py-1 text-[15px] text-brand hover:underline">{t.title}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {guide.chapters.map(ch => (
          <div key={ch.title} className="flex flex-col gap-8 md:gap-10">
            <div className="border-b-2 border-brand pb-3">
              <h2 className="text-2xl leading-tight font-bold md:text-[28px]">{ch.title}</h2>
              <p className="mt-1 text-[15px] text-body md:text-base">{ch.desc}</p>
            </div>
            {ch.topics.map(t => <Topic key={t.id} slug={guide.slug} topic={t} />)}
          </div>
        ))}

        <section className="flex flex-col gap-5">
          <h2 className="border-b-2 border-brand pb-3 text-2xl leading-tight font-bold md:text-[28px]">Kalau ada yang macet</h2>
          <dl className="flex flex-col gap-5">
            {guide.problems.map(p => (
              <div key={p.q} className="flex flex-col gap-1">
                <dt className="text-[17px] font-bold">{p.q}</dt>
                <dd className="text-[15px] leading-relaxed text-body md:text-base">{rich(p.a)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="flex flex-col gap-4 rounded-2xl bg-soft p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex flex-col gap-1">
            <p className="text-[17px] font-bold">{c.helpTitle}</p>
            <p className="text-sm leading-relaxed text-body">{c.helpDesc}</p>
          </div>
          <ButtonLink href={l.whatsapp(`Halo tim Loka, saya butuh bantuan memakai Loka Kasir untuk ${guide.name}.`)} tone="whatsapp" icon={<WhatsAppIcon />} className="shrink-0">{c.helpCta}</ButtonLink>
        </div>
      </article>
    </PanduanShell>
  );
}
