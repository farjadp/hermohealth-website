import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Contact', description: 'Professional and research inquiries for HermoHealth.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return <main id="main-content" className="shell inner-page">
    <p className="eyebrow">Contact HermoHealth</p><h1>Start a conversation.</h1>
    <p className="intro">Contact HermoHealth to discuss a prototype demonstration, potential clinic pilot, research collaboration or general business inquiry.</p>
    <aside className="notice"><strong>Online inquiries are not enabled yet.</strong><p>The contact service and recipient have not been configured. This page will be updated when an approved delivery method is available.</p></aside>
    <div className="inner-page-grid"><section className="inner-card"><h2>Professional inquiries</h2><p>Demo, pilot and research requests are welcome once the contact channel is available.</p></section><section className="inner-card"><h2>Privacy first</h2><p>This website is not a clinical service. Please do not send symptoms, diagnoses, medical records or other health information. Read our <Link className="text-link" href="/privacy">privacy status</Link>.</p></section></div>
  </main>;
}
