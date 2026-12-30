import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { preview, siteUrl } from '@/lib/site';
import '@fontsource-variable/inter/index.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'HermoHealth — Clarity in tinnitus care', template: '%s | HermoHealth' },
  description: 'HermoHealth is developing a clinician-led digital workspace for tinnitus assessment, planning and follow-up.',
  alternates: { canonical: '/' },
  openGraph: { title: 'HermoHealth — Clarity in tinnitus care', description: 'A developing clinician-led tinnitus workflow platform.', images: ['/images/og_share_1200x630.png'], type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: preview ? { index: false, follow: false } : { index: true, follow: true },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/favicon.ico', apple: '/icons/icon-192.png' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Header />{children}<Footer /></body></html>;
}
