import { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/lib/case-studies-data';
import { SITE_CONFIG } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/compare/techfusion-automata-vs-zapier-make-uipath`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/n8n-dlq-vs-zapier-make`,
      lastModified: new Date('2026-12-08'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/vision-oms-document-ai`,
      lastModified: new Date('2026-12-08'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: new Date('2026-12-08'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    ...CASE_STUDIES.map((study) => ({
      url: `${baseUrl}/case-studies/${study.slug}`,
      lastModified: new Date('2026-12-08'),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/research`,
      lastModified: new Date('2026-12-08'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/research/dental-lead-response-benchmark-2026`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/research/property-lead-response-benchmark-2026`,
      lastModified: new Date('2026-12-12'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: new Date('2026-12-02'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-11-29'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/legal`,
      lastModified: new Date('2026-11-29'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date('2026-11-29'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date('2026-11-29'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ];
}
