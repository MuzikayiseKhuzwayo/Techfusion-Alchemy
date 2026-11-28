// src/lib/site-config.ts

export const SITE_CONFIG = {
  name: 'Techfusion Alchemy',
  legalName: 'Techfusion Automata (Pty) Ltd',
  cipcReg: '2026/399837/07',
  parentCompany: 'Techfusion Ventures',
  parentUrl: 'https://techfusion-ventures.xyz',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://techfusion-alchemy.xyz',
  ogImage: 'https://storage.googleapis.com/techfusion-alchemy-bucket/alchemy/alchemy/og-banner.jpg',
  locale: 'en_ZA',
  email: 'muzi@techfusion-alchemy.xyz',
  telephone: '+27-81-813-1933',
  calendlyBaseUrl: 'https://calendly.com/khuzwayomuzikayise/automated-growth-systems-consultation-30-minutes',
  ecosystemUrls: [
    'https://techfusion-ventures.xyz',
    'https://muzikhuzwayo.xyz',
    'https://dubstrata.com',
    'https://quantix-ai.app',
    'https://paper.dubstrata.com',
  ],
  founder: {
    name: 'Muzikayise Wiston Khuzwayo',
    shortName: 'Muzikayise Khuzwayo',
    role: 'Founder & Principal AI & Automation Engineer',
    personalSite: 'https://muzikhuzwayo.xyz',
    linkedinUrl: 'https://www.linkedin.com/in/muzikayise-khuzwayo-121b43171/',
    githubUrl: 'https://github.com/MuzikayiseKhuzwayo',
    youtubeUrl: 'https://www.youtube.com/@MuziKhuzwayoSystems',
    upworkUrl: 'https://www.upwork.com/freelancers/~01690494e012631bd1',
    twitterHandle: '@3mk4y_',
    twitterUrl: 'https://x.com/3mk4y_',
    university: 'University of Cape Town (UCT)',
    publications: [
      'SSRN Working Paper Abstract ID 7528238 (Dubstrata Causal-FM)',
      'SSRN Working Paper Abstract ID 7377639 (Dubstrata Causal-FM)',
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
    utm_source: 'techfusion-alchemy.xyz',
    utm_medium: 'website',
    utm_campaign: 'architecture_session',
    utm_content: sourceSection,
    ...extraParams,
  });
  return `${SITE_CONFIG.calendlyBaseUrl}?${params.toString()}`;
}
