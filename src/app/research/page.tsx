"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Copy,
  Check,
  Calculator,
  ArrowRight,
  Code2,
} from "lucide-react";
import { AnimatedSection } from "@/components/magic/animated-section";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, getCalendlyUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

interface VerifiedOutcome {
  id: string;
  category: string;
  metricBadge: string;
  headline: string;
  quotableSentence: string;
  sourceNote: string;
  productLinkText: string;
  productLinkHref: string;
}

const VERIFIED_OUTCOMES: VerifiedOutcome[] = [
  {
    id: "henry-cumines-cycle-time",
    category: "Vision OMS & Document AI Parsing",
    metricBadge: "3 Days -> Minutes",
    headline: "Henry Cumines Pty Ltd: Autonomous Email-to-PO Reconciliation",
    quotableSentence:
      "Replacing a spreadsheet-driven manual purchase order workflow with a managed n8n, LLM extraction, and relational SKU verification pipeline compressed supplier reconciliation for Henry Cumines Pty Ltd from up to 3 full business days down to minutes (Signed Reference: Dave Leng, UCS Global, 3 November 2026).",
    sourceNote:
      "Verified via signed client reference letter from Dave Leng (UCS Global / Ulysses Group Ltd, 3 November 2026). Post-handover downstream financial metrics remain internal to the client.",
    productLinkText: "Model your manual workflow savings in the ROI Calculator",
    productLinkHref: "/calculator",
  },
  {
    id: "dubstrata-production-sre",
    category: "Institutional Data & Managed SRE",
    metricBadge: "7 Subsystems • 99.5%+ SLA",
    headline: "Dubstrata: Multi-Schema Data Warehouse, Graph/Vector Engine & Managed SRE",
    quotableSentence:
      "Techfusion Automata delivered seven interconnected production subsystems for Dubstrata—spanning multi-schema PostgreSQL/Supabase, ArcadeDB 3072D vector/graph indexing, ARQ workers, FastAPI, Redis WebSockets, Next.js, and hardened GCP SRE—with 100% practical completion, a 5.0/5.0 vendor rating, and a 99.5%+ managed uptime SLA.",
    sourceNote:
      "Verified via Techfusion Automata production platform handover documentation and active Managed SRE agreement (dubstrata.com).",
    productLinkText: "Explore Mission-Critical DLQ Infrastructure",
    productLinkHref: "/#solutions",
  },
  {
    id: "levatus-ai-sports-sweden",
    category: "Computer Vision & Accounting Automation",
    metricBadge: "CV Analytics + QuickBooks",
    headline: "Levatus i Norden AB & AI Sports Sweden: Computer Vision & Invoice Workflows",
    quotableSentence:
      "Operating as implementation and testing partner to Swedish consultancy Levatus i Norden AB, Techfusion Automata delivered computer-vision football match analytics (Roboflow, OpenCV, Kalman filtering, React.js) piloted with Lerkils IF alongside an automated n8n email-to-QuickBooks invoicing workflow (Signed Reference: Walid Valerius Namro, CEO, 4 November 2026).",
    sourceNote:
      "Verified via signed client reference letter from Walid Valerius Namro, CEO of Levatus i Norden AB (4 November 2026).",
    productLinkText: "Scope a 5-Day Pilot Sprint for your workflow",
    productLinkHref: "/#pricing",
  },
  {
    id: "performancex-onboarding",
    category: "Enterprise Integrations & Onboarding",
    metricBadge: "Automated Intake & E-Sign",
    headline: "Digital Authority Partners (PerformanceX): Automated Client Onboarding",
    quotableSentence:
      "As Head of Integrations for the PerformanceX web analytics platform at Digital Authority Partners, Principal Engineer Muzikayise Khuzwayo engineered automated Drive-to-e-signature client onboarding workflows and multi-platform CRM/analytics integrations (Reference: Michael Reddy, Partner & Executive).",
    sourceNote:
      "Founder prior independent leadership track record; referee: Michael Reddy, Partner & Executive, Digital Authority Partners.",
    productLinkText: "Book a 30-Min Architecture Session",
    productLinkHref: "/contact",
  },
];

