export interface CaseStudyRecord {
  slug: string;
  id: string;
  client: string;
  role: string;
  tagline: string;
  timeframe: string;
  geography: string;
  badge: string;
  tags: string[];
  problem: string;
  bottleneck: string;
  architecture: string;
  outcome: string;
  metric: string;
  verifiedReference: string;
  publishedDate: string;
  alchemyCallout?: {
    heading: string;
    body: string;
  };
}

export const CASE_STUDIES: CaseStudyRecord[] = [
  {
    slug: "henry-cumines-vision-oms",
    id: "henry-cumines",
    client: "Henry Cumines Pty Ltd (via UCS Global / Ulysses Group Ltd)",
    role: "AI Automation Specialist",
    tagline: "Autonomous PO Reconciliation & Vision OMS Pipeline",
    timeframe: "March 2025 – September 2025",
    geography: "Australia",
    badge: "Enterprise Logistics & OMS",
    tags: ["n8n", "Supabase", "Vision LLM", "Pydantic", "Airtable", "Slack Alerts"],
    problem:
      "International buyer purchase orders arrived as multi-page PDF attachments with varying supplier formats, requiring manual spreadsheet reconciliation before stock reservation and upstream supplier PO issuance.",
    bottleneck:
      "Manual line-item verification and cross-referencing across buyer POs and supplier catalogues took up to 3 full business days and introduced transcription risk.",
    architecture:
      "Managed n8n intake catching forwarded buyer PO PDFs, cost-optimised LLM extraction with strict schema contracts, relational SKU verification in Supabase/Airtable, automatic stock reservation, and upstream supplier PO drafting with account manager CC visibility.",
    outcome:
      "Compressed manual purchase order reconciliation and upstream supplier PO drafting from up to 3 full business days down to minutes.",
    metric: "3 Business Days -> Minutes",
    verifiedReference: "Signed Reference Letter: Dave Leng, UCS Global (3 November 2026)",
    publishedDate: "2026-11-28",
  },
  {
    slug: "levatus-ai-sports-sweden",
    id: "levatus-ai-sports",
    client: "AI Sports Sweden & Levatus i Norden AB",
    role: "Engineering & Testing Partner",
    tagline: "Computer Vision Match Analytics & QuickBooks Invoice Automation",
    timeframe: "May 2025 – October 2025",
    geography: "Sweden / EU",
    badge: "Nordic CV Analytics & FinTech",
    tags: ["Python", "Roboflow", "OpenCV", "Kalman Filter", "React.js", "n8n", "QuickBooks API"],
    problem:
      "Needed to evolve AI Sports Sweden from a simple chatbot into a computer-vision football match analytics platform while automating manual email-to-QuickBooks vendor invoicing.",
    bottleneck:
      "Manual match video tagging and spreadsheet-driven accounting workflows slowed multi-team delivery.",
    architecture:
      "Custom computer-vision object tracking (Python, Roboflow, OpenCV, Kalman filtering) and a React.js multi-team portal piloted with Swedish club Lerkils IF, alongside an automated n8n email-to-QuickBooks invoicing pipeline.",
    outcome:
      "Launched the computer-vision match analytics platform piloted with Lerkils IF and delivered end-to-end automated QuickBooks invoice ingestion.",
    metric: "CV Match Analytics + QuickBooks Automation",
    verifiedReference: "Signed Reference Letter: Walid Valerius Namro, CEO, Levatus i Norden AB (4 November 2026)",
    publishedDate: "2026-11-28",
  },
  {
    slug: "performancex-onboarding",
    id: "performancex",
    client: "Digital Authority Partners (PerformanceX)",
    role: "Head of Integrations",
    tagline: "PerformanceX Analytics Platform & Automated Client Onboarding",
    timeframe: "September 2025 – May 2026",
    geography: "United States / Remote",
    badge: "Enterprise SaaS & Analytics",
    tags: ["Integrations Architecture", "Google Drive API", "e-Signature", "CRM Sync"],
    problem:
      "Multi-platform analytics onboarding required manual Drive folder provisioning, contract preparation, e-signature tracking, and CRM status updates.",
    bottleneck:
      "Fragmented handoffs between sales closure and analytics workspace provisioning delayed client time-to-value.",
    architecture:
      "Engineered automated Drive-to-e-signature client onboarding workflows and multi-platform CRM/analytics dashboard integrations.",
    outcome:
      "Delivered end-to-end automated onboarding pipelines and cross-platform analytics integrations across the PerformanceX delivery cycle.",
    metric: "Head of Integrations • Automated Onboarding",
    verifiedReference: "Reference: Michael Reddy, Partner & Executive, Digital Authority Partners",
    publishedDate: "2026-11-28",
    alchemyCallout: {
      heading: "Pair Automated CRM Onboarding with Consistent Outbound Pipeline",
      body: "Once your CRM handoffs and client onboarding run automatically, Alchemy by Techfusion Automata fills the top of that funnel — a self-serve multichannel outreach engine with built-in email and social sender health protection.",
    },
  },
  {
    slug: "dubstrata-simulacra",
    id: "dubstrata",
    client: "Dubstrata (dubstrata.com) & Simulacra UAT",
    role: "Founder & Principal ML Engineer",
    tagline: "Institutional Data Platform, Autonomous UAT & Causal AI Research",
    timeframe: "July 2026 – October 2026 (Active Managed SRE)",
    geography: "South Africa / Global",
    badge: "Autonomous Systems & Research",
    tags: ["FastAPI", "ArcadeDB", "Supabase", "ARQ", "Redis", "Next.js", "SSRN Working Papers"],
    problem:
      "Financial and macroeconomic risk platforms fail when data pipelines lack point-in-time provenance; complex multi-step web applications break under brittle script-only regression suites.",
    bottleneck:
      "Real-world market and prediction-market feeds require deterministic schema lineage without lookahead contamination, alongside 99.5%+ managed uptime.",
    architecture:
      "Delivered 7 interconnected production subsystems for dubstrata.com (multi-schema Supabase, ArcadeDB 3072D vector/graph, ARQ workers, FastAPI, Redis WebSockets, Next.js, GCP SRE) and authored Dubstrata Causal-FM working papers on SSRN.",
    outcome:
      "100% practical completion across all 7 subsystems, 5.0/5.0 vendor rating, active 99.5%+ managed SRE uptime SLA; working papers archived on SSRN (Abstract IDs: 7377639 & 7539038; preprints).",
    metric: "7 Subsystems • 5.0/5.0 • 99.5%+ SLA",
    verifiedReference: "SSRN Working Papers: Abstract 7377639 & 7539038 (Preprints, not peer-reviewed)",
    publishedDate: "2026-12-08",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyRecord | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
