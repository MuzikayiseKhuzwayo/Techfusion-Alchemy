import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Production Automation Engineering Evidence & Methodology',
  description:
    'Verified production delivery outcomes and deterministic workflow architecture methodology by Techfusion Alchemy (Techfusion Automata Pty Ltd): n8n + Pydantic + Supabase Dead-Letter Queue (DLQ) patterns and signed client case studies.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/research`,
  },
  openGraph: {
    title: 'Production Automation Engineering Evidence & Methodology | Techfusion Alchemy',
    description:
      'Verified production case outcomes and deterministic n8n + Supabase Dead-Letter Queue (DLQ) architecture documentation by Techfusion Automata (Pty) Ltd.',
    url: `${SITE_CONFIG.url}/research`,
    type: 'article',
  },
};

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
