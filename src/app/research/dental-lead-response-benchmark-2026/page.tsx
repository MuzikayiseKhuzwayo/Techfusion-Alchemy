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

const CANONICAL_URL = `${SITE_CONFIG.url}/research/dental-lead-response-benchmark-2026`;
const OG_IMAGE_PATH = "/research/visuals/05-og-hero-1200x630.png";
const PUBLISHED_DATE = "2026-11-28";

export const metadata: Metadata = {
  title:
    "The 2026 Global Dental Lead Response Benchmark: 97.5% of Paid Meta Advertisers Missed the 15-Minute Window",
  description:
    "We audited 179 independent dental practices actively spending on Meta Ads across 26 countries. 97.5% failed to respond to a live patient enquiry within 15 minutes — and 0% triggered an instant auto-responder.",
  keywords: [
    "Dental Marketing",
    "Speed-to-Lead",
    "Meta Ads",
    "AI Lead Response",
    "Benchmark Study",
    "Dental Implants Lead Conversion",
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
      "The 2026 Global Dental Lead Response Benchmark: 97.5% of Paid Meta Advertisers Missed the 15-Minute Window",
    description:
      "We audited 179 independent dental practices actively spending on Meta Ads across 26 countries. 97.5% failed to respond to a live patient enquiry within 15 minutes — and 0% triggered an instant auto-responder.",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    authors: ["Muzikayise Khuzwayo"],
    tags: [
      "Dental Marketing",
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
        alt: "The 15-Minute Dental Lead Response Benchmark 2026 — 97.5% of paid Meta advertisers missed the 15-minute window",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.founder.twitterHandle,
    creator: SITE_CONFIG.founder.twitterHandle,
    title:
      "2026 Global Dental Lead Response Benchmark: 97.5% Missed the 15-Min Window",
    description:
      "Empirical mystery-shopper audit of 179 independent dental practices running paid Meta Ads across 26 countries.",
    images: [OG_IMAGE_PATH],
  },
};

const KEY_STATS = [
  {
    label: "Meta Advertisers Audited",
    value: "179",
    detail: "Independent clinics across 26 countries",
  },
  {
    label: "Missed 15-Min SLA",
    value: "97.5%",
    detail: "79 of 81 delivered enquiries",
  },
  {
    label: "Instant Auto-Responder",
    value: "0.0%",
    detail: "0 of 81 sent an immediate reply",
  },
  {
    label: "Sub-5-Min Gold Standard",
    value: "2.5%",
    detail: "2 of 81 replied (~4 min each)",
  },
];

const METHODOLOGY_CRITERIA = [
  {
    step: "01",
    title: "Verified Active Ad Spend",
    body: "Sourced directly from the Meta Ad Library across high-intent keywords (implants, All-on-4, veneers, Invisalign, orthodontist, emergency dentist).",
  },
  {
    step: "02",
    title: "Independent Practices Only",
    body: "Excluded corporate chains, national franchises, ecommerce brands, agencies, and lead aggregators.",
  },
  {
    step: "03",
    title: "Standardized Patient Enquiry",
    body: "Each clinic with a public contact email received a natural, treatment-specific consultation enquiry referencing their active Meta ad.",
  },
  {
    step: "04",
    title: "Strict 15-Minute SLA",
    body: "Every clinic was timed to the second; any practice with no human reply inside 15 minutes was logged as a Lost Lead (>15m).",
  },
];

const FUNNEL_ROWS = [
  {
    stage: "Active Meta Dental Advertisers Audited",
    count: "179",
    share: "100.0%",
    finding: "Independent clinics across 26 countries",
    highlight: false,
  },
  {
    stage: "Published Direct Contact Email on Website",
    count: "86",
    share: "48.0%",
    finding: "52.0% require phone calls or web forms only",
    highlight: false,
  },
  {
    stage: "Hard-Bounced / Broken Public Emails",
    count: "5",
    share: "5.8% of emails",
    finding: "Misconfigured mail relays, typos, or full inboxes",
    highlight: false,
  },
  {
    stage: "Delivered Mystery-Shopper Enquiries",
    count: "81",
    share: "100.0% of base",
    finding: "Verified inbox delivery",
    highlight: true,
  },
  {
    stage: "Replied Within 5 Minutes (Gold Standard)",
    count: "2",
    share: "2.5%",
    finding: "Both human replies arrived at ~4 minutes",
    highlight: false,
  },
  {
    stage: "Replied Between 5 and 15 Minutes",
    count: "0",
    share: "0.0%",
    finding: "Zero practices landed in the 5–15 min band",
    highlight: false,
  },
  {
    stage: "Missed 15-Minute Window (Lost Leads)",
    count: "79",
    share: "97.5%",
    finding: "No human reply inside 15 minutes",
    highlight: true,
  },
  {
    stage: "Instant Auto-Responder Detected",
    count: "0",
    share: "0.0%",
    finding: "No immediate confirmation or booking link sent",
    highlight: false,
  },
];

const REGIONAL_ROWS = [
  {
    region: "United States",
    markets: "",
    audited: "85",
    delivered: "27",
    missed: "27",
    rate: "100.0%",
    isTotal: false,
  },
  {
    region: "Canada",
    markets: "",
    audited: "13",
    delivered: "10",
    missed: "10",
    rate: "100.0%",
    isTotal: false,
  },
  {
    region: "United Kingdom",
    markets: "",
    audited: "16",
    delivered: "9",
    missed: "9",
    rate: "100.0%",
    isTotal: false,
  },
  {
    region: "Europe",
    markets: "NL, ES, HU, CZ, BG, MD, HR, TR",
    audited: "12",
    delivered: "9",
    missed: "9",
    rate: "100.0%",
    isTotal: false,
  },
  {
    region: "APAC & Africa",
    markets: "NZ, MY, PH, VN, TH, ZA, NG",
    audited: "15",
    delivered: "11",
    missed: "11",
    rate: "100.0%",
    isTotal: false,
  },
  {
    region: "Australia",
    markets: "",
    audited: "21",
    delivered: "10",
    missed: "9",
    rate: "90.0%",
    isTotal: false,
  },
  {
    region: "India",
    markets: "",
    audited: "6",
    delivered: "5",
    missed: "4",
    rate: "80.0%",
    isTotal: false,
  },
  {
    region: "Other Tracked Markets",
    markets: "JP, SE, CL, TW, DE, PL",
    audited: "11",
    delivered: "0 (form/phone only)",
    missed: "—",
    rate: "—",
    isTotal: false,
  },
  {
    region: "Global Total",
    markets: "26 countries",
    audited: "179",
    delivered: "81",
    missed: "79",
    rate: "97.5%",
    isTotal: true,
  },
];

const REVENUE_MATH = [
  { label: "Monthly Meta Ad Spend", value: "$3,000", note: "" },
  {
    label: "Monthly Patient Enquiries",
    value: "60 leads",
    note: "$50 cost per lead",
  },
  {
    label: "Average Accepted Case Value",
    value: "$4,500",
    note: "Blended implant / aligner / veneer",
  },
  {
    label: "Current Conversion (>15-min manual reply)",
    value: "10% → 6 patients/mo",
    note: "$27,000 monthly revenue",
  },
  {
    label: "Post-Automation Lift (+10% to +25% booked)",
    value: "+$4,500 to +$9,000/mo",
    note: "+1–2 high-ticket cases every 30 days",
  },
];

const FIX_COMPONENTS = [
  {
    step: "01",
    title: "Sub-60-Second AI Response (24/7)",
    body: "Every form, email, SMS, or WhatsApp enquiry receives a treatment-specific reply in under 60 seconds with a direct booking link.",
  },
  {
    step: "02",
    title: "Multi-Channel Hand-Off",
    body: "Instant email + SMS/WhatsApp confirmation so prospects never miss your reply in a Promotions tab.",
  },
  {
    step: "03",
    title: "Automated 7-Day Follow-Up",
    body: "Day 1, Day 3, and Day 7 check-ins recover 20–35% of distracted ad clicks without adding front-desk workload.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "What percentage of dental clinics running Meta Ads respond within 15 minutes?",
    answer:
      "In Techfusion Automata's 2026 Global Dental Lead Response Benchmark (n=179 active Meta advertisers, 81 delivered enquiries), only 2.5% (2 of 81) responded within 15 minutes; 97.5% missed the 15-minute window.",
  },
  {
    question:
      "How quickly should a dental practice respond to a paid Meta ad lead?",
    answer:
      "Best-in-class clinics respond in under 60 seconds via automated email and SMS/WhatsApp with a direct consultation booking link, capturing intent before the prospect contacts a competing clinic.",
  },
];

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Key Findings" },
  { id: "methodology", num: "02", label: "Methodology" },
  { id: "funnel-breakdown", num: "03", label: "Funnel Breakdown" },
  { id: "regional-breakdown", num: "04", label: "Regional Breakdown" },
  { id: "field-failure-patterns", num: "05", label: "Field Failure Patterns" },
  { id: "revenue-math", num: "06", label: "Revenue Math" },
  { id: "seven-day-fix", num: "07", label: "The 7-Day Fix" },
  { id: "guarantee-cta", num: "08", label: "30-Day Guarantee" },
  { id: "faq", num: "09", label: "FAQ" },
];

