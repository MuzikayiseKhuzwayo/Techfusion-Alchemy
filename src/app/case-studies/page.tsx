import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import { SITE_CONFIG } from "@/lib/site-config";

const CANONICAL_URL = `${SITE_CONFIG.url}/case-studies`;

export const metadata: Metadata = {
  title: "Verified Engineering Case Studies",
  description:
    "Standalone technical dossiers of verified AI automation, Vision OMS purchase order parsing, computer-vision analytics, and production backend deployments delivered by Techfusion Automata.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "website",
    url: CANONICAL_URL,
    siteName: SITE_CONFIG.name,
    title: "Verified Engineering Case Studies | Techfusion Automata",
    description:
      "Production delivery evidence sourced directly from signed client references and handover documentation across Australia, Sweden, the US, and South Africa.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Techfusion Automata Verified Engineering Case Studies",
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
      name: "Verified Engineering Case Studies | Techfusion Automata",
      description:
        "Verified production AI and workflow automation case studies delivered by Techfusion Automata (Pty) Ltd.",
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
              Production systems delivered by Techfusion Automata across enterprise logistics, Nordic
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
            What verified production systems has Techfusion Automata delivered?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Techfusion Automata has delivered four documented production engagements: Vision OMS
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

        <section
          id="vision-oms-architecture"
          aria-labelledby="vision-oms-heading"
          className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2.5">
            <p className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
              Vision OMS Architecture · Template-Free Document AI
            </p>
            <h2
              id="vision-oms-heading"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-white text-balance"
            >
              How Vision OMS Automates Multi-Page PDF Purchase Orders Without Zonal OCR Templates
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Zonal OCR relies on static X/Y coordinate templates that break whenever suppliers move
              logos, add tax lines, or span line-item tables across multiple pages. Vision OMS
              replaces coordinate scraping with a deterministic 5-phase pipeline before any record
              touches Xero, Sage, or SAP:
            </p>
          </div>

          <ol className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <li className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <span className="font-mono text-xs text-emerald-400 mr-2">01</span>
              <strong className="text-white">Multimodal Ingestion &amp; Page Splitting:</strong>{" "}
              Normalises multi-page supplier PDFs, scans, and email attachments into structured
              page-boundary streams without coordinate boxes (X/Y templates break when vendors move
              logos or span tables across pages).
            </li>
            <li className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <span className="font-mono text-xs text-emerald-400 mr-2">02</span>
              <strong className="text-white">Vision-LLM Semantic Extraction:</strong> Reconstructs
              multi-page line-item tables (SKU, quantity, unit price, VAT/tax, totals) using
              Pydantic-validated JSON schemas.
            </li>
            <li className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <span className="font-mono text-xs text-emerald-400 mr-2">03</span>
              <strong className="text-white">
                Deterministic 3-Way Arithmetic &amp; Master-Data Matching:
              </strong>{" "}
              Enforces <code className="font-mono text-xs text-zinc-200">sum(line_items) + tax == gross_total</code>,
              reconciles PO vs. Goods Receipt vs. Invoice tolerances, and resolves vendor/SKU
              aliases before touching the ERP ledger.
            </li>
            <li className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <span className="font-mono text-xs text-emerald-400 mr-2">04</span>
              <strong className="text-white">Human-in-the-Loop (HITL) Exception Routing:</strong>{" "}
              Any variance or missing SKU routes to a side-by-side review queue rather than posting
              unvalidated AI output to Xero, Sage, or SAP.
            </li>
            <li className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <span className="font-mono text-xs text-emerald-400 mr-2">05</span>
              <strong className="text-white">Idempotent ERP Write:</strong> Hashes each invoice/PO
              pair to guarantee zero duplicate ledger postings across retries via self-hosted n8n +
              PostgreSQL dead-letter queues (DLQ).
            </li>
          </ol>

          <div className="overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-zinc-900/90 text-zinc-200 font-mono text-[11px] uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-4 py-3 border-b border-zinc-800">
                    Dimension
                  </th>
                  <th scope="col" className="px-4 py-3 border-b border-zinc-800">
                    Fragile Zonal OCR Templates
                  </th>
                  <th scope="col" className="px-4 py-3 border-b border-zinc-800 text-emerald-400">
                    5-Phase Vision OMS (Techfusion Automata)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Layout &amp; Multi-Page Tables</td>
                  <td className="px-4 py-3 text-zinc-400">
                    Breaks on shifted logos, multi-page tables, or new supplier PDF templates.
                  </td>
                  <td className="px-4 py-3">
                    Template-free multimodal page splitting + semantic line-item reconstruction.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Schema &amp; Arithmetic Checks</td>
                  <td className="px-4 py-3 text-zinc-400">
                    Raw text regex with silent rounding or missing-row errors.
                  </td>
                  <td className="px-4 py-3">
                    Pydantic JSON contracts + deterministic 3-way arithmetic (<code className="font-mono text-xs">sum + tax == gross</code>).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Exception Governance</td>
                  <td className="px-4 py-3 text-zinc-400">
                    Posts partial/corrupt drafts or fails silently without audit context.
                  </td>
                  <td className="px-4 py-3">
                    HITL side-by-side exception queue before posting to Xero, Sage, or SAP.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Retry &amp; Duplicate Safety</td>
                  <td className="px-4 py-3 text-zinc-400">
                    Webhook retries can create duplicate bills or drop payloads on API downtime.
                  </td>
                  <td className="px-4 py-3">
                    SHA-256 idempotent invoice/PO hashing + self-hosted n8n &amp; PostgreSQL DLQ replay.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <span className="text-zinc-400">
              Production proof: Henry Cumines / UCS Global (3 business days -&gt; minutes)
            </span>
            <Link
              href="/case-studies/henry-cumines-vision-oms"
              className="inline-flex items-center gap-1.5 text-white hover:text-zinc-300 underline underline-offset-4"
            >
              <span>Inspect Henry Cumines Vision OMS Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
