// src/lib/site-config.ts

export const SITE_CONFIG = {
  name: 'Techfusion Automata',
  legalName: 'Techfusion Automata (Pty) Ltd',
  cipcReg: '2026/399837/07',
  parentCompany: 'Techfusion Ventures',
  parentUrl: 'https://techfusion-ventures.xyz',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://techfusion-automata.xyz',
  ogImage: 'https://storage.googleapis.com/techfusion-alchemy-bucket/alchemy/alchemy/og-banner.jpg',
  locale: 'en_ZA',
  email: 'info@techfusion-alchemy.xyz',
  alchemyUrl: 'https://techfusion-alchemy.xyz',
  calendlyBaseUrl: 'https://calendly.com/muzikhuzwayo-techfusion-ventures/30min',
  ecosystemUrls: [
    'https://techfusion-ventures.xyz',
    'https://techfusion-alchemy.xyz',
    'https://muzikhuzwayo.xyz',
    'https://dubstrata.com',
    'https://paper.dubstrata.com',
    'https://quantix-ai.app',
    'https://hyperstition.site',
  ],
  linkedinCompanyUrl: 'https://www.linkedin.com/company/techfusion-automata/',
  crunchbaseUrl: 'https://www.crunchbase.com/organization/techfusion-automata',
  trustpilotUrl: 'https://www.trustpilot.com/review/techfusion-alchemy.xyz',
  founder: {
    name: 'Muzikayise Wiston Khuzwayo',
    shortName: 'Muzikayise Khuzwayo',
    role: 'Founder & Principal AI & Automation Engineer',
    personalSite: 'https://muzikhuzwayo.xyz',
    linkedinUrl: 'https://www.linkedin.com/in/muzikayise-khuzwayo-121b43171/',
    githubUrl: 'https://github.com/MuzikayiseKhuzwayo',
    youtubeUrl: 'https://www.youtube.com/@MuziKhuzwayoSystems',
    twitterHandle: '@3mk4y_',
    twitterUrl: 'https://x.com/3mk4y_',
    university: 'University of Cape Town (UCT)',
    publications: [
      'SSRN Working Paper Abstract ID 7377639 (Dubstrata Causal Knowledge Graph)',
      'SSRN Working Paper Abstract ID 7539038 (Dubstrata Causal-FM)',
    ],
  },
  locations: ['Cape Town, South Africa', 'Johannesburg, South Africa'],
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
} as const;

export function getCalendlyUrl(
  sourceSection: string = 'website',
  extraParams?: Record<string, string>
): string {
  const params = new URLSearchParams({
    utm_source: 'techfusion-automata.xyz',
    utm_medium: 'website',
    utm_campaign: 'architecture_session',
    utm_content: sourceSection,
    ...extraParams,
  });
  return `${SITE_CONFIG.calendlyBaseUrl}?${params.toString()}`;
}

export function getAlchemyUrl(
  campaign: string,
  medium: string = 'research'
): string {
  const params = new URLSearchParams({
    utm_source: 'techfusion-automata.xyz',
    utm_medium: medium,
    utm_campaign: campaign,
  });
  return `${SITE_CONFIG.alchemyUrl}/?${params.toString()}`;
}
