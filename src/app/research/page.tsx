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
