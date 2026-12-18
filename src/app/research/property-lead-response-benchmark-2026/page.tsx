import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Calendar,
  Download,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, getCalendlyUrl } from "@/lib/site-config";
import { AlchemyCallout } from "@/components/research/AlchemyCallout";

const CANONICAL_URL = `${SITE_CONFIG.url}/research/property-lead-response-benchmark-2026`;
const OG_IMAGE_PATH = "/research/visuals-property/05-og-hero-1200x630.png";
const PUBLISHED_DATE = "2026-12-12";

export const metadata: Metadata = {
  title:
    "The 2026 Cross-Border Real Estate Lead Response Benchmark: 97.6% of Paid Meta Advertisers Missed the 15-Minute Window",
  description:
    "We tracked 377 cross-border real estate agencies actively spending on Meta Ads across 7 global property hubs and mystery-shopped 42 top advertisers. 97.6% failed to deliver a substantive human reply within 15 minutes — and 0% replied inside 5 minutes.",
  keywords: [
    "Real Estate Marketing",
    "Cross-Border Property",
    "Speed-to-Lead",
    "Meta Ads",
    "AI Lead Response",
    "Benchmark Study",
    "Golden Visa Property Leads",
  ],
  authors: [
    {
      name: "Muzikayise Khuzwayo, Founder & CEO — Techfusion Automata",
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
    title:
      "The 2026 Cross-Border Real Estate Lead Response Benchmark: 97.6% of Paid Meta Advertisers Missed the 15-Minute Window",
    description:
      "We tracked 377 cross-border real estate agencies actively spending on Meta Ads across 7 global property hubs and mystery-shopped 42 top advertisers. 97.6% failed to deliver a substantive human reply within 15 minutes — and 0% replied inside 5 minutes.",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    authors: ["Muzikayise Khuzwayo"],
    tags: [
      "Real Estate Marketing",
      "Cross-Border Property",
      "Speed-to-Lead",
      "Meta Ads",
      "AI Lead Response",
      "Benchmark Study",
    ],
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "The 15-Minute Cross-Border Real Estate Lead Response Benchmark 2026 — 97.6% of paid Meta advertisers missed the 15-minute window",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.founder.twitterHandle,
    creator: SITE_CONFIG.founder.twitterHandle,
    title:
      "2026 Cross-Border Real Estate Lead Benchmark: 97.6% Missed the 15-Min Window",
    description:
      "Empirical mystery-shopper audit of 42 active Meta-ad cross-border real estate agencies across 7 international property hubs (377 tracked).",
    images: [OG_IMAGE_PATH],
  },
};

const KEY_STATS = [
  {
    label: "Meta Advertisers Tracked",
    value: "377",
    detail: "42 mystery-shopped across 7 hubs",
  },
  {
    label: "Missed 15-Min SLA",
    value: "97.6%",
    detail: "40 of 41 delivered enquiries",
  },
  {
    label: "Sub-5-Min Gold Standard",
    value: "0.0%",
    detail: "0 of 41 replied inside 5 min",
  },
  {
    label: "Complete Silence",
    value: "90.2%",
    detail: "37 of 41: no human or auto-reply",
  },
];

const METHODOLOGY_CRITERIA = [
  {
    step: "01",
    title: "Verified Active Ad Spend",
    body: "Sourced directly from the Meta Ad Library across cross-border buyer keywords (Golden Visa, Dubai off-plan, Costa del Sol, Cyprus, Turkey, Portugal, Montenegro). The 42 tested agencies ran 196 live ads (avg 4.7/agency).",
  },
  {
    step: "02",
    title: "High-Intent ICP Filtering",
    body: "Deduplicated 399 raw advertisers down to 377 active agencies across 7 hubs, scored the top 200 ICP brokerages (107 with public email), and tested 42 Tier-1 active advertisers across two waves (Dec 3 & Dec 9).",
  },
  {
    step: "03",
    title: "Standardized Buyer Enquiry",
    body: "Each agency received a realistic, hub-specific international buyer enquiry referencing their active market and requesting inventory details and advisor availability via email.",
  },
  {
    step: "04",
    title: "Strict 15-Minute SLA",
    body: "Every agency was timed to the second; any brokerage failing to deliver a substantive human advisor reply within 15 minutes was logged as a Lost Lead (>15m).",
  },
];

const FUNNEL_ROWS = [
  {
    stage: "Active Meta Property Advertisers Tracked",
    count: "377",
    share: "100.0%",
    finding: "Deduplicated across 7 cross-border hubs (+140 staged Dec 8–11)",
    highlight: false,
  },
  {
    stage: "Top ICP Pool Scored",
    count: "200",
    share: "53.1%",
    finding: "107 (53.5%) published a direct public contact email",
    highlight: false,
  },
  {
    stage: "Mystery-Shopper Enquiries Dispatched",
    count: "42",
    share: "100.0% tested",
    finding: "40 in Batch 1 (Dec 3) + 2 in Batch 2 (Dec 9); 196 active Meta ads",
    highlight: false,
  },
  {
    stage: "Hard-Bounced Public Emails",
    count: "1",
    share: "2.4% of sent",
    finding: "550 5.1.1 Address not found on an active UAE advertiser",
    highlight: false,
  },
  {
    stage: "Delivered Mystery-Shopper Enquiries",
    count: "41",
    share: "100.0% of base",
    finding: "Verified inbox delivery",
    highlight: true,
  },
  {
    stage: "Replied Within 5 Minutes (Gold Standard)",
    count: "0",
    share: "0.0%",
    finding: "Zero agencies met the 5-minute benchmark",
    highlight: false,
  },
  {
    stage: "Substantive Human Reply ≤ 15 Minutes",
    count: "1",
    share: "2.4%",
    finding: "Cyprus developer replied substantively at 14 minutes",
    highlight: false,
  },
  {
    stage: "Holding Ack Only ≤ 15 Minutes",
    count: "1",
    share: "2.4%",
    finding: "Spain agency sent 15m holding note; no advisor reply after 2h",
    highlight: false,
  },
  {
    stage: "Missed 15-Minute Window (Strict Lost Leads)",
    count: "40",
    share: "97.6%",
    finding: "39/41 (95.1%) if counting the holding ack as within 15m",
    highlight: true,
  },
  {
    stage: "Instant Auto-Responder Detected",
    count: "1",
    share: "2.4%",
    finding: "Automated receipt only; zero human follow-up inside 15m",
    highlight: false,
  },
  {
    stage: "Late Human Reply Logged (> 15 Min)",
    count: "1",
    share: "2.4%",
    finding: "Cyprus agency replied at 70 minutes with listings",
    highlight: false,
  },
  {
    stage: "Complete Silence (No Human, No Auto-Reply)",
    count: "37",
    share: "90.2%",
    finding: "Paid international buyer enquiry dropped into a silent inbox",
    highlight: false,
  },
];

const HUB_ROWS = [
  {
    hub: "Spain",
    markets: "Costa del Sol, Marbella, Mallorca",
    tracked: "56",
    delivered: "10",
    missed: "10",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "Turkey",
    markets: "Istanbul, Alanya, Bodrum, Muğla",
    tracked: "87",
    delivered: "8",
    missed: "8",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "Cyprus",
    markets: "Limassol, Paphos (1 reply at 14m, 1 late at 70m)",
    tracked: "48",
    delivered: "8",
    missed: "7",
    rate: "87.5%",
    isTotal: false,
  },
  {
    hub: "Greece",
    markets: "Athens, Golden Visa residences",
    tracked: "38",
    delivered: "6",
    missed: "6",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "UAE",
    markets: "Dubai & Abu Dhabi (6 tested, 1 hard bounce)",
    tracked: "108",
    delivered: "5",
    missed: "5",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "Portugal",
    markets: "Lisbon, Algarve, Silver Coast",
    tracked: "32",
    delivered: "3",
    missed: "3",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "Montenegro",
    markets: "Adriatic luxury coastal villas",
    tracked: "8",
    delivered: "1",
    missed: "1",
    rate: "100.0%",
    isTotal: false,
  },
  {
    hub: "Global Total",
    markets: "7 international property hubs",
    tracked: "377",
    delivered: "41",
    missed: "40",
    rate: "97.6%",
    isTotal: true,
  },
];

const REVENUE_MATH = [
  {
    label: "Average Commission per Closed Transaction",
    value: "€7,500–€10,000 / $12,000",
    note: "Europe & Turkey (€) · UAE ($)",
  },
  {
    label: "Baseline Scenario (>15-min manual reply)",
    value: "1.5 deals/mo",
    note: "€11,250–€15,000/mo (€) · $18,000/mo (UAE)",
  },
  {
    label: "Fast-Response Scenario (Sub-60s AI + 7-day recovery)",
    value: "2.5 deals/mo",
    note: "€18,750–€25,000/mo (€) · $30,000/mo (UAE)",
  },
  {
    label: "Monthly Commission Upside (+1 closed deal/mo)",
    value: "+€7,500 to +€10,000/mo",
    note: "+$12,000/mo in UAE — zero extra ad spend",
  },
  {
    label: "Annualized Commission Opportunity",
    value: "+€90k–€120k/yr",
    note: "+$144,000/yr in UAE",
  },
];

const FIX_COMPONENTS = [
  {
    step: "01",
    title: "Sub-60-Second Multilingual AI Response (24/7)",
    body: "Every Meta Lead Form, portal enquiry, email, or WhatsApp message receives an instant reply in the buyer's language qualifying budget, timeline, cash vs. financing, and Golden Visa or yield goals.",
  },
  {
    step: "02",
    title: "Instant WhatsApp + Email Dual Hand-Off",
    body: "Delivers curated property matches and a direct advisor Zoom or viewing calendar link across both WhatsApp and email so overseas buyers across time zones never go cold.",
  },
  {
    step: "03",
    title: "Automated Day 0 / Day 3 / Day 7 Recovery",
    body: "Structured follow-ups re-engage distracted international investors and route hot replies directly into your CRM (HubSpot, Pipedrive, GoHighLevel, Bitrix24, Salesforce) with instant advisor alerts.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "What percentage of cross-border real estate agencies running Meta Ads respond within 15 minutes?",
    answer:
      "In Techfusion Automata's 2026 Cross-Border Real Estate Lead Response Benchmark (377 active Meta advertisers tracked across 7 hubs, 41 delivered mystery-shopper enquiries), only 2.4% (1 of 41) delivered a substantive human advisor reply within 15 minutes; 97.6% missed the 15-minute substantive SLA and 0.0% replied within 5 minutes.",
  },
  {
    question:
      "How quickly should a real estate agency respond to a paid international buyer lead?",
    answer:
      "High-performing brokerages respond in under 60 seconds via multilingual AI over email and WhatsApp, qualifying budget, timeline, and residency or yield goals while offering a direct advisor call booking link before the buyer contacts competing agencies.",
  },
  {
    question:
      "How were the 377 cross-border real estate agencies selected?",
    answer:
      "All 377 agencies were verified in the Meta Ad Library across cross-border buyer keywords in 7 international hubs (Spain, Turkey, Cyprus, Greece, UAE, Portugal, and Montenegro). We scored the top 200 ICP brokerages (107 with public email) and mystery-shopped 42 Tier-1 active advertisers collectively running 196 live Meta ads across two waves (Dec 3 and Dec 9, 2026).",
  },
  {
    question:
      "Why did 90.2% of delivered enquiries receive complete silence?",
    answer:
      "Even though 78.6% (33 of 42) of tested brokerages operated WhatsApp or chat widgets and 50.0% (21 of 42) ran multi-language sites, most lacked deterministic CRM webhook routing, dead-letter queues, and 24/7 after-hours SLA triggers—leaving 37 of 41 delivered enquiries with neither a human advisor reply nor an automated acknowledgement.",
  },
  {
    question:
      "How does sub-60-second multilingual AI intake comply with GDPR and POPIA?",
    answer:
      "Techfusion Automata's intake pipelines enforce explicit lead-form consent capture, zero AI model training on client PII, regional data isolation, encrypted secret vaults, and audited human advisor hand-off directly inside existing HubSpot, Pipedrive, GoHighLevel, Bitrix24, or Salesforce CRMs.",
  },
];

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Key Findings" },
  { id: "methodology", num: "02", label: "Methodology" },
  { id: "funnel-breakdown", num: "03", label: "Funnel Breakdown" },
  { id: "regional-breakdown", num: "04", label: "7-Hub Breakdown" },
  { id: "field-failure-patterns", num: "05", label: "Field Failure Patterns" },
  { id: "revenue-math", num: "06", label: "Commission Math" },
  { id: "seven-day-fix", num: "07", label: "The 7-Day Fix" },
  { id: "guarantee-cta", num: "08", label: "30-Day Guarantee" },
  { id: "faq", num: "09", label: "FAQ" },
];

