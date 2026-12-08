"use client";
import React, { useState } from "react";
import { AnimatedSection } from "./animated-section";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  GitBranch,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getCalendlyUrl } from "@/lib/site-config";

interface CaseStudy {
  id: string;
  client: string;
  role: string;
  tagline: string;
  timeframe: string;
  badge: string;
  tags: string[];
  problem: string;
  bottleneck: string;
  architecture: string;
  outcome: string;
  metric: string;
  verifiedReference: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "henry-cumines",
    client: "Henry Cumines / Ulysses Group Ltd",
    role: "AI Automation Specialist",
    tagline: "Purchase Order & Line-Item Extraction Architecture (Vision OMS)",
    timeframe: "March 2025 – September 2025",
    badge: "Enterprise Logistics & OMS",
    tags: ["n8n", "Supabase", "PDF.co", "Vision LLM", "Email Automation"],
    problem: "Manual purchase order intake from hundreds of international suppliers lived inside spreadsheets, requiring up to 3 full business days per supplier cycle to cross-reference SKUs and draft upstream POs.",
    bottleneck: "Standard Zapier / no-code tools broke on multi-page invoices, non-standard tabular formats, and varying international supplier layouts.",
    architecture: "Architected an autonomous email-to-PO pipeline on managed n8n with cost-optimized LLM extraction, relational SKU catalogue verification in Supabase/Airtable, automatic stock reservation, and upstream supplier PO drafting with account manager CC visibility.",
    outcome: "Compressed supplier purchase order reconciliation from up to 3 full business days down to minutes. Delivered as a complete production handover (post-handover financial metrics remain internal to the client).",
    metric: "3 Business Days -> Minutes",
    verifiedReference: "Signed Reference: Dave Leng, UCS Global (3 November 2026)"
  },
  {
    id: "performancex",
    client: "Digital Authority Partners",
    role: "Head of Integrations & Automation Engineer",
    tagline: "PerformanceX Client Document Intake & Analytics Engine",
    timeframe: "September 2025 – May 2026",
    badge: "Enterprise SaaS & Analytics",
    tags: ["FastAPI", "Drive-to-E-Signature", "Prompt Engineering", "CRM Sync"],
    problem: "Multi-stakeholder corporate client onboarding involved unstandardized client intake documents and manual Drive/spreadsheet handoffs, delaying project kickoff and analytics ingestion.",
    bottleneck: "Manual transcription across spreadsheets and folders resulted in disconnected reporting metrics and delayed management visibility.",
    architecture: "Headed Integrations for PerformanceX. Engineered automated Drive-to-e-signature client onboarding workflows, continuous prompt-tuning feedback loops, and normalized CRM/analytics dashboard ingestion.",
    outcome: "Eliminated manual onboarding document transcription and delivered structured multi-source telemetry into executive dashboards.",
    metric: "Automated Drive-to-E-Sign Onboarding",
    verifiedReference: "Reference: Michael Reddy, Partner & Executive (Digital Authority Partners)"
  },
  {
    id: "levatus",
    client: "Levatus i Norden AB",
    role: "AI & Computer Vision Engineering Partner",
    tagline: "AI Sports Sweden Computer Vision Analytics & QuickBooks Automation",
    timeframe: "May 2025 – October 2025",
    badge: "Nordic CV Analytics & FinTech",
    tags: ["Python", "Roboflow", "OpenCV", "React.js", "n8n", "QuickBooks API"],
    problem: "Needed to evolve AI Sports Sweden from a simple chatbot into a computer-vision football match analytics platform while also automating manual email-to-QuickBooks vendor invoicing for a European business client.",
    bottleneck: "Manual video analysis and spreadsheet-driven invoice entry slowed delivery across multiple teams and accounting workflows.",
    architecture: "Delivered custom computer-vision object tracking (Roboflow, OpenCV, Kalman filtering) and a React.js multi-team portal piloted with Swedish club Lerkils IF, alongside an automated n8n email-to-QuickBooks invoicing pipeline.",
    outcome: "Launched the computer-vision match analytics platform with Lerkils IF and delivered end-to-end automated QuickBooks invoice ingestion.",
    metric: "CV Match Analytics + QuickBooks Automation",
    verifiedReference: "Signed Reference: Walid Valerius Namro, CEO, Levatus i Norden AB (4 November 2026)"
  },
  {
    id: "dubstrata",
    client: "Dubstrata & Simulacra UAT",
    role: "Founder & Principal ML Engineer",
    tagline: "Institutional Data Platform, Autonomous UAT & Causal AI Research",
    timeframe: "2025 – 2026",
    badge: "Autonomous Systems & Research",
    tags: ["FastAPI", "ArcadeDB", "Supabase", "ARQ", "Next.js", "SSRN Working Papers"],
    problem: "Financial and macroeconomic risk platforms fail when data pipelines are noisy or lagged; multi-step web applications require resilient pre-release UX regression testing.",
    bottleneck: "Traditional headless scripts break when UI layouts shift; real-world market and regulatory feeds require point-in-time provenance without lookahead contamination.",
    architecture: "Delivered 7 interconnected production subsystems for dubstrata.com (multi-schema Supabase, ArcadeDB 3072D vector/graph, ARQ workers, FastAPI, Redis WebSockets, Next.js, GCP SRE) and authored Dubstrata Causal-FM working papers on SSRN.",
    outcome: "100% practical completion across all 7 subsystems, 5.0/5.0 vendor rating, active 99.5%+ managed SRE uptime SLA; working papers archived on SSRN (Abstract IDs: 7377639 & 7539038; preprints).",
    metric: "7 Subsystems • 5.0/5.0 • 99.5%+ SLA",
    verifiedReference: "SSRN Working Papers: Abstract 7377639 & 7539038 (Preprints)"
  }
];