const STUDY_TAGS = [
  "Dental Marketing",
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
        "The 2026 Global Dental Lead Response Benchmark: 97.5% of Paid Meta Advertisers Missed the 15-Minute Window",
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
      name: "Global Dental Ad-Spend & Lead Response Benchmark 2026",
      description:
        "Empirical speed-to-lead benchmark of 179 independent dental and orthodontic clinics actively running Meta Ads across 26 countries.",
      creator: {
        "@type": "Organization",
        name: "Techfusion Automata",
        url: SITE_CONFIG.url,
      },
      datePublished: PUBLISHED_DATE,
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_CONFIG.url}/research/benchmark-summary.json`,
      },
      variableMeasured: [
        "15-minute response SLA pass rate",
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

export default function DentalBenchmark2026Page() {
  const calendlyUrl = getCalendlyUrl("dental_benchmark_2026");

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Research</span>
          </Link>
        </nav>

        {/* Study Header */}
        <header className="pb-10 mb-12 border-b border-zinc-800">
          <div className="flex flex-wrap items-center gap-2.5 mb-5 text-xs font-mono">
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200">
              Original Research
            </span>
            <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 tabular-nums">
              179 Clinics · 26 Countries
            </span>
            <span className="text-zinc-400 tabular-nums">5 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15] max-w-4xl mb-5 text-balance">
            The 2026 Global Dental Lead Response Benchmark: 97.5% of Paid Meta
            Advertisers Missed the 15-Minute Window
          </h1>

          <p className="text-sm text-zinc-400 mb-8">
            <strong className="font-semibold text-white">
              By Muzikayise Khuzwayo
            </strong>{" "}
            <span aria-hidden="true">·</span>{" "}
            <span>Techfusion Automata Research</span>{" "}
            <span aria-hidden="true">·</span>{" "}
            <time dateTime={PUBLISHED_DATE}>November 28, 2026</time>
          </p>

          {/* 4-KPI Telemetry Strip */}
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

        {/* Main 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Article Column */}
          <article className="lg:col-span-8 space-y-12 min-w-0">
            {/* Hero Visual */}
            <figure className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
              <Image
                src={OG_IMAGE_PATH}
                alt="The 15-Minute Dental Lead Response Benchmark 2026"
                width={2400}
                height={1260}
                priority
                className="w-full h-auto block"
              />
              <figcaption className="px-5 py-3 border-t border-zinc-800 text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Figure 1 · Empirical audit of 179 active Meta Ads dental
                  clinics
                </span>
                <span className="font-mono text-zinc-500">Nov 2026</span>
              </figcaption>
            </figure>

            {/* 01. Key Findings */}
            <section
              id="executive-summary"
              className="space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Key Findings
              </h2>

              <p className="text-base text-zinc-300 leading-relaxed">
                We mystery-shopped{" "}
                <strong className="font-semibold text-white tabular-nums">
                  179 independent dental and orthodontic clinics
                </strong>{" "}
                actively paying for Meta Ads across{" "}
                <strong className="font-semibold text-white tabular-nums">
                  26 countries
                </strong>{" "}
                (implants, All-on-4, veneers, aligners, and emergency care).
              </p>

              <ul className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      97.5% (79 of 81)
                    </strong>{" "}
                    of delivered enquiries received zero human reply within 15
                    minutes.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      Only 2.5% (2 of 81)
                    </strong>{" "}
                    replied within 5 minutes (both at ~4 minutes), and{" "}
                    <strong className="font-semibold text-white tabular-nums">
                      0%
                    </strong>{" "}
                    triggered an instant auto-responder.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white tabular-nums">
                      5.8% (5 of 86)
                    </strong>{" "}
                    of public clinic emails hard-bounced — including an active
                    emergency dental advertiser returning{" "}
                    <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                      552 5.2.2 Recipient inbox full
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
                      100% missed the 15-minute SLA
                    </strong>{" "}
                    in the US (27/27), Canada (10/10), UK (9/9), and Europe
                    (9/9).
                  </span>
                </li>
              </ul>

              <blockquote className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 border-l-2 border-l-white">
                <p className="text-lg font-medium text-white leading-relaxed">
                  Dental practices do not have a lead-generation problem — they
                  have a{" "}
                  <strong className="font-semibold">
                    post-click response infrastructure problem
                  </strong>
                  . Meta Instant Forms and front-desk phone lines suffer the
                  same gap whenever staff are chairside, on lunch, or closed
                  after hours.
                </p>
              </blockquote>
            </section>

            {/* 02. Study Methodology */}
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

            {/* 03. Complete Funnel Breakdown */}
            <section
              id="funnel-breakdown"
              className="pt-10 border-t border-zinc-800 space-y-6 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Funnel Breakdown (179 Active Meta Advertisers)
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
                    src="/research/visuals/02-funnel-leakage-card.png"
                    alt="Paid Meta Ad Lead Leakage Funnel — 179 audited clinics down to 2 sub-5-minute replies"
                    width={2160}
                    height={2700}
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-4 text-center text-xs text-zinc-400">
                  Figure 2 · Lead leakage funnel (179 audited → 81 delivered → 2
                  replied inside 15 minutes)
                </figcaption>
              </figure>
            </section>

            {/* 04. Regional Breakdown */}
            <section
              id="regional-breakdown"
              className="pt-10 border-t border-zinc-800 space-y-6 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Regional Breakdown Across 26 Countries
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
                          Region / Market
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 font-medium text-right tabular-nums whitespace-nowrap"
                        >
                          Audited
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
                      {REGIONAL_ROWS.map((row) => (
                        <tr
                          key={row.region}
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
                              {row.region}
                            </span>
                            {row.markets && (
                              <span className="block text-xs text-zinc-400 mt-0.5">
                                {row.markets}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-zinc-200 tabular-nums whitespace-nowrap">
                            {row.audited}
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
                    src="/research/visuals/03-regional-breakdown-card.png"
                    alt="Global 15-Minute Failure Rate by Region across US, Canada, UK, Europe, APAC & Africa, Australia, and India"
                    width={2160}
                    height={2700}
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-4 text-center text-xs text-zinc-400">
                  Figure 3 · 15-minute response failure rate by region (26
                  countries)
                </figcaption>
              </figure>
            </section>

            {/* 05. Three Field Failure Patterns */}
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
                    1. Paid Ads Pointing to Dead or Full Inboxes (5.8% Bounce
                    Rate)
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Five active advertisers published broken emails — including
                    a US emergency clinic returning{" "}
                    <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                      552 5.2.2 Recipient inbox full
                    </code>{" "}
                    and an Australian implant clinic with a misspelled Gmail (
                    <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                      550 5.1.1 Address not found
                    </code>
                    ).
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    2. Zero Instant Acknowledgement (0.0% Auto-Responder Rate)
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Not one clinic sent an automated confirmation or booking
                    link — leaving{" "}
                    <span className="tabular-nums">$7,500–$35,000</span>{" "}
                    implant and veneer prospects in a silent inbox while
                    competing ads sit two scrolls away.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    3. Front Desks Cannot Compete with 24/7 Ad Feeds
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Meta delivers clicks during evenings, weekends, and lunch
                    hours when even strong coordinators are offline or checking
                    in patients.
                  </p>
                </div>
              </div>
            </section>

            {/* 06. The Revenue Math */}
            <section
              id="revenue-math"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Revenue Math: What Slow Follow-Up Costs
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
                  Even a conservative{" "}
                  <strong className="font-semibold text-white">+10% lift</strong>{" "}
                  recovers{" "}
                  <strong className="font-semibold text-white tabular-nums">
                    +$4,500 to +$9,000/month
                  </strong>{" "}
                  with zero extra ad spend.
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-white transition-colors shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Model Your Clinic&apos;s Numbers</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            {/* 07. How High-Performing Clinics Fix This */}
            <section
              id="seven-day-fix"
              className="pt-10 border-t border-zinc-800 space-y-5 scroll-mt-28"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                How Top Clinics Fix This in Under 7 Days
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

            {/* 08. 30-Day Guarantee & Audit CTA */}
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
                    Test Your Clinic Free — Backed by Our 30-Day Guarantee
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    Book a 30-minute call and we&apos;ll benchmark your
                    clinic&apos;s live Meta ad response time, then install
                    sub-60-second AI response and 7-day follow-up directly into
                    your existing workflow.
                  </p>
                </div>

                <blockquote className="rounded-xl border border-zinc-800 bg-black p-5 border-l-2 border-l-emerald-400">
                  <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                    If we don&apos;t increase your booked consultations and
                    qualified leads by at least 10% within 30 days, you get 100%
                    of your money back.
                  </p>
                </blockquote>

                <p className="text-xs text-zinc-300 leading-relaxed rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
                  <strong className="text-white">
                    Zero software migration &amp; compliance-first:
                  </strong>{" "}
                  HIPAA- and POPIA-conscious workflows that plug into your
                  existing calendar, Meta Lead Forms, and PMS/CRM (Dentrix, Open
                  Dental, Eaglesoft, Cliniko, GoHighLevel).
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
                  Anonymized summary JSON updated as the study expands past 500
                  clinics.{" "}
                  <a
                    href="/research/benchmark-summary.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:text-zinc-300 font-mono"
                  >
                    View benchmark-summary.json
                  </a>
                </p>
              </div>

              <AlchemyCallout
                campaign="dental_benchmark_2026"
                medium="research"
                heading="Prefer a Self-Serve Outbound & Follow-Up Engine?"
                body="Automata handles done-for-you inbound speed-to-lead into your PMS/CRM. If you also want to run self-serve multichannel outbound campaigns (referring practices, corporate dental partners, or B2B outreach) with built-in email and social sender protection, try Alchemy by Techfusion Automata."
                ctaLabel="Explore Alchemy"
              />
            </section>

            {/* 09. Frequently Asked Questions (Matches FAQPage JSON-LD) */}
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

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto space-y-4 pb-2">
            {/* Primary Audit CTA Card */}
            <div className="rounded-2xl border border-zinc-700 bg-zinc-950 p-5 space-y-3.5">
              <p className="font-mono text-xs text-emerald-400">
                30-Day Guarantee
              </p>
              <h2 className="text-base font-semibold text-white leading-snug">
                +10% booked consultations in 30 days — or 100% money back
              </h2>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Book a call to test your clinic&apos;s Meta ad response time and
                deploy sub-60s AI follow-up in under 7 days.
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
                HIPAA- &amp; POPIA-conscious · Works with Dentrix, Open Dental,
                Cliniko &amp; GoHighLevel.
              </p>
            </div>

            {/* Table of Contents */}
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

            {/* Dataset & Companion Thesis */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-3">
              <p className="font-mono text-xs text-zinc-400">
                Open Dataset &amp; Companion Brief
              </p>
              <a
                href="/research/benchmark-summary.json"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-9 px-3.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs font-mono inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>benchmark-summary.json</span>
              </a>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Executive investor &amp; operator thesis:{" "}
                <a
                  href="https://techfusion-ventures.xyz/insights/why-paid-acquisition-is-broken-for-local-healthcare-2026"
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
