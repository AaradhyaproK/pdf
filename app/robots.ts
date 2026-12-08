import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';

  return {
    rules: [
      {
        // Google's advertising crawler. It must be able to reach every page,
        // including ads.txt, or ad serving and the policy review are affected.
        userAgent: ['Mediapartners-Google', 'AdsBot-Google'],
        allow: '/',
      },
      {
        userAgent: ['Googlebot', 'Bingbot'],
        allow: ['/', '/api/og'],
        disallow: '/api/',
      },
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'PerplexityBot'],
        allow: ['/llms.txt', '/llms-full.txt', '/api/og'],
        disallow: '/api/',
      },
      {
        userAgent: ['Bytespider', 'PetalBot', 'Amazonbot', 'CCBot'],
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: ['/', '/api/og'],
        disallow: '/api/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
