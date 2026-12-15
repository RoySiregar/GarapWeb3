import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/lib/cache';
import { Checklist } from '@/components/Checklist';
import { Disclaimer } from '@/components/Disclaimer';
import { absoluteUrl, siteBase } from '@/lib/seo';
import { renderMarkdown } from '@/lib/markdown';
import {
  CATEGORY_LABEL,
  CATEGORY_PILL,
  STATUS_META,
  REWARD_META,
  COST_LABEL,
  DIFFICULTY_META,
  initials,
} from '@/lib/format';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !project.published) return { title: 'Garapan tidak ditemukan' };

  return {
    title: project.name,
    description: project.shortDesc,
    alternates: { canonical: `/garapan/${project.slug}` },
    openGraph: {
      type: 'article',
      title: project.name,
      description: project.shortDesc,
      url: absoluteUrl(`/garapan/${project.slug}`),
    },
    twitter: {
      card: 'summary_large_image',
      title: project.name,
      description: project.shortDesc,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project || !project.published) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: project.name,
        description: project.shortDesc,
        url: absoluteUrl(`/garapan/${project.slug}`),
        isPartOf: { '@type': 'WebSite', name: 'GarapWeb3', url: siteBase() },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteBase() },
          {
            '@type': 'ListItem',
            position: 2,
            name: project.name,
            item: absoluteUrl(`/garapan/${project.slug}`),
          },
        ],
      },
    ],
  };

  const status = STATUS_META[project.status] ?? STATUS_META.ACTIVE;
  const reward = REWARD_META[project.rewardType] ?? REWARD_META.POTENTIAL;
  const category = CATEGORY_PILL[project.category] ?? CATEGORY_PILL.AIRDROP;
  const difficulty = DIFFICULTY_META[project.difficulty] ?? DIFFICULTY_META.EASY;

  const links = [
    { href: project.websiteUrl, label: 'Website' },
    { href: project.telegramUrl, label: 'Telegram' },
    { href: project.xUrl, label: 'X / Twitter' },
    { href: project.referralUrl, label: 'Daftar via Referral' },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));

  return (
    <article className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/" className="text-sm text-violet-300 hover:text-violet-200">
        ← Semua garapan
      </Link>

      <header className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="h-14 w-14 shrink-0 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center overflow-hidden text-sm font-bold text-zinc-400">
            {project.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.logoUrl} alt={project.name} className="h-full w-full object-cover" />
            ) : (
              initials(project.name)
            )}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{project.name}</h1>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${status.pill}`}>
                {status.label}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${reward.pill}`}>
                {reward.label}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${category}`}>
                {CATEGORY_LABEL[project.category] ?? project.category}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border border-zinc-700 text-zinc-400">
                {COST_LABEL[project.costType] ?? project.costType}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border border-zinc-700 ${difficulty.pill}`}>
                {difficulty.label}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-zinc-300">{project.shortDesc}</p>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          {project.networks.map((n) => (
            <span key={n} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
              {n}
            </span>
          ))}
          {project.rewardNote && <span className="text-amber-300">{project.rewardNote}</span>}
        </div>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="px-3 py-2 rounded-lg text-xs font-semibold border border-violet-500/40 text-violet-200 hover:bg-violet-500/10 transition"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Deskripsi &amp; Potensi</h2>
        <div
          className="rich-text"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(project.description) }}
        />
        {project.backers.length > 0 && (
          <div className="pt-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">Backer / Investor</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.backers.map((b) => (
                <span key={b} className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300">
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 space-y-4">
        <h2 className="text-lg font-bold text-white">Panduan Langkah demi Langkah</h2>
        <Checklist
          slug={project.slug}
          steps={project.steps.map((s) => ({
            id: s.id,
            order: s.order,
            title: s.title,
            description: s.description,
            link: s.link,
          }))}
        />
      </section>

      <Disclaimer />
    </article>
  );
}
