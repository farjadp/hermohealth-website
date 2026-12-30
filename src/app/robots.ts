import type { MetadataRoute } from 'next';
import { preview, siteUrl } from '@/lib/site';
export default function robots(): MetadataRoute.Robots { return preview ? { rules: { userAgent: '*', disallow: '/' } } : { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/preview/'] }, sitemap: `${siteUrl}/sitemap.xml` }; }
