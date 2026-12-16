import type { NextConfig } from 'next';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        pathname: '/techfusion-alchemy-bucket/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
      {
        source: '/:file(company|capabilities|pricing|research|faq).json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/json; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
    ];
  },
  async redirects() {
    // Phase 1.5 / Tactics 36-37: Redirect hygiene so earned backlinks & aliases never hit 404
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.techfusion-automata.xyz' }],
        destination: 'https://techfusion-automata.xyz/:path*',
        permanent: true,
      },
      {
        source: '/about',
        destination: 'https://muzikhuzwayo.xyz',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/#solutions',
        permanent: true,
      },
      {
        source: '/stats',
        destination: '/research',
        permanent: true,
      },
      {
        source: '/benchmarks',
        destination: '/research',
        permanent: true,
      },
      {
        source: '/study',
        destination: '/research',
        permanent: true,
      },
      {
        source: '/calc',
        destination: '/calculator',
        permanent: true,
      },
      {
        source: '/roi',
        destination: '/calculator',
        permanent: true,
      },
      {
        source: '/roi-calculator',
        destination: '/calculator',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
