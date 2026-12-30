import type { MetadataRoute } from 'next';
import { pages } from '@/lib/pages';
import { preview, siteUrl } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap { return preview ? [] : ['', ...Object.keys(pages), 'team', 'contact', 'privacy', 'legal', 'accessibility'].map(path => ({ url: `${siteUrl}/${path}`, changeFrequency: 'monthly' as const })); }
