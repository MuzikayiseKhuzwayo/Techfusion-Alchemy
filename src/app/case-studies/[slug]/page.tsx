import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calculator, Calendar, ShieldCheck } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies-data";
import { SITE_CONFIG, getCalendlyUrl } from "@/lib/site-config";
import { AlchemyCallout } from "@/components/research/AlchemyCallout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  const canonical = `${SITE_CONFIG.url}/case-studies/${study.slug}`;
  return {
    title: `${study.client} — ${study.tagline}`,
    description: `${study.outcome} ${study.verifiedReference}.`,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: `${study.client} | Techfusion Automata Case Study`,
      description: study.outcome,
      publishedTime: study.publishedDate,
      modifiedTime: "2026-12-08",
      authors: [SITE_CONFIG.founder.shortName],
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: `${study.client} — ${study.tagline}`,
        },
      ],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const canonicalUrl = `${SITE_CONFIG.url}/case-studies/${study.slug}`;
  const calendlyUrl = getCalendlyUrl(`case_study_${study.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline: `${study.client} — ${study.tagline}`,
        description: study.outcome,
        datePublished: study.publishedDate,
        dateModified: "2026-12-08",
        author: { "@id": `${SITE_CONFIG.url}/#muzikayise-khuzwayo` },
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
        mainEntityOfPage: canonicalUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: `${SITE_CONFIG.url}/case-studies`,
          },
          { "@type": "ListItem", position: 3, name: study.client, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-10">
        <div className="space-y-5">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Verified Case Studies</span>
          </Link>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>
                {study.badge} · {study.geography}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-white text-balance">
              {study.client}: {study.tagline}
            </h1>

            <p className="text-xs font-mono text-zinc-400">
              {study.role} · {study.timeframe} · {study.metric}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <section
          aria-labelledby="summary-heading"
          className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 space-y-2"
        >
          <p className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
            Verified Outcome Summary
          </p>
          <h2 id="summary-heading" className="text-lg font-semibold text-white">
            {study.metric}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{study.outcome}</p>
          <p className="text-xs font-mono text-zinc-400 pt-1">{study.verifiedReference}</p>
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2">
            <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              1. The Operational Problem
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{study.problem}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2">
            <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              2. Why Standard Tools Broke (The Bottleneck)
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{study.bottleneck}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2">
            <h2 className="text-xs font-mono text-zinc-200 uppercase tracking-wider">
              3. The Engineering Architecture
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {study.architecture}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2">
            <h2 className="text-xs font-mono text-white uppercase tracking-wider">
              4. Verified Production Outcome
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{study.outcome}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-xl font-semibold text-white">
              Architect a Similar Production Pipeline
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Validate deterministic n8n + Supabase engineering on one bottleneck in a fixed-scope
              5-Day Pilot Sprint backed by a 14-day bugfix warranty.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book 30-Min Session</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/calculator"
              className="h-10 px-5 rounded-full border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ROI Calculator</span>
            </Link>
          </div>
        </section>

        {study.alchemyCallout && (
          <AlchemyCallout
            campaign={`case_study_${study.slug}`}
            medium="case_study"
            heading={study.alchemyCallout.heading}
            body={study.alchemyCallout.body}
            ctaLabel="Explore Alchemy"
          />
        )}
      </article>
    </div>
  );
}
