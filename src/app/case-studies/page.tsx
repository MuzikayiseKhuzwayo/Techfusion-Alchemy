import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import { SITE_CONFIG } from "@/lib/site-config";

const CANONICAL_URL = `${SITE_CONFIG.url}/case-studies`;

export const metadata: Metadata = {
  title: "Verified Engineering Case Studies",
  description:
    "Standalone technical dossiers of verified AI automation, Vision OMS purchase order parsing, computer-vision analytics, and production backend deployments delivered by Techfusion Alchemy.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "website",
    url: CANONICAL_URL,
    siteName: SITE_CONFIG.name,
    title: "Verified Engineering Case Studies | Techfusion Alchemy",
    description:
      "Production delivery evidence sourced directly from signed client references and handover documentation across Australia, Sweden, the US, and South Africa.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Techfusion Alchemy Verified Engineering Case Studies",
      },
    ],
  },
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "Verified Engineering Case Studies | Techfusion Alchemy",
      description:
        "Verified production AI and workflow automation case studies delivered by Techfusion Alchemy (Techfusion Automata (Pty) Ltd).",
      publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: CASE_STUDIES.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${study.client} — ${study.tagline}`,
          url: `${SITE_CONFIG.url}/case-studies/${study.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: CANONICAL_URL },
      ],
    },
  ],
};

export default function CaseStudiesHubPage() {
  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_JSON_LD) }}
      />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-12">
        <div className="space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Signed Reference &amp; Handover Dossiers</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-white text-balance">
              Verified Engineering Case Studies
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              Production systems delivered by Techfusion Alchemy across enterprise logistics, Nordic
              computer-vision analytics, US SaaS integrations, and institutional causal AI platforms.
            </p>
          </div>
        </div>

        <section
          aria-labelledby="direct-answer-heading"
          className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 sm:p-8 space-y-2.5"
        >
          <p className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
            Direct Answer
          </p>
          <h2 id="direct-answer-heading" className="text-lg sm:text-xl font-semibold text-white">
            What verified production systems has Techfusion Alchemy delivered?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Techfusion Alchemy has delivered four documented production engagements: Vision OMS
            purchase order reconciliation for Henry Cumines Pty Ltd / UCS Global (compressing 3
            business days to minutes), computer-vision match analytics and QuickBooks automation for
            Levatus i Norden AB / AI Sports Sweden, Drive-to-e-signature onboarding for Digital
            Authority Partners (PerformanceX), and 7 production subsystems for Dubstrata at a
            99.5%+ managed uptime SLA.
          </p>
        </section>

        <section aria-label="Case Study Dossiers" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.slug}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span>{study.badge}</span>
                  <span className="text-zinc-500">{study.geography}</span>
                </div>
                <h2 className="text-xl font-semibold text-white leading-snug">{study.client}</h2>
                <p className="text-xs font-mono text-zinc-400">
                  {study.role} · {study.timeframe}
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed">{study.outcome}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-white font-semibold">{study.metric}</span>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-white hover:text-zinc-300 underline underline-offset-4 shrink-0"
                >
                  <span>Read Full Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