export const SuccessStories = () => {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy>(caseStudies[0]);

  return (
    <AnimatedSection className="py-20 sm:py-28 bg-black border-y border-zinc-900" id="case-studies">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15] text-white text-balance">
              Engineering Proof of Work
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3 leading-relaxed font-normal text-pretty">
              Concrete implementations sourced directly from verified client engagements. Real bottlenecks, resilient architectures, and measurable operational outcomes.
            </p>
          </div>

          <Button asChild variant="outline" className="border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-500 hover:text-white rounded-full text-xs font-mono self-start md:self-auto shrink-0">
            <a
              href="https://www.upwork.com/freelancers/~01690494e012631bd1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              Verify On Upwork Profile <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            </a>
          </Button>
        </div>

        {/* Case Studies Tabs / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Selector List */}
          <div className="lg:col-span-4 space-y-3">
            {caseStudies.map((study) => {
              const isSelected = selectedStudy.id === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => setSelectedStudy(study)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${isSelected
                      ? "bg-zinc-900 border-zinc-400 shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                      : "bg-zinc-950/80 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60"
                    }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-mono text-zinc-400 mb-1">
                    <span>{study.badge}</span>
                    <span className="text-zinc-500">{study.timeframe.split('–')[0]}</span>
                  </div>
                  <div className="font-semibold text-white text-sm leading-snug">{study.client}</div>
                  <div className="text-xs text-zinc-400 leading-snug mt-1">{study.tagline}</div>
                  <div className="mt-3 text-xs font-mono text-white font-medium">{study.metric}</div>
                </button>
              );
            })}
          </div>

          {/* Deep-Dive Spec Card */}
          <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800 mb-6">
                <div>
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{selectedStudy.badge}</span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-white mt-1">{selectedStudy.client}</h3>
                  <p className="text-xs font-mono text-zinc-500 mt-0.5">{selectedStudy.role} • {selectedStudy.timeframe}</p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="inline-block px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white font-mono text-xs font-semibold">
                    {selectedStudy.metric}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedStudy.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Technical 4-Part Structure */}
              <div className="space-y-4 text-sm font-sans">
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800">
                  <span className="text-[11px] font-mono text-zinc-400 font-semibold uppercase tracking-wider block mb-1">
                    1. The Operational Problem
                  </span>
                  <p className="text-zinc-300 leading-relaxed">{selectedStudy.problem}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800">
                  <span className="text-[11px] font-mono text-zinc-400 font-semibold uppercase tracking-wider block mb-1">
                    2. Why Standard Tools Broke (The Bottleneck)
                  </span>
                  <p className="text-zinc-300 leading-relaxed">{selectedStudy.bottleneck}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800">
                  <span className="text-[11px] font-mono text-zinc-200 font-semibold uppercase tracking-wider block mb-1">
                    3. The Engineering Architecture
                  </span>
                  <p className="text-zinc-300 leading-relaxed">{selectedStudy.architecture}</p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800">
                  <span className="text-[11px] font-mono text-white font-semibold uppercase tracking-wider block mb-1">
                    4. The Production Outcome
                  </span>
                  <p className="text-zinc-300 leading-relaxed">{selectedStudy.outcome}</p>
                </div>
              </div>
            </div>

            {/* Reference Verification Footer */}
            <div className="mt-8 pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-400 font-mono">
              <span className="text-zinc-400">{selectedStudy.verifiedReference}</span>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/case-studies"
                  className="text-zinc-300 hover:text-white underline underline-offset-4"
                >
                  All Dossiers
                </Link>
                <Link
                  href={getCalendlyUrl(`case_study_${selectedStudy.id}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-zinc-300 inline-flex items-center gap-1 font-semibold"
                >
                  Discuss a Similar Pipeline <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Visible Collapsible Indexable Summary for All Case Studies */}
        <details className="mt-8 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-5 sm:p-6">
          <summary className="cursor-pointer text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white">
            View Complete Text Archive of All 4 Verified Case Studies
          </summary>
          <div className="mt-4 space-y-4 border-t border-zinc-800 pt-4 text-xs text-zinc-400 leading-relaxed">
            {caseStudies.map((study) => (
              <article key={`archive-${study.id}`} className="space-y-1">
                <h4 className="font-semibold text-white">{study.client} — {study.tagline}</h4>
                <p className="font-mono text-zinc-300">{study.role} ({study.timeframe}) • {study.metric}</p>
                <p><strong className="text-zinc-200">Outcome:</strong> {study.outcome}</p>
                <p className="font-mono text-zinc-500">{study.verifiedReference}</p>
              </article>
            ))}
          </div>
        </details>
      </div>
    </AnimatedSection>
  );
};
