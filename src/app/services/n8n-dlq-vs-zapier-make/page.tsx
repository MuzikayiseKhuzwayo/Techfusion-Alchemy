import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Calendar,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, getCalendlyUrl } from "@/lib/site-config";

const CANONICAL_URL = `${SITE_CONFIG.url}/services/n8n-dlq-vs-zapier-make`;
const PUBLISHED_DATE = "2026-12-02";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = {
  title: "n8n + Pydantic + Supabase DLQ vs. Zapier & Make",
  description:
    "Architectural comparison of deterministic n8n, Python/Pydantic, and Supabase Dead-Letter Queue (DLQ) pipelines versus Zapier and Make for B2B lead triage and document parsing.",
  keywords: [
    "n8n vs Zapier",
    "n8n vs Make",
    "Supabase Dead-Letter Queue",
    "Pydantic AI workflow validation",
    "POPIA compliant AI automation",
    "B2B workflow engineering South Africa",
  ],
  authors: [
    {
      name: "Muzikayise Khuzwayo, Founder & Principal AI Engineer — Techfusion Automata",
      url: SITE_CONFIG.founder.personalSite,
    },
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    siteName: SITE_CONFIG.name,
    title: "n8n + Pydantic + Supabase DLQ vs. Zapier & Make | Techfusion Automata",
    description:
      "Why B2B revenue and operations teams migrate from brittle no-code zaps to deterministic n8n, Python/Pydantic, and PostgreSQL Dead-Letter Queue pipelines.",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    authors: ["Muzikayise Khuzwayo"],
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Deterministic n8n + Pydantic + Supabase DLQ vs. Zapier & Make",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.founder.twitterHandle,
    creator: SITE_CONFIG.founder.twitterHandle,
    title: "n8n + Pydantic + Supabase DLQ vs. Zapier & Make",
    description:
      "Architectural comparison of deterministic AI & backend workflows against template no-code zaps.",
    images: [SITE_CONFIG.ogImage],
  },
};

const COMPARISON_ROWS = [
  {
    dimension: "Schema Validation",
    nocode: "Best-effort key mapping; breaks on nested arrays or variable document tables",
    alchemy: "Strict Pydantic / JSON schema contracts enforced before every database write",
  },
  {
    dimension: "Duplicate Prevention",
    nocode: "Limited built-in deduplication across asynchronous webhook retries",
    alchemy: "SHA-256 idempotency keys persisted in PostgreSQL (Supabase)",
  },
  {
    dimension: "API Failure Handling",
    nocode: "Task errors pause silently or require manual dashboard replay",
    alchemy: "Exponential backoff retries + PostgreSQL Dead-Letter Queue (DLQ) replay + Slack/Telegram alerts",
  },
  {
    dimension: "Multi-Page PDF / PO Parsing",
    nocode: "Template OCR parsers break on varying international supplier layouts",
    alchemy: "Vision LLM extraction + relational SKU catalogue verification in Supabase",
  },
  {
    dimension: "Data Residency & AI Training",
    nocode: "Multi-tenant SaaS hops with varying vendor data-retention policies",
    alchemy: "Self-hosted/enterprise n8n, Supabase Vault / AWS KMS secrets, Zero-AI-Model-Training Guarantee (POPIA Act 4 of 2013)",
  },
  {
    dimension: "IP & Code Ownership",
    nocode: "Locked to proprietary workspace and per-task subscription pricing",
    alchemy: "Perpetual, worldwide, royalty-free licence and full operational ownership upon SOW completion",
  },
] as const;

