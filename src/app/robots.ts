import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fleetflow.example.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/track', '/privacy', '/terms'],
        disallow: ['/admin/']
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
