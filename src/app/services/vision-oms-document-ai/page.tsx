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

const CANONICAL_URL = `${SITE_CONFIG.url}/services/vision-oms-document-ai`;
const PUBLISHED_DATE = "2026-12-08";

export const metadata: Metadata = {
  title: "Vision OMS & Document AI Purchase Order Parsing",
  description:
    "Deterministic multi-page PDF purchase order and invoice extraction using Vision LLMs, Pydantic schema validation, relational Supabase SKU matching, and Dead-Letter Queue replay.",
  keywords: [
    "Vision OMS purchase order automation",
    "PDF purchase order extraction n8n",
    "Supabase SKU reconciliation",
    "Pydantic document AI validation",
    "POPIA compliant document parsing South Africa",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    siteName: SITE_CONFIG.name,
    title: "Vision OMS & Document AI Purchase Order Parsing | Techfusion Automata",
    description:
      "Replace manual multi-page PDF purchase order reconciliation with deterministic Vision LLM extraction, Pydantic validation, and PostgreSQL DLQ failover.",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Vision OMS & Document AI Purchase Order Parsing",
      },
    ],
  },
};

const PIPELINE_STAGES = [
  {
    step: "01",
    title: "Idempotent Email & Webhook Ingress",
    detail:
      "Self-hosted or enterprise n8n captures forwarded buyer PO PDFs and enforces SHA-256 idempotency keys so retries never duplicate supplier orders.",
  },
  {
    step: "02",
    title: "Vision LLM + Multi-Page Table Extraction",
    detail:
      "PDF.co and Vision LLM pipelines extract line items, quantities, unit prices, and delivery dates across varying international supplier layouts without brittle bounding-box OCR templates.",
  },
  {
    step: "03",
    title: "Pydantic Validation & Relational SKU Check",
    detail:
      "Strict Python/Pydantic JSON schema contracts validate every field and cross-check SKUs against relational Supabase/PostgreSQL catalogues before writing to your ERP.",
  },
  {
    step: "04",
    title: "Upstream PO Branching & DLQ Failover",
    detail:
      "Validated orders reserve stock and draft upstream supplier POs with account manager CC visibility; any unmatched SKU or API error routes to a PostgreSQL Dead-Letter Queue with instant Slack/Telegram alerts.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Why do template OCR parsers fail on international supplier purchase orders?",
    answer:
      "Template OCR tools rely on fixed bounding-box coordinates, so multi-page PDFs, merged table cells, or changed supplier column orders break silently or corrupt ERP line items. Vision LLM extraction paired with Pydantic schema contracts and relational SKU lookup validates every quantity, unit price, and SKU before writing to your database.",
  },
  {
    question: "What happens if a PDF line item fails SKU validation or an ERP API times out?",
    answer:
      "Unmatched SKUs or upstream API errors never vanish silently. Invalid extractions are routed to a PostgreSQL Dead-Letter Queue (DLQ) in Supabase with full payload context and immediate Slack or Telegram alerts for human-in-the-loop review and one-click replay.",
  },
  {
    question: "Can we pilot Vision OMS on one supplier workflow before a full ERP rollout?",
    answer:
      "Yes. Our 5-Day Pilot Sprint deploys one end-to-end PO or invoice parsing workflow (for example, email inbox to PDF extraction, Supabase SKU check, and draft PO generation) within 5 business days of Statement of Work sign-off, backed by a 14-day bugfix warranty.",
  },
] as const;

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${CANONICAL_URL}#service`,
      name: "Vision OMS & Document AI Purchase Order Parsing",
      serviceType: "Document AI & Order Management Automation",
      provider: { "@id": `${SITE_CONFIG.url}/#organization` },
      areaServed: ["South Africa", "Australia", "United Kingdom", "United States", "Global"],
      url: CANONICAL_URL,
      description:
        "Deterministic multi-page PDF purchase order and invoice parsing using n8n, Vision LLMs, Pydantic validation, Supabase SKU verification, and Dead-Letter Queue failover.",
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

export default function VisionOmsDocumentAiPage() {
  const calendlyUrl = getCalendlyUrl("pillar_vision_oms");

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
              <span>Service Architecture · Updated 8 December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-white text-balance">
              Vision OMS &amp; Document AI Purchase Order Parsing
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              Deterministic multi-page PDF purchase order and invoice extraction backed by Pydantic
              schema validation, relational Supabase SKU matching, and POPIA Zero-AI-Model-Training
              controls.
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
          <h2 id="direct-answer-heading" className="text-xl sm:text-2xl font-semibold text-white">
            How does Techfusion Automata&apos;s Vision OMS pipeline automate multi-page PDF purchase
            orders without silent errors?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Techfusion Automata replaces manual spreadsheet PO reconciliation with a four-stage
            deterministic pipeline: <strong className="text-white">n8n</strong> email/webhook
            ingestion with SHA-256 idempotency keys, Vision LLM + PDF.co table extraction, strict
            Python/<strong className="text-white">Pydantic</strong> JSON schema validation against
            relational SKU catalogues in <strong className="text-white">Supabase</strong>{" "}
            (PostgreSQL), and automated upstream supplier PO branching backed by a Dead-Letter
            Queue (DLQ) and Slack/Telegram alerts.
          </p>
        </section>

        <section aria-labelledby="stages-heading" className="space-y-5">
          <h2
            id="stages-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Four-Stage Deterministic Pipeline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2.5"
              >
                <span className="inline-block text-xs font-mono text-emerald-400">
                  STAGE {stage.step}
                </span>
                <h3 className="text-base font-semibold text-white">{stage.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{stage.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="anchor-heading"
          className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 space-y-4"
        >
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
            Verified Production Anchor
          </span>
          <h2 id="anchor-heading" className="text-xl sm:text-2xl font-semibold text-white">
            Henry Cumines Pty Ltd (via UCS Global / Ulysses Group Ltd, Australia)
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Between March 2025 and September 2025, Techfusion Automata replaced manual spreadsheet
            reconciliation with a managed n8n + LLM extraction + relational SKU verification
            pipeline, compressing supplier purchase order reconciliation and upstream PO drafting
            from <strong className="text-white">up to 3 full business days down to minutes</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-zinc-800">
            <span className="text-xs font-mono text-zinc-400">
              Signed Reference Letter: Dave Leng, UCS Global (3 November 2026)
            </span>
            <Link
              href="/case-studies/henry-cumines-vision-oms"
              className="inline-flex items-center gap-1 text-xs font-mono text-white hover:text-zinc-300 underline underline-offset-4"
            >
              <span>Inspect Full Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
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
                <dt className="text-base font-semibold text-white">{item.question}</dt>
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
              Pilot Vision OMS on One Supplier Workflow in 5 Days
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Model your manual PO entry hours in USD, ZAR, GBP, or EUR, or book a 30-minute
              architecture session to scope a fixed-scope 5-Day Pilot Sprint.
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
