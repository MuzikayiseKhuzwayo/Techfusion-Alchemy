import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'B2B Automation & Operational ROI Calculator',
  description:
    'Estimate what slow lead follow-ups, manual PDF/CRM data entry, and silent sync failures cost your business in USD, ZAR, GBP, or EUR. Separate hard admin cost savings from conservative revenue upside.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/calculator`,
  },
  openGraph: {
    title: 'B2B Automation & Operational ROI Calculator | Techfusion Alchemy',
    description:
      'Plug in five operational numbers to estimate direct admin cost reduction, prevented sync errors, and conservative revenue upside before scoping a 5-day pilot sprint.',
    url: `${SITE_CONFIG.url}/calculator`,
    type: 'website',
  },
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