const STUDY_TAGS = [
  "Real Estate Marketing",
  "Cross-Border Property",
  "Speed-to-Lead",
  "Meta Ads",
  "AI Lead Response",
  "Benchmark Study",
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "The 2026 Cross-Border Real Estate Lead Response Benchmark: 97.6% of Paid Meta Advertisers Missed the 15-Minute Window",
      author: {
        "@type": "Person",
        name: "Muzikayise Khuzwayo",
        url: SITE_CONFIG.founder.personalSite,
      },
      publisher: {
        "@type": "Organization",
        name: "Techfusion Automata (Pty) Ltd",
        url: SITE_CONFIG.url,
      },
      datePublished: PUBLISHED_DATE,
      dateModified: PUBLISHED_DATE,
      mainEntityOfPage: CANONICAL_URL,
      image: `${SITE_CONFIG.url}${OG_IMAGE_PATH}`,
    },
    {
      "@type": "Dataset",
      name: "Global Cross-Border Real Estate Ad-Spend & Lead Response Benchmark 2026",
      description:
        "Empirical speed-to-lead benchmark tracking 377 active Meta-ad cross-border real estate agencies across 7 international property hubs with live mystery-shopper audits of 42 top advertisers.",
      creator: {
        "@type": "Organization",
        name: "Techfusion Automata",
        url: SITE_CONFIG.url,
      },
      datePublished: PUBLISHED_DATE,
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_CONFIG.url}/research/property-benchmark-summary.json`,
      },
      variableMeasured: [
        "15-minute substantive response SLA pass rate",
        "Sub-5-minute human reply rate",
        "Auto-responder adoption rate",
        "Public email bounce rate",
      ],
    },
    {
      "@type": "FAQPage",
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

export default function PropertyBenchmark2026Page() {
  const calendlyUrl = getCalendlyUrl("property_benchmark_2026");

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Research</span>
          </Link>
        </nav>

        <header className="pb-10 mb-12 border-b border-zinc-800">
          <div className="flex flex-wrap items-center gap-2.5 mb-5 text-xs font-mono">
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200">
              Original Research
            </span>
            <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 tabular-nums">
              377 Tracked · 42 Audited · 7 Hubs
            </span>
            <span className="text-zinc-400 tabular-nums">5 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15] max-w-4xl mb-5 text-balance">
            The 2026 Cross-Border Real Estate Lead Response Benchmark: 97.6% of
            Paid Meta Advertisers Missed the 15-Minute Window
          </h1>

          <p className="text-sm text-zinc-400 mb-8">
            <strong className="font-semibold text-white">
              By Muzikayise Khuzwayo
            </strong>{" "}
            <span aria-hidden="true">·</span>{" "}
            <span>Techfusion Automata Research</span>{" "}
            <span aria-hidden="true">·</span>{" "}
            <time dateTime={PUBLISHED_DATE}>December 12, 2026</time>
          </p>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl border border-zinc-800 bg-zinc-950">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <dt className="text-xs text-zinc-400">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-mono font-semibold text-white tabular-nums">
                  {stat.value}
                </dd>
                <p className="text-xs text-zinc-400 leading-snug">
                  {stat.detail}
                </p>
              </div>
            ))}
          </dl>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <article className="lg:col-span-8 space-y-12 min-w-0">
            <figure className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
              <Image
                src={OG_IMAGE_PATH}
                alt="The 15-Minute Cross-Border Real Estate Lead Response Benchmark 2026"
                width={2400}
                height={1260}
                priority
                className="w-full h-auto block"
              />
              <figcaption className="px-5 py-3 border-t border-zinc-800 text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Figure 1 · Empirical audit of 42 active Meta Ads cross-border
                  property agencies (377 tracked)
                </span>
                <span className="font-mono text-zinc-500">Dec 2026</span>
              </figcaption>
            </figure>

            <section
              id="executive-summary"
              className="space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Key Findings
              </h2>

              <p className="text-base text-zinc-300 leading-relaxed">
                We tracked{" "}
                <strong className="font-semibold text-white tabular-nums">
                  377 active Meta-ad cross-border real estate agencies
                </strong>{" "}
                across{" "}
                <strong className="font-semibold text-white tabular-nums">
                  7 international property hubs
                </strong>{" "}
                (UAE, Turkey, Spain, Cyprus, Greece, Portugal, and Montenegro)
                and mystery-shopped{" "}
                <strong className="font-semibold text-white tabular-nums">
                  42 top advertisers
                </strong>{" "}
                collectively running 196 live Meta ads.
              </p>

              <ul className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      97.6% (40 of 41)
                    </strong>{" "}
                    of delivered buyer enquiries received zero substantive human
                    advisor reply within 15 minutes (
                    <strong className="font-semibold text-white tabular-nums">
                      95.1%
                    </strong>{" "}
                    if counting one 15-min holding acknowledgement).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      0.0% (0 of 41)
                    </strong>{" "}
                    replied within the 5-minute gold standard, and{" "}
                    <strong className="font-semibold text-white tabular-nums">
                      90.2% (37 of 41)
                    </strong>{" "}
                    produced complete silence (no human reply and no
                    auto-responder).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      Only 2.4% (1 of 41)
                    </strong>{" "}
                    delivered a real advisor reply inside 15 minutes (Cyprus, 14
                    min), while an active UAE advertiser bounced immediately
                    with{" "}
                    <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                      550 5.1.1 Address not found
                    </code>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      100% missed the 15-minute substantive SLA
                    </strong>{" "}
                    in Spain (10/10), Turkey (8/8), Greece (6/6), UAE (5/5
                    deliverable), Portugal (3/3), and Montenegro (1/1).
                  </span>
                </li>
              </ul>

              <blockquote className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 border-l-2 border-l-white">
                <p className="text-lg font-medium text-white leading-relaxed">
                  Cross-border property agencies do not have a lead-generation
                  problem — they have a{" "}
                  <strong className="font-semibold">
                    post-click response infrastructure problem
                  </strong>
                  . Multi-language sites and WhatsApp widgets still leak
                  high-commission buyers whenever advisors are on viewings, in
                  different time zones, or triaging inboxes manually.
                </p>
              </blockquote>
            </section>

            <section
              id="methodology"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Study Methodology
              </h2>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {METHODOLOGY_CRITERIA.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2"
                  >
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      Step {item.step}
                    </span>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              id="funnel-breakdown"
              className="pt-10 border-t border-zinc-800 space-y-6 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Funnel Breakdown (377 Tracked → 42 Mystery-Shopped)
              </h2>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-zinc-800 bg-zinc-900/70 text-xs font-mono text-zinc-300">
                        <th scope="col" className="py-3.5 px-4 font-medium">
                          Stage
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Count
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Share
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-medium">
                          Finding
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/80">
                      {FUNNEL_ROWS.map((row) => (
                        <tr
                          key={row.stage}
                          className={
                            row.highlight ? "bg-zinc-900/60" : "bg-transparent"
                          }
                        >
                          <td
                            className={`py-3.5 px-4 ${
                              row.highlight
                                ? "font-semibold text-white"
                                : "text-zinc-200"
                            }`}
                          >
                            {row.stage}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                            {row.count}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-zinc-200 tabular-nums whitespace-nowrap">
                            {row.share}
                          </td>
                          <td className="py-3.5 px-4 text-zinc-400">
                            {row.finding}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <figure className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-6">
                <div className="max-w-md mx-auto overflow-hidden rounded-xl border border-zinc-800">
                  <Image
                    src="/research/visuals-property/02-funnel-leakage-card.png"
                    alt="Cross-Border Property Meta Ad Lead Leakage Funnel — 377 tracked agencies, 42 mystery-shopped, 0 sub-5-minute replies"
                    width={2160}
                    height={2700}
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-4 text-center text-xs text-zinc-400">
                  Figure 2 · Lead leakage funnel (377 tracked → 41 delivered → 1
                  substantive reply inside 15 minutes)
                </figcaption>
              </figure>
            </section>

            <section
              id="regional-breakdown"
              className="pt-10 border-t border-zinc-800 space-y-6 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Breakdown Across 7 Cross-Border Property Hubs
              </h2>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-zinc-800 bg-zinc-900/70 text-xs font-mono text-zinc-300">
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium whitespace-nowrap"
                        >
                          Property Hub
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Tracked
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Delivered
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Missed 15m
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Failure Rate
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/80">
                      {HUB_ROWS.map((row) => (
                        <tr
                          key={row.hub}
                          className={
                            row.isTotal ? "bg-zinc-900/80" : "bg-transparent"
                          }
                        >
                          <td className="py-3.5 px-4">
                            <span
                              className={
                                row.isTotal
                                  ? "font-semibold text-white"
                                  : "font-medium text-zinc-100"
                              }
                            >
                              {row.hub}
                            </span>
                            {row.markets && (
                              <span className="block text-xs text-zinc-400 mt-0.5">
                                {row.markets}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-zinc-200 tabular-nums whitespace-nowrap">
                            {row.tracked}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-zinc-200 tabular-nums whitespace-nowrap">
                            {row.delivered}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-zinc-200 tabular-nums whitespace-nowrap">
                            {row.missed}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                            {row.rate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <figure className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-6">
                <div className="max-w-md mx-auto overflow-hidden rounded-xl border border-zinc-800">
                  <Image
                    src="/research/visuals-property/03-regional-breakdown-card.png"
                    alt="15-Minute Substantive Failure Rate across Spain, Turkey, Greece, UAE, Portugal, Montenegro, and Cyprus"
                    width={2160}
                    height={2700}
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-4 text-center text-xs text-zinc-400">
                  Figure 3 · 15-minute substantive failure rate across 7
                  international property hubs
                </figcaption>
              </figure>
            </section>

            <section
              id="field-failure-patterns"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Three Field Failure Patterns
              </h2>

              <div className="space-y-4">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    1. Multi-Language Sites &amp; Chat Widgets Masking Silent
                    Inboxes (90.2% Silence Rate)
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Among the 42 tested brokerages,{" "}
                    <span className="tabular-nums">78.6%</span> (33/42) ran
                    WhatsApp/chat widgets,{" "}
                    <span className="tabular-nums">76.2%</span> (32/42) had web
                    forms, and <span className="tabular-nums">50.0%</span>{" "}
                    (21/42) operated multi-language sites — yet{" "}
                    <span className="tabular-nums">37 of 41</span> delivered
                    enquiries received neither a human reply nor an automated
                    confirmation.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    2. Holding Acknowledgements That Never Hand Off
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    One Costa del Sol agency sent a 15-minute holding reply
                    (&ldquo;an agent will get back to you&rdquo;) with zero
                    advisor follow-up two hours later. Another Cyprus agency
                    replied with listings at{" "}
                    <span className="tabular-nums">70 minutes</span> — long
                    after a high-intent international buyer has messaged three
                    competing brokerages.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    3. Broken Public Contact Endpoints on Live Paid Campaigns
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    One active UAE advertiser running live Meta campaigns
                    bounced our buyer enquiry immediately with{" "}
                    <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                      550 5.1.1 Address not found
                    </code>
                    . When a single deal carries{" "}
                    <span className="tabular-nums">€7,500–$12,000+</span> in
                    commission, one broken inbox quietly burns months of ad
                    spend.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="revenue-math"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Commission Math: What Slow Follow-Up Costs
              </h2>

              <dl className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
                {REVENUE_MATH.map((row) => (
                  <div
                    key={row.label}
                    className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                  >
                    <dt className="text-sm text-zinc-400">{row.label}</dt>
                    <dd className="sm:text-right shrink-0">
                      <span className="block text-sm sm:text-base font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                        {row.value}
                      </span>
                      {row.note && (
                        <span className="block text-xs text-zinc-400 mt-0.5">
                          {row.note}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                <p className="text-sm text-zinc-300">
                  Closing just{" "}
                  <strong className="font-semibold text-white">
                    +1 extra deal per month
                  </strong>{" "}
                  from existing Meta ad spend recovers{" "}
                  <strong className="font-semibold text-white tabular-nums">
                    +€90,000–€120,000/yr
                  </strong>{" "}
                  (or{" "}
                  <strong className="font-semibold text-white tabular-nums">
                    +$144,000/yr
                  </strong>{" "}
                  in UAE).
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-white transition-colors shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Model Your Agency&apos;s Numbers</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section
              id="seven-day-fix"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                How Top Brokerages Fix This in Under 7 Days
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {FIX_COMPONENTS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-xs text-zinc-400 px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-900 tabular-nums shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="guarantee-cta"
              className="pt-10 border-t border-zinc-800 space-y-6 scroll-mt-28"
            >
              <div className="rounded-2xl border border-zinc-700 bg-zinc-950 p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Written 30-Day Performance Guarantee</span>
                </div>

                <div className="space-y-2.5">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Test Your Brokerage Free — Backed by Our 30-Day Guarantee
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    Book a 30-minute call and we&apos;ll benchmark your
                    agency&apos;s live Meta ad response time, then install
                    sub-60-second multilingual AI qualification and 7-day
                    WhatsApp/email recovery directly into your existing CRM.
                  </p>
                </div>

                <blockquote className="rounded-xl border border-zinc-800 bg-black p-5 border-l-2 border-l-emerald-400">
                  <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                    If we don&apos;t increase your qualified buyer conversations
                    and booked viewings by at least 10% within 30 days, you get
                    100% of your money back.
                  </p>
                </blockquote>

                <p className="text-xs text-zinc-300 leading-relaxed rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
                  <strong className="text-white">
                    Zero software migration &amp; GDPR/POPIA-first:
                  </strong>{" "}
                  Plugs directly into your existing Meta Lead Forms, WhatsApp
                  Business API, property portals, and CRM (HubSpot, Pipedrive,
                  GoHighLevel, Bitrix24, Salesforce).
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-6 rounded-lg bg-white hover:bg-zinc-200 text-black text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book a 30-Minute Call</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-xs text-zinc-400 pt-2 border-t border-zinc-800">
                  <strong className="text-zinc-200">Dataset Access:</strong>{" "}
                  Anonymized summary JSON updated as our cross-border property
                  audit expands.{" "}
                  <a
                    href="/research/property-benchmark-summary.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:text-zinc-300 font-mono"
                  >
                    View property-benchmark-summary.json
                  </a>
                </p>
              </div>

              <AlchemyCallout
                campaign="property_benchmark_2026"
                medium="research"
                heading="Need Self-Serve Outbound for Cross-Border Buyers & Investor Networks?"
                body="Automata engineers done-for-you sub-60s inbound speed-to-lead for your paid ad and portal enquiries. If your brokerage also wants a self-serve multichannel outreach engine to reach international investors and partner agents while protecting sender health, explore Alchemy by Techfusion Automata."
                ctaLabel="Explore Alchemy"
              />
            </section>

            <section
              id="faq"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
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

              <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-zinc-400 mr-1">
                  Topics:
                </span>
                {STUDY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded border border-zinc-800 bg-zinc-950 text-[11px] font-mono text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto space-y-4 pb-2">
            <div className="rounded-2xl border border-zinc-700 bg-zinc-950 p-5 space-y-3.5">
              <p className="font-mono text-xs text-emerald-400">
                30-Day Guarantee
              </p>
              <h2 className="text-base font-semibold text-white leading-snug">
                +10% qualified buyer conversations in 30 days — or 100% money
                back
              </h2>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Book a call to test your agency&apos;s Meta ad response time and
                deploy sub-60s multilingual AI follow-up in under 7 days.
              </p>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 px-4 rounded-lg bg-white hover:bg-zinc-200 text-black text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Book a 30-Minute Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-[11px] text-zinc-400 leading-snug">
                GDPR- &amp; POPIA-conscious · Works with HubSpot, Pipedrive,
                GoHighLevel, Bitrix24 &amp; WhatsApp Business.
              </p>
            </div>

            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
            >
              <p className="font-mono text-xs text-zinc-400 mb-2.5">
                In This Study
              </p>
              <ul className="space-y-1 text-xs">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 py-1 text-zinc-300 hover:text-white transition-colors"
                    >
                      <span className="font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-3">
              <p className="font-mono text-xs text-zinc-400">
                Open Dataset &amp; Companion Brief
              </p>
              <a
                href="/research/property-benchmark-summary.json"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-9 px-3.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs font-mono inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>property-benchmark-summary.json</span>
              </a>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Executive investor &amp; operator thesis:{" "}
                <a
                  href="https://techfusion-ventures.xyz/insights/why-paid-acquisition-is-broken-for-cross-border-real-estate-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 underline underline-offset-4 hover:text-white"
                >
                  Techfusion Ventures Dispatch
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