const EMBED_SNIPPET = `<figure style="max-width:760px;margin:24px auto;padding:20px;background:#09090b;border:1px solid #27272a;border-radius:16px;font-family:system-ui,-apple-system,sans-serif;color:#f4f4f5;">
  <strong style="display:block;font-size:16px;margin-bottom:8px;color:#ffffff;">Deterministic n8n + Pydantic + Supabase DLQ Pipeline Pattern</strong>
  <p style="font-size:13px;line-height:1.6;color:#d4d4d8;margin:0 0 12px;">
    Production automation architecture combining SHA-256 idempotency keys, Pydantic JSON schema validation, exponential backoff retries, and PostgreSQL Dead-Letter Queues (DLQ) with automated Slack/Telegram alerting.
  </p>
  <figcaption style="font-size:12px;color:#a1a1aa;border-top:1px solid #27272a;padding-top:10px;">
    Source: <a href="https://techfusion-alchemy.xyz/research" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:underline;">Techfusion Alchemy (Techfusion Automata Pty Ltd)</a> &bull; <a href="https://techfusion-alchemy.xyz/calculator" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:underline;">Run Interactive ROI Calculator</a>
  </figcaption>
</figure>`;

export default function ResearchPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [embedCopied, setEmbedCopied] = useState(false);

  const handleCopyCitation = (finding: VerifiedOutcome) => {
    const fullCitation = `"${finding.quotableSentence}" — Source: Techfusion Alchemy (${SITE_CONFIG.url}/research)`;
    navigator.clipboard.writeText(fullCitation);
    setCopiedId(finding.id);
    trackEvent("research_citation_copied", { finding_id: finding.id });
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(EMBED_SNIPPET);
    setEmbedCopied(true);
    trackEvent("research_embed_copied", { page: "/research" });
    setTimeout(() => setEmbedCopied(false), 2500);
  };

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24 overflow-x-hidden">
      {/* Hero Header */}
      <AnimatedSection className="py-12 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-300 text-xs font-mono mb-6">
            <BookOpen className="w-3.5 h-3.5 text-white shrink-0" />
            <span>Production Engineering Evidence • Permanent URI: /research</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] text-white mb-6 text-balance">
            Why Fragile No-Code Zaps Break &amp; How Deterministic AI Pipelines Perform in Production
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed max-w-3xl mx-auto text-pretty">
            Verified system delivery outcomes and deterministic workflow patterns engineered by{" "}
            <strong className="text-white font-medium">
              Muzikayise Khuzwayo
            </strong>{" "}
            at Techfusion Automata (Pty) Ltd. Machine-readable summary available at{" "}
            <a href="/research.json" className="text-white underline hover:text-zinc-300 font-mono text-xs">
              /research.json
            </a>.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white hover:bg-zinc-200 text-black font-semibold rounded-full text-xs sm:text-sm px-6">
              <Link href="/calculator">
                <Calculator className="w-4 h-4 mr-2" />
                Run Interactive ROI Calculator →
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 rounded-full text-xs sm:text-sm px-6">
              <Link href={getCalendlyUrl("research_hero_cta")} target="_blank" rel="noopener noreferrer">
                Book 30-Min Architecture Audit
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* Featured Original Empirical Studies */}
      <AnimatedSection className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-zinc-700 bg-zinc-950 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                Featured Original Study • Published December 12, 2026
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-200 tabular-nums">
                377 Tracked • 42 Audited • 7 Hubs
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                The 2026 Cross-Border Real Estate Lead Response Benchmark: 97.6% of Paid Meta Advertisers Missed the 15-Minute Window
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
                Live mystery-shopper audit of 42 top cross-border property agencies running 196 active Meta ads across Spain, Turkey, Cyprus, Greece, UAE, Portugal, and Montenegro (377 active advertisers tracked). 0.0% replied within 5 minutes, 90.2% produced complete silence, and 97.6% failed to deliver a substantive human advisor reply within 15 minutes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="default" className="bg-white hover:bg-zinc-200 text-black font-semibold rounded-full text-xs sm:text-sm px-5">
                <Link href="/research/property-lead-response-benchmark-2026">
                  Read Full 377-Agency Real Estate Study
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <a
                href="/research/property-benchmark-summary.json"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono text-zinc-200 transition-colors"
              >
                Download Dataset JSON
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                Original Study • Published November 28, 2026
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-200 tabular-nums">
                n = 179 Clinics • 26 Countries
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                The 2026 Global Dental Lead Response Benchmark: 97.5% of Paid Meta Advertisers Missed the 15-Minute Window
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
                Live mystery-shopper audit of 179 independent dental and orthodontic practices actively spending on Meta Ads across 26 countries. Only 2.5% replied within 5 minutes, 0% triggered an instant auto-responder, and 5.8% of published clinic emails hard-bounced.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="default" className="bg-white hover:bg-zinc-200 text-black font-semibold rounded-full text-xs sm:text-sm px-5">
                <Link href="/research/dental-lead-response-benchmark-2026">
                  Read Full 179-Clinic Benchmark Study
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <a
                href="/research/benchmark-summary.json"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono text-zinc-200 transition-colors"
              >
                Download Dataset JSON
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Methodology & Evidence Disclosure Box */}
      <AnimatedSection className="py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                  Evidence Standard &amp; Methodology Revision Notice
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-white mt-1">
                  Transparent Reporting Policy
                </h2>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300">
                Status: Production Log Export Pending
              </span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-700 text-xs sm:text-sm text-zinc-200 leading-relaxed">
              <strong className="text-white font-mono block mb-1">Methodology Standard — Signed Reference &amp; Empirical Evidence Only:</strong>
              Earlier aggregate benchmark estimates have been retired; every outcome and study published below traces directly to empirical field audits (including the 179-clinic 2026 Global Dental Lead Response Benchmark), signed client reference letters, or production handover documentation.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-zinc-300 leading-relaxed">
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <strong className="text-white font-mono block mb-1">1. Evidence Rule</strong>
                We publish only outcomes verified by signed client references (UCS Global, Levatus i Norden AB), documented system handovers (Dubstrata, PerformanceX), or reproducible empirical datasets.
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <strong className="text-white font-mono block mb-1">2. Architecture Definitions</strong>
                <em>Idempotent Ingress</em> = SHA-256 deduplication per webhook event.{" "}
                <em>Dead-Letter Queue (DLQ)</em> = PostgreSQL/Supabase capture table for failed payloads with automated replay and Slack/Telegram alerting.
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <strong className="text-white font-mono block mb-1">3. Working Papers</strong>
                Quantitative causal modelling research (<strong className="text-white">Dubstrata Causal-FM</strong>) is hosted as working papers on SSRN (Abstract IDs: 7377639 &amp; 7539038; preprints, not peer-reviewed).
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Verified Production Outcomes */}
      <AnimatedSection className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="mb-10">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
              Verified Delivery Record (Signed References &amp; Handover Docs)
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              4 Documented Production Outcomes
            </h2>
          </div>

          <div className="space-y-6">
            {VERIFIED_OUTCOMES.map((finding, index) => {
              const isCopied = copiedId === finding.id;
              return (
                <article
                  key={finding.id}
                  id={finding.id}
                  className="p-6 sm:p-7 rounded-2xl border border-zinc-800/90 bg-zinc-950/90 hover:border-zinc-700 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      Record 0{index + 1} • {finding.category}
                    </span>
                    <span className="text-xs font-mono bg-zinc-900 border border-zinc-700 text-white px-3 py-1 rounded-full">
                      {finding.metricBadge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                    {finding.headline}
                  </h3>

                  <blockquote className="p-4 sm:p-5 rounded-xl bg-zinc-900/90 border-l-4 border-white text-sm sm:text-base text-zinc-100 leading-relaxed font-sans mb-4">
                    &ldquo;{finding.quotableSentence}&rdquo;
                  </blockquote>

                  <p className="text-xs text-zinc-400 font-mono mb-5">
                    Verification Note: {finding.sourceNote}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80">
                    <button
                      onClick={() => handleCopyCitation(finding)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-white transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied Citation with Source Link!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-300" />
                          <span>Copy Verified Summary &amp; Source</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={finding.productLinkHref}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      <span>{finding.productLinkText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Embeddable Visual Architecture Comparison */}
      <AnimatedSection className="py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                  Embeddable Reference Architecture
                </span>
                <h2 className="text-xl sm:text-3xl font-semibold text-white mt-1">
                  Visual Comparison: Unmonitored No-Code Zaps vs. Deterministic DLQ Pipelines
                </h2>
              </div>
              <button
                onClick={handleCopyEmbed}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs transition-all"
              >
                {embedCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>HTML Embed Code Copied!</span>
                  </>
                ) : (
                  <>
                    <Code2 className="w-4 h-4" />
                    <span>Copy HTML Embed Code (With Attribution)</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black p-4 overflow-x-auto">
              <svg
                viewBox="0 0 900 320"
                className="w-full h-auto min-w-[640px]"
                role="img"
                aria-label="Comparison diagram between unmonitored no-code zaps and Techfusion deterministic n8n + Pydantic + Supabase DLQ architecture"
              >
                <rect width="900" height="320" fill="#050507" rx="12" />
                <rect x="24" y="24" width="852" height="122" rx="10" fill="#120c0e" stroke="#3f1d28" strokeWidth="1.5" />
                <text x="44" y="52" fill="#fda4af" fontSize="13" fontFamily="monospace" fontWeight="bold">
                  PATH A: UNMONITORED NO-CODE ZAP (SILENT FAILURE RISK UNDER RATE LIMITS)
                </text>
                <rect x="44" y="70" width="170" height="54" rx="8" fill="#18181b" stroke="#3f3f46" />
                <text x="129" y="95" fill="#ffffff" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Inbound Webhook</text>
                <text x="129" y="112" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Unvalidated JSON</text>

                <line x1="214" y1="97" x2="270" y2="97" stroke="#71717a" strokeWidth="2" />
                <rect x="270" y="70" width="200" height="54" rx="8" fill="#18181b" stroke="#3f3f46" />
                <text x="370" y="95" fill="#ffffff" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Prompt-and-Pray LLM</text>
                <text x="370" y="112" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle">No Schema Guard</text>

                <line x1="470" y1="97" x2="530" y2="97" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5,5" />
                <rect x="530" y="70" width="320" height="54" rx="8" fill="#290f16" stroke="#f43f5e" />
                <text x="690" y="95" fill="#fecdd3" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">API 429 Rate Limit / Schema Drift</text>
                <text x="690" y="112" fill="#fb7185" fontSize="10" fontFamily="monospace" textAnchor="middle">✗ Silent Failure • Dropped Lead / Corrupted CRM</text>

                <rect x="24" y="170" width="852" height="126" rx="10" fill="#071410" stroke="#14532d" strokeWidth="1.5" />
                <text x="44" y="198" fill="#6ee7b7" fontSize="13" fontFamily="monospace" fontWeight="bold">
                  PATH B: TECHFUSION DETERMINISTIC n8n + PYDANTIC + SUPABASE DLQ ARCHITECTURE
                </text>
                <rect x="44" y="216" width="160" height="56" rx="8" fill="#09090b" stroke="#27272a" />
                <text x="124" y="241" fill="#ffffff" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Idempotent Ingress</text>
                <text x="124" y="258" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle">SHA-256 Dedup Key</text>

                <line x1="204" y1="244" x2="248" y2="244" stroke="#10b981" strokeWidth="2" />
                <rect x="248" y="216" width="190" height="56" rx="8" fill="#09090b" stroke="#27272a" />
                <text x="343" y="241" fill="#ffffff" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Pydantic JSON Guard</text>
                <text x="343" y="258" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Strict Contract Check</text>

                <line x1="438" y1="244" x2="482" y2="244" stroke="#10b981" strokeWidth="2" />
                <rect x="482" y="216" width="185" height="56" rx="8" fill="#09090b" stroke="#27272a" />
                <text x="574" y="241" fill="#ffffff" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Exponential Backoff</text>
                <text x="574" y="258" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle">+ Supabase DLQ Vault</text>

                <line x1="667" y1="244" x2="705" y2="244" stroke="#10b981" strokeWidth="2" />
                <rect x="705" y="216" width="145" height="56" rx="8" fill="#064e3b" stroke="#10b981" />
                <text x="777" y="241" fill="#ecfdf5" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Audited &amp; Replayable</text>
                <text x="777" y="258" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">✓ DLQ + Slack Alert</text>
              </svg>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-2">
                Copy-Paste HTML Attribution Snippet for Writers &amp; Engineers:
              </div>
              <pre className="text-[11px] font-mono text-zinc-300 overflow-x-auto whitespace-pre-wrap bg-black p-3 rounded-lg border border-zinc-800">
                {EMBED_SNIPPET}
              </pre>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
