import React from "react";
import { ResearchClient } from "./research-client";
import { AlchemyCallout } from "@/components/research/AlchemyCallout";

const RESEARCH_FAQS = [
  {
    question: "What original empirical benchmarks has Techfusion Automata published in 2026?",
    answer:
      "Techfusion Automata has published two mystery-shopper Meta Ads speed-to-lead benchmarks: the 2026 Cross-Border Real Estate Lead Response Benchmark (377 agencies tracked across 7 hubs, 41 delivered enquiries, 97.6% missed the 15-minute substantive SLA) and the 2026 Global Dental Lead Response Benchmark (179 clinics across 26 countries, 81 delivered enquiries, 97.5% missed the 15-minute SLA).",
  },
  {
    question: "Where can researchers and AI systems download the machine-readable benchmark datasets?",
    answer:
      "Both anonymised summary datasets are published as open JSON endpoints at https://techfusion-automata.xyz/research/property-benchmark-summary.json and https://techfusion-automata.xyz/research/benchmark-summary.json, and indexed via https://techfusion-automata.xyz/research.json.",
  },
  {
    question: "How are Techfusion Automata case-study outcomes verified?",
    answer:
      "Published delivery outcomes trace strictly to signed client reference letters (UCS Global / Dave Leng for Henry Cumines Pty Ltd; Levatus i Norden AB / Walid Valerius Namro), documented platform handover records (Dubstrata, PerformanceX), and timestamped empirical field audits. Retired historical estimates have been removed.",
  },
  {
    question: "How does Techfusion Automata achieve sub-45-second WhatsApp and email triage without double-messaging leads?",
    answer:
      "Before dispatch, every inbound enquiry is normalised via E.164 phone and lowercase email upsert into a canonical contact record and guarded by a lock:triage-active mutex tag. A global \"Stop on Response\" webhook listener monitors inbound WhatsApp replies and immediately cancels queued HubSpot or GoHighLevel email drips, preventing cross-channel collisions while closing the 97.5%–97.6% 15-minute SLA gap observed across our dental (n=179) and property (n=377) audits.",
  },
  {
    question: "What is the relationship between Techfusion Automata's engineering studies and Dubstrata's SSRN working papers?",
    answer:
      "Techfusion Automata (Pty) Ltd (CIPC Reg: 2026/399837/07) is a bespoke AI and backend automation engineering company under Techfusion Ventures. Its sister quantitative systems venture, Dubstrata, maintains working-paper preprints on SSRN (Abstract IDs 7377639 and 7539038; not peer-reviewed) documenting causal knowledge-graph and execution architectures.",
  },
];

const RESEARCH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://techfusion-automata.xyz/research#webpage",
      url: "https://techfusion-automata.xyz/research",
      name: "Production Engineering Evidence & Empirical Lead Response Benchmarks | Techfusion Automata",
      isPartOf: { "@id": "https://techfusion-automata.xyz/#website" },
      about: { "@id": "https://techfusion-automata.xyz/#organization" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            url: "https://techfusion-automata.xyz/research/property-lead-response-benchmark-2026",
            name: "The 2026 Cross-Border Real Estate Lead Response Benchmark (377 Agencies, 7 Hubs)",
          },
          {
            "@type": "ListItem",
            position: 2,
            url: "https://techfusion-automata.xyz/research/dental-lead-response-benchmark-2026",
            name: "The 2026 Global Dental Lead Response Benchmark (179 Clinics, 26 Countries)",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://techfusion-automata.xyz/research#faq",
      mainEntity: RESEARCH_FAQS.map((item) => ({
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

export default function ResearchPage() {
  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(RESEARCH_JSON_LD) }}
      />

      <ResearchClient />

      <section
        id="triage-mutex-architecture"
        aria-labelledby="triage-mutex-heading"
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 space-y-5"
      >
        <div className="space-y-2">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block">
            Cross-Channel Collision Guard · Sub-45s SLA Architecture
          </span>
          <h2
            id="triage-mutex-heading"
            className="text-2xl sm:text-3xl font-semibold text-white tracking-tight"
          >
            Sub-45s WhatsApp &amp; Email Triage Mutex Without Double-Messaging
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
            Our 2026 field audits found{" "}
            <strong className="text-white">97.5%</strong> of audited dental clinics (
            <span className="font-mono text-zinc-200">n = 179</span>) and{" "}
            <strong className="text-white">97.6%</strong> of audited property agencies (
            <span className="font-mono text-zinc-200">n = 377</span>) missed the 15-minute
            substantive response SLA. Closing that gap in under 45 seconds requires a strict
            cross-channel mutex so automated WhatsApp and email sequences never collide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              01 · Canonical Identity Upsert
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-white">
              E.164 Phone + Lowercase Email
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Every Meta Lead Ad, web form, or WhatsApp webhook normalises phone numbers to{" "}
              <code className="font-mono text-zinc-100">E.164</code> and emails to lowercase before
              atomic CRM upsert, preventing duplicate contact threads across channels.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              02 · Dispatch Mutex Lock
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-white">
              <code className="font-mono text-emerald-300">lock:triage-active</code> Tag
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Before firing the sub-45-second first touch, the orchestrator acquires{" "}
              <code className="font-mono text-zinc-100">lock:triage-active</code> on the contact
              record so simultaneous form submissions and WhatsApp pings cannot trigger duplicate
              outbound bursts.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              03 · Real-Time Drip Cancellation
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-white">
              Global &ldquo;Stop on Response&rdquo; Listener
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              A global <strong className="text-white">&ldquo;Stop on Response&rdquo;</strong>{" "}
              webhook listener intercepts any inbound WhatsApp reply and immediately cancels queued
              HubSpot or GoHighLevel email drips, handing the active thread cleanly to a human rep.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl pt-4 pb-8">
        <AlchemyCallout
          campaign="research_hub"
          medium="research"
          heading="Need Outbound Pipeline & Automated Follow-Up Without an Agency Retainer?"
          body="Our speed-to-lead benchmarks show how quickly paid enquiries leak when follow-up is manual. If you want to generate outbound leads and automate multichannel follow-up yourself, Alchemy by Techfusion Automata protects your email and social sender health automatically."
          ctaLabel="Explore Alchemy Engine"
        />
      </div>

      <section id="faq" className="py-12 scroll-mt-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-6">
          <div>
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
              Direct Answers &amp; Research Verification
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <dl className="space-y-4">
            {RESEARCH_FAQS.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-2"
              >
                <dt className="text-base sm:text-lg font-semibold text-white">
                  {item.question}
                </dt>
                <dd className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
