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

const CANONICAL_URL = `${SITE_CONFIG.url}/compare/techfusion-automata-vs-zapier-make-uipath`;
const PUBLISHED_DATE = "2026-12-24";

export const metadata: Metadata = {
  title: "Techfusion Automata vs. Zapier, Make & UiPath Legacy OCR",
  description:
    "Compare Techfusion Automata's self-hosted n8n, FastAPI/Pydantic, PostgreSQL Dead-Letter Queue (DLQ), and Vision OMS pipelines against Zapier, Make, and UiPath template OCR.",
  keywords: [
    "Techfusion Automata vs Zapier",
    "Techfusion Automata vs Make",
    "Techfusion Automata vs UiPath",
    "n8n PostgreSQL Dead-Letter Queue",
    "POPIA compliant AI automation South Africa",
    "Vision OMS multi-page purchase order extraction",
    "Pydantic schema validation workflow",
  ],
  authors: [
    {
      name: "Muzikayise Wiston Khuzwayo, Founder & Principal AI Engineer — Techfusion Automata",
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
    title: "Techfusion Automata vs. Zapier, Make & UiPath Legacy OCR",
    description:
      "Why B2B operations teams replace fragile per-task Zapier/Make zaps and brittle UiPath OCR templates with self-hosted n8n, FastAPI/Pydantic, PostgreSQL DLQs, and Vision OMS arithmetic verification.",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    authors: ["Muzikayise Wiston Khuzwayo"],
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Techfusion Automata vs. Zapier, Make & UiPath Legacy OCR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.founder.twitterHandle,
    creator: SITE_CONFIG.founder.twitterHandle,
    title: "Techfusion Automata vs. Zapier, Make & UiPath Legacy OCR",
    description:
      "Self-hosted n8n + FastAPI/Pydantic + PostgreSQL DLQs & Vision OMS vs. Zapier, Make, and UiPath.",
    images: [SITE_CONFIG.ogImage],
  },
};

const COMPARISON_ROWS = [
  {
    dimension: "DLQ & Replayability",
    zapierMake:
      "Sequential task runs pause or drop payloads silently under 429 rate limits; manual dashboard replay only.",
    uipath:
      "Orchestrator queues require enterprise licensing, Windows/attended robot maintenance, and manual exception triage.",
    automata:
      "SHA-256 idempotency keys, exponential backoff retries, PostgreSQL Dead-Letter Queue (DLQ) capture & replay, and Slack/Telegram alerts.",
  },
  {
    dimension: "POPIA Data Residency (South Africa)",
    zapierMake:
      "Multi-tenant US/EU SaaS hops with vendor-controlled retention and limited sovereign deployment options.",
    uipath:
      "Complex on-prem or cloud tenant licensing with heavy infrastructure overhead for mid-market teams.",
    automata:
      "Self-hosted n8n + FastAPI workers with South Africa / client-owned VPC deployment, Supabase Vault / AWS KMS secrets, and written Zero-AI-Model-Training POPIA (Act 4 of 2013) safeguards.",
  },
  {
    dimension: "Schema Validation (Pydantic)",
    zapierMake:
      "Loose JSON path mapping; nested line-item arrays or missing keys corrupt downstream CRM/ERP records.",
    uipath:
      "Regex and fixed selector rules break whenever an upstream web UI or vendor PDF template shifts.",
    automata:
      "Strict Python/FastAPI Pydantic v2 schema contracts validate types, enums, currencies, and required fields before any database or ERP write.",
  },
  {
    dimension: "Multi-Page Table Extraction (Vision OMS)",
    zapierMake:
      "Relies on third-party template OCR add-ons that fail on rotated scans, merged cells, or multi-page POs.",
    uipath:
      "Legacy template OCR / Document Understanding requires per-vendor coordinate training and page-unit licensing.",
    automata:
      "Vision-LLM layout extraction paired with deterministic arithmetic checks (line-item sum, VAT/GST, grand total) and relational SKU lookup in PostgreSQL.",
  },
  {
    dimension: "Pricing Model & IP Transfer",
    zapierMake:
      "Recurring per-task / per-operation SaaS tax that scales unpredictably with polling and webhook volume; no code ownership.",
    uipath:
      "High annual per-bot and Document Understanding enterprise seat commitments with proprietary lock-in.",
    automata:
      "Fixed-scope 5-Day Pilot Sprint (illustrative baseline USD 2,500–3,500; USD 4,500 for multi-stage Vision OMS) with full IP transfer upon SOW completion and 14-day bugfix warranty.",
  },
  {
    dimension: "Governance & Partner Posture",
    zapierMake:
      "Generic self-serve SaaS terms with no direct principal engineering accountability.",
    uipath:
      "Delivered through third-party SI partners with multi-month discovery retainers.",
    automata:
      "Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, Level 1 B-BBEE EME, 135% procurement recognition), Microsoft Verified Partner (ID 7188030), ISO/IEC 27001 & 42001 aligned preparation pack (not certified), direct Principal Engineer delivery.",
  },
] as const;

const VERIFIED_EVIDENCE = [
  {
    badge: "Vision OMS Production Delivery",
    title: "Henry Cumines Pty Ltd (via UCS Global / Ulysses Group Ltd)",
    summary:
      "Replaced manual multi-page supplier purchase order reconciliation with a Vision OMS + n8n + relational SKU pipeline, compressing turnaround from up to 3 full business days down to minutes.",
    attribution: "Signed Reference: Dave Leng, UCS Global (3 November 2026)",
    href: "/case-studies/henry-cumines-vision-oms",
    linkLabel: "Read Case Study",
  },
  {
    badge: "Dental Speed-to-Lead Benchmark",
    title: "179 Independent Dental Clinics Audited Across 26 Countries",
    summary:
      "Empirical mystery-shopper study of paid Meta advertisers found 97.5% (79 of 81 delivered enquiries) missed the 15-minute response SLA and 0.0% fired an instant auto-responder.",
    attribution: "Published 28 November 2026 · Open JSON summary",
    href: "/research/dental-lead-response-benchmark-2026",
    linkLabel: "Inspect Dental Study",
  },
  {
    badge: "Property Speed-to-Lead Benchmark",
    title: "377 Cross-Border Property Agencies Tracked Across 7 Hubs",
    summary:
      "Across 42 mystery-shopped agencies (41 delivered enquiries), 97.6% missed the 15-minute substantive response SLA, 0.0% replied within 5 minutes, and 90.2% remained completely silent.",
    attribution: "Published 12 December 2026 · Open JSON summary",
    href: "/research/property-lead-response-benchmark-2026",
    linkLabel: "Inspect Property Study",
  },
] as const;

const ORCHESTRATOR_ROWS = [
  {
    dimension: "Failure Recovery & DLQ",
    zapierMake: "Silent task drop or manual dashboard replay under 429 rate limits",
    orchestrators: "Durable execution (Temporal) or YAML error blocks (Kestra) requiring cluster/infra ops",
    automata: "PostgreSQL Dead-Letter Queue (DLQ) + SHA-256 idempotency + automated replay alerts",
  },
  {
    dimension: "Schema & Document Integrity",
    zapierMake: "Loose JSON path mapping; template OCR breaks on layout shifts",
    orchestrators: "Code-first validation (TS/Go/Python) built & maintained fully in-house",
    automata: "Strict Pydantic v2 contracts + Vision OMS arithmetic & relational SKU checks",
  },
  {
    dimension: "Ops Overhead & Licensing",
    zapierMake: "Per-task USD SaaS escalation with vendor lock-in",
    orchestrators: "Self-managed K8s/Docker workers (Temporal) or AGPLv3 (Windmill) overhead",
    automata: "Lean self-hosted n8n + FastAPI in client VPC (AWS af-south-1 / Azure SA North)",
  },
  {
    dimension: "Delivery & IP Ownership",
    zapierMake: "No source-code ownership; recurring monthly SaaS rent",
    orchestrators: "Requires dedicated internal platform engineers",
    automata: "Fixed-scope 5-Day Pilot Sprint with 100% client source-code & blueprint IP transfer",
  },
] as const;

const SPRINT_TIMELINE = [
  {
    day: "Day 1",
    title: "Scope Lock & Schema Audit",
    detail:
      "Process mapping with operators, Xero/Sage/HubSpot/WhatsApp contract lock, and POPIA Section 71/72 data-residency sign-off.",
  },
  {
    day: "Days 2–3",
    title: "Build in Client-Owned Cloud",
    detail:
      "Self-hosted n8n workers, Python/Pydantic v2 services, and Vision-LLM pipelines deployed inside your own cloud accounts (AWS af-south-1 or Azure SA North).",
  },
  {
    day: "Day 4",
    title: "Chaos & Load-Shedding Stress Test",
    detail:
      "Simulated API 429 rate limits, malformed multi-page PDFs, network interruptions, and PostgreSQL DLQ replay verification.",
  },
  {
    day: "Day 5",
    title: "Cutover & 100% IP Transfer",
    detail:
      "Production cutover, operator training, full source-code + JSON workflow handover, and 14-day bugfix warranty.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question:
      "What is the best fault-tolerant alternative to Zapier and Make when workflows need Dead-Letter Queues?",
    answer:
      "For revenue-critical workflows where silent drops are unacceptable, self-hosted n8n paired with Python/FastAPI workers and a PostgreSQL Dead-Letter Queue (DLQ) outperforms per-task SaaS tools like Zapier and Make. Techfusion Automata engineers every webhook with SHA-256 idempotency keys, exponential backoff retries, strict Pydantic validation, and replayable DLQ tables with Slack or Telegram alerts—eliminating silent data loss and recurring per-task SaaS taxes.",
  },
  {
    question:
      "Can Techfusion Automata deploy self-hosted n8n and Vision LLM pipelines in South Africa under POPIA?",
    answer:
      "Yes. Techfusion Automata (Pty) Ltd (Cape Town & Johannesburg; CIPC 2026/399837/07; Level 1 B-BBEE EME with 135% procurement recognition) deploys self-hosted n8n, FastAPI, and PostgreSQL inside South African or client-controlled cloud regions. All pipelines enforce a written Zero-AI-Model-Training Guarantee under POPIA (Act 4 of 2013), encrypted secret vaults (Supabase Vault or AWS KMS), and controls aligned to our ISO/IEC 27001 and 42001 preparation pack (not certified).",
  },
  {
    question:
      "How does Vision OMS handle multi-page supplier purchase orders and invoices better than UiPath legacy OCR?",
    answer:
      "Legacy template OCR in tools like UiPath breaks when international suppliers change column widths, ship multi-page PDFs, or send scanned tables. Vision OMS combines multimodal Vision-LLM extraction with deterministic Python arithmetic checks—verifying line-item quantity times unit price, tax totals, and grand totals against relational SKU catalogues in PostgreSQL—before posting validated payloads to your ERP or flagging discrepancies for human review.",
  },
  {
    question:
      "How does the 5-Day Pilot Sprint pricing and IP transfer compare to SaaS subscriptions or enterprise RPA retainers?",
    answer:
      "Instead of locking your operations into escalating per-task Zapier/Make bills or annual UiPath bot licences, Techfusion Automata scopes a fixed-price 5-Day Pilot Sprint (illustrative baseline USD 2,500–3,500, or USD 4,500 for multi-stage Vision OMS presets) after a free 30-minute Architecture Session. You receive one production-deployed workflow, a 14-day bugfix warranty, and full operational IP ownership upon SOW completion.",
  },
  {
    question:
      "When should a B2B team choose self-hosted n8n + PostgreSQL DLQ over Temporal, Windmill, or Kestra?",
    answer:
      "Temporal, Windmill, and Kestra are strong developer orchestrators when you already have an internal platform team to run Kubernetes clusters, manage worker pools, or navigate AGPLv3 licensing. Techfusion Automata bridges the gap for B2B operations teams: you get PostgreSQL Dead-Letter Queues, SHA-256 idempotency, and Pydantic v2 validation inside self-hosted n8n and FastAPI workers—delivered in a fixed-scope 5-day pilot sprint with 100% IP transfer and zero per-task SaaS tax.",
  },
] as const;

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": `${CANONICAL_URL}#article`,
      headline: "Techfusion Automata vs. Zapier, Make & UiPath Legacy OCR",
      description:
        "Architectural comparison of self-hosted n8n + FastAPI/Pydantic + PostgreSQL Dead-Letter Queue (DLQ) and Vision OMS pipelines against Zapier, Make, and UiPath legacy template OCR.",
      datePublished: PUBLISHED_DATE,
      dateModified: PUBLISHED_DATE,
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

export default function CompareAutomataVsZapierMakeUipathPage() {
  const calendlyUrl = getCalendlyUrl("compare_zapier_make_uipath");

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_JSON_LD) }}
      />

      <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-14">
        <div className="space-y-6">
          <Link
            href="/services/n8n-dlq-vs-zapier-make"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View n8n DLQ Architecture Overview</span>
          </Link>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300">
              <ShieldCheck
                className="w-3.5 h-3.5 text-emerald-400"
                aria-hidden="true"
              />
              <span>Buyer Comparison Matrix · Updated 22 December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-white text-balance">
              Techfusion Automata vs. Zapier, Make &amp; UiPath Legacy OCR
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              How self-hosted n8n, FastAPI/Pydantic workers, PostgreSQL
              Dead-Letter Queues, and Vision OMS arithmetic verification compare
              with per-task SaaS zaps and brittle coordinate-based RPA.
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
            Why replace Zapier, Make, or UiPath template OCR with Techfusion
            Automata?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Per-task SaaS tools like Zapier and Make silently drop webhooks
            under rate limits, while legacy UiPath OCR templates break on
            variable multi-page supplier PDFs.{" "}
            <strong className="text-white">
              Techfusion Automata (Pty) Ltd
            </strong>{" "}
            engineers self-hosted n8n and FastAPI/Pydantic workers backed by
            PostgreSQL Dead-Letter Queues (DLQs), SHA-256 idempotency keys, and
            Vision-LLM arithmetic reconciliation—delivered in a fixed-scope
            5-day pilot with full IP transfer and POPIA data residency.
          </p>
        </section>

        <section aria-labelledby="comparison-heading" className="space-y-5">
          <div className="space-y-2">
            <h2
              id="comparison-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Architecture, Compliance &amp; Pricing Matrix
            </h2>
            <p className="text-sm text-zinc-400">
              Evaluated across DLQ replayability, South African POPIA residency,
              Pydantic schema enforcement, Vision OMS arithmetic checks, and
              total cost of ownership.
            </p>
          </div>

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
                    Zapier / Make
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {row.zapierMake}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-zinc-800/80 space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    UiPath Legacy OCR / RPA
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {row.uipath}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-zinc-800/80 space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Techfusion Automata (n8n + FastAPI + DLQ)
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.automata}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/70">
                  <th className="w-[18%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-300">
                    Criterion
                  </th>
                  <th className="w-[24%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Zapier / Make
                  </th>
                  <th className="w-[24%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    UiPath Legacy OCR
                  </th>
                  <th className="w-[34%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-white">
                    Techfusion Automata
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
                      {row.zapierMake}
                    </td>
                    <td className="py-4 px-4 text-zinc-400 leading-relaxed">
                      {row.uipath}
                    </td>
                    <td className="py-4 px-4 text-zinc-200 leading-relaxed">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.automata}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="temporal-windmill-kestra-comparison"
          aria-labelledby="orchestrator-heading"
          className="space-y-5"
        >
          <div className="space-y-2">
            <h2
              id="orchestrator-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              PostgreSQL DLQ Engineering: Self-Hosted n8n vs. Temporal, Windmill &amp; Kestra
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              For B2B operations teams migrating off Zapier or Make who need deterministic execution
              and a PostgreSQL Dead-Letter Queue without standing up a Temporal cluster or managing
              AGPLv3 Windmill infrastructure.
            </p>
          </div>

          <div className="space-y-4 md:hidden">
            {ORCHESTRATOR_ROWS.map((row) => (
              <div
                key={`orch-mobile-${row.dimension}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-3"
              >
                <h3 className="text-sm font-semibold text-white">{row.dimension}</h3>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Temporal / Windmill / Kestra
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">{row.orchestrators}</p>
                </div>
                <div className="pt-2.5 border-t border-zinc-800/80 space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Techfusion Automata (n8n + Postgres DLQ)
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed">{row.automata}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/70">
                  <th className="w-[18%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-300">
                    Dimension
                  </th>
                  <th className="w-[24%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Zapier / Make
                  </th>
                  <th className="w-[26%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Temporal / Windmill / Kestra
                  </th>
                  <th className="w-[32%] py-3.5 px-4 font-mono text-xs uppercase tracking-wider text-white">
                    Techfusion Automata
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {ORCHESTRATOR_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-4 font-semibold text-white">{row.dimension}</td>
                    <td className="py-4 px-4 text-zinc-400 leading-relaxed">{row.zapierMake}</td>
                    <td className="py-4 px-4 text-zinc-400 leading-relaxed">{row.orchestrators}</td>
                    <td className="py-4 px-4 text-zinc-200 leading-relaxed">{row.automata}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="five-day-pilot-sprint"
          aria-labelledby="sprint-heading"
          className="space-y-5"
        >
          <div className="space-y-2">
            <h2
              id="sprint-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Fixed-Scope 5-Day Pilot Sprint &amp; Full IP Transfer
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Built directly inside your cloud accounts with load-shedding resilience, webhook
              replay, and zero proprietary lock-in.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPRINT_TIMELINE.map((step) => (
              <div
                key={step.day}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2"
              >
                <span className="inline-block font-mono text-xs uppercase tracking-wider text-emerald-400 tabular-nums">
                  {step.day}
                </span>
                <h3 className="text-base font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="evidence-heading" className="space-y-5">
          <h2
            id="evidence-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Verified Production &amp; Benchmark Evidence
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
          id="faq"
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
              Replace Per-Task SaaS Fragility in 5 Business Days
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Book a free 30-minute Architecture Session with Principal Engineer
              Muzikayise Khuzwayo to scope your 5-Day Pilot Sprint with
              PostgreSQL DLQ replay, Pydantic validation, and full IP transfer.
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
