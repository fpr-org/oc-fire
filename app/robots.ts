import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/profile', // Private areas
    },
    sitemap: 'https://onlinecalculators.com/sitemap.xml',
  };
}
