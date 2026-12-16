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
    title: 'B2B Automation & Operational ROI Calculator | Techfusion Automata',
    description:
      'Plug in five operational numbers to estimate direct admin cost reduction, prevented sync errors, and conservative revenue upside before scoping a 5-day pilot sprint.',
    url: `${SITE_CONFIG.url}/calculator`,
    type: 'website',
  },
};

const CALCULATOR_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HowTo',
      '@id': `${SITE_CONFIG.url}/calculator#howto`,
      name: 'How to Calculate B2B Lead Response, Manual PDF Entry & Silent Failure Cost',
      description:
        'Model the monthly and 12-month revenue and labour impact of slow inbound lead follow-up, manual PO/invoice entry, and unmonitored webhook drops.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Select your industry preset and currency',
          text: 'Choose between High-Ticket B2B / Real Estate, Enterprise Logistics & Vision OMS, or Agency / SaaS Onboarding, and toggle USD, ZAR, GBP, or EUR.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Enter monthly leads, deal value, and current response time',
          text: 'Input your monthly inbound lead volume, average deal value, close rate, and median response minutes to estimate speed-to-lead conversion leakage.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Add weekly manual entry hours and webhook volume',
          text: 'Enter weekly manual data-entry hours, loaded hourly cost, and monthly webhook volume to estimate labour savings and Dead-Letter Queue (DLQ) recovery value.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_CONFIG.url}/calculator#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are the outputs from the Techfusion Automata ROI Calculator guaranteed?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. The calculator is an illustrative deterministic scenario-modelling tool based on your own operational inputs and conservative/base/upside assumptions. Actual commercial outcomes depend on your sales process, CRM hygiene, and implementation scope.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which currencies does the B2B Automation ROI Calculator support?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The calculator supports live switching across USD, ZAR, GBP, and EUR, automatically converting baseline pilot assumptions and displaying monthly savings, annualised net ROI, and payback period.',
          },
        },
        {
          '@type': 'Question',
          name: 'What baseline pilot investment does the calculator assume?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The interactive model defaults to USD 2,500–3,500 (or USD 4,500 for multi-stage Vision OMS presets) as an illustrative pilot baseline. Exact engagement pricing is confirmed via a written Statement of Work after a free 30-minute Architecture Session.',
          },
        },
      ],
    },
  ],
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CALCULATOR_JSON_LD) }}
      />
      {children}
    </>
  );
}