const VERIFIED_EVIDENCE = [
  {
    badge: "Enterprise Logistics & OMS",
    title: "Henry Cumines Pty Ltd (via UCS Global / Ulysses Group Ltd)",
    summary:
      "Replaced spreadsheet-driven supplier purchase order reconciliation with a managed n8n + LLM extraction + relational SKU pipeline, compressing reconciliation from up to 3 full business days down to minutes.",
    attribution: "Signed Reference: Dave Leng, UCS Global (3 November 2026)",
    href: "/research",
    linkLabel: "Read Engineering Evidence",
  },
  {
    badge: "Empirical Field Benchmark",
    title: "2026 Global Dental Lead Response Benchmark (n = 179 Clinics)",
    summary:
      "Mystery-shopper audit of 179 independent dental practices running active Meta Ads across 26 countries: 97.5% (79 of 81 delivered enquiries) missed the 15-minute response SLA and 0.0% triggered an instant auto-responder.",
    attribution: "Published 28 November 2026 · Open summary JSON available",
    href: "/research/dental-lead-response-benchmark-2026",
    linkLabel: "Inspect Full Benchmark",
  },
  {
    badge: "Nordic CV Analytics & FinTech",
    title: "Levatus i Norden AB & AI Sports Sweden",
    summary:
      "Delivered computer-vision football match analytics (Roboflow, OpenCV, Kalman filtering, React.js) piloted with Lerkils IF alongside an automated n8n email-to-QuickBooks invoicing pipeline.",
    attribution: "Signed Reference: Walid Valerius Namro, CEO (4 November 2026)",
    href: "/#case-studies",
    linkLabel: "View Case Studies",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "When should a B2B team migrate from Zapier or Make to n8n + Supabase?",
    answer:
      "Teams should migrate when webhook volume, multi-page PDF purchase orders, or multi-step CRM synchronisations trigger silent drops, rate-limit errors, or rising per-task SaaS bills. Replacing fragile templates with self-hosted or enterprise n8n backed by Pydantic validation and a PostgreSQL Dead-Letter Queue ensures failed payloads are safely queued and replayed.",
  },
  {
    question: "How fast can Techfusion Automata deploy a production pilot pipeline?",
    answer:
      "Our 5-Day Pilot Sprint delivers one self-contained production workflow—such as sub-60-second Meta or web lead triage, Vision OMS purchase order parsing, or bi-directional CRM sync—within 5 business days of Statement of Work sign-off, backed by a 14-day bugfix warranty.",
  },
  {
    question: "Is client data ever used to train third-party AI models?",
    answer:
      "No. Techfusion Automata (Pty) Ltd (CIPC Reg: 2026/399837/07) operates under a written Zero-AI-Model-Training Guarantee aligned with South Africa's POPIA (Act 4 of 2013) and GDPR safeguards, with API credentials stored in encrypted vaults (Supabase Vault / AWS KMS).",
  },
] as const;

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": `${CANONICAL_URL}#article`,
      headline: "Deterministic n8n + Pydantic + Supabase DLQ vs. Zapier & Make",
      description:
        "Architectural comparison of deterministic n8n, Python/Pydantic, and Supabase Dead-Letter Queue (DLQ) pipelines versus Zapier and Make for B2B lead triage and document parsing.",
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      author: { "@id": `${SITE_CONFIG.url}/#muzikayise-khuzwayo` },
      publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      mainEntityOfPage: CANONICAL_URL,
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL_URL}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function N8nDlqVsZapierMakePage() {
  const calendlyUrl = getCalendlyUrl("pillar_n8n_vs_zapier");

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_JSON_LD) }}
      />

      <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-14">
        <div className="space-y-6">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Engineering Evidence</span>
          </Link>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Architecture Comparison · Updated 25 December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-white text-balance">
              Deterministic n8n + Pydantic + Supabase DLQ vs. Zapier &amp; Make
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              Why high-growth B2B teams replace brittle template zaps with
              schema-validated, idempotent backend pipelines built for zero
              silent data loss under POPIA and GDPR governance.
            </p>
          </div>
        </div>

        <section
          aria-labelledby="direct-answer-heading"
          className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 sm:p-8 space-y-3"
        >
          <p className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
            Direct Answer
          </p>
          <h2
            id="direct-answer-heading"
            className="text-xl sm:text-2xl font-semibold text-white"
          >
            What is the difference between deterministic n8n + Supabase DLQ
            pipelines and standard Zapier/Make workflows?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Standard Zapier and Make workflows execute sequential triggers with
            limited schema contracts and can drop or stall payloads silently
            when upstream APIs change, rate-limit, or return multi-page PDF
            edge cases. A deterministic{" "}
            <strong className="text-white">
              n8n + Python/Pydantic + Supabase Dead-Letter Queue (DLQ)
            </strong>{" "}
            architecture enforces SHA-256 idempotency keys, strict JSON schema
            validation, exponential backoff retries, and PostgreSQL payload
            replay—eliminating silent data loss while keeping API secrets inside
            encrypted vaults.
          </p>
        </section>

        <section aria-labelledby="comparison-heading" className="space-y-5">
          <div className="space-y-2">
            <h2
              id="comparison-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Side-by-Side Architectural Comparison
            </h2>
            <p className="text-sm text-zinc-400">
              How template no-code platforms compare with engineered backend
              pipelines across reliability, parsing, and compliance.
            </p>
          </div>

          {/* Mobile stacked comparison cards (< md) — zero horizontal scroll */}
          <div className="space-y-4 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={`mobile-${row.dimension}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-3"
              >
                <h3 className="text-sm font-semibold text-white">
                  {row.dimension}
                </h3>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Zapier / Make (Template Zaps)
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {row.nocode}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-zinc-800/80 space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Techfusion Automata (n8n + Pydantic + Supabase DLQ)
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.alchemy}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 3-column architectural table (md+) */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/70">
                  <th className="w-[22%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-300">
                    Dimension
                  </th>
                  <th className="w-[36%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Zapier / Make (Template Zaps)
                  </th>
                  <th className="w-[42%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-white">
                    Techfusion Automata (n8n + Pydantic + Supabase DLQ)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-4 font-semibold text-white">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-4 text-zinc-400 leading-relaxed">
                      {row.nocode}
                    </td>
                    <td className="py-4 px-4 text-zinc-200 leading-relaxed">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.alchemy}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="postgresql-dlq-architecture"
          aria-labelledby="dlq-architecture-heading"
          className="space-y-5"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
              Reference Failover Pattern · PostgreSQL + Pydantic v2
            </p>
            <h2
              id="dlq-architecture-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              PostgreSQL <code className="font-mono text-emerald-300">webhook_ledger</code> + Pydantic v2 DLQ Architecture
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed max-w-3xl">
              To eliminate duplicate webhook executions and silent schema failures in n8n, every
              inbound event passes through an atomic PostgreSQL ledger, strict Pydantic v2
              validation, and a lock-safe retry reaper before any payload can reach terminal
              failure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                01 · Atomic Idempotency Lock
              </span>
              <h3 className="text-sm font-semibold text-white">
                ON CONFLICT (idempotency_key)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Every webhook writes a SHA-256{" "}
                <code className="font-mono text-zinc-100">idempotency_key</code> into{" "}
                <code className="font-mono text-zinc-100">webhook_ledger</code> with{" "}
                <code className="font-mono text-zinc-100">ON CONFLICT (idempotency_key) DO NOTHING</code>{" "}
                so upstream retries never double-execute downstream ERP or CRM mutations.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                02 · Strict Schema Quarantine
              </span>
              <h3 className="text-sm font-semibold text-white">
                Pydantic v2 ValidationError → QUARANTINED
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Malformed payloads or upstream API drift raise a strict Pydantic v2{" "}
                <code className="font-mono text-zinc-100">ValidationError</code> and transition the
                ledger row straight to{" "}
                <code className="font-mono text-zinc-100">QUARANTINED</code> with structured field
                errors rather than failing silently or burning retries.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                03 · Lock-Safe Retry Reaper
              </span>
              <h3 className="text-sm font-semibold text-white">
                FOR UPDATE SKIP LOCKED → TERMINAL_DLQ
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                A scheduled reaper claims transient failures using{" "}
                <code className="font-mono text-zinc-100">FOR UPDATE SKIP LOCKED</code> with
                exponential backoff, promoting exhausted events to{" "}
                <code className="font-mono text-zinc-100">TERMINAL_DLQ</code> with instant
                Slack/Telegram replay alerts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                PostgreSQL Ledger &amp; Reaper Query
              </p>
              <pre className="rounded-xl border border-zinc-800 bg-black p-4 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
{`-- 1. Atomic ingress deduplication
INSERT INTO webhook_ledger (idempotency_key, payload, status)
VALUES ($1, $2::jsonb, 'RECEIVED')
ON CONFLICT (idempotency_key) DO NOTHING;

-- 2. Lock-safe reaper with backoff -> TERMINAL_DLQ
SELECT id, payload, attempt_count
FROM webhook_ledger
WHERE status = 'RETRY_PENDING' AND next_retry_at <= NOW()
ORDER BY next_retry_at ASC
LIMIT 25
FOR UPDATE SKIP LOCKED;`}
              </pre>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Pydantic v2 Schema Quarantine Guard
              </p>
              <pre className="rounded-xl border border-zinc-800 bg-black p-4 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
{`from pydantic import BaseModel, ValidationError

try:
    event = WebhookPayload.model_validate(raw_body)
except ValidationError as exc:
    mark_ledger_status(key, "QUARANTINED", errors=exc.errors())
    notify_ops_alert(key, "Schema drift quarantined")`}
              </pre>
            </div>
          </div>
        </section>

        <section aria-labelledby="evidence-heading" className="space-y-5">
          <h2
            id="evidence-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Verified Production Evidence
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VERIFIED_EVIDENCE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                    {item.badge}
                  </span>
                  <h3 className="text-base font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="space-y-2 pt-3 border-t border-zinc-800/80">
                  <p className="text-[11px] font-mono text-zinc-500">
                    {item.attribution}
                  </p>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-xs font-mono text-white hover:text-zinc-300 underline underline-offset-4"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="pt-8 border-t border-zinc-800 space-y-5"
        >
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Frequently Asked Questions
          </h2>

          <dl className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2"
              >
                <dt className="text-base font-semibold text-white">
                  {item.question}
                </dt>
                <dd className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Scope a 5-Day Pilot Sprint or Model Your ROI
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Test deterministic n8n + Supabase engineering on one bottleneck in
              5 business days, backed by a 14-day bugfix warranty and full IP
              ownership.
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
      </article>
    </div>
  );
}
