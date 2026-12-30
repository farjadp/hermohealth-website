export const routes = [
  { href: '/technology', label: 'Technology' },
  { href: '/care-program', label: 'Care program' },
  { href: '/clinicians', label: 'For clinicians' },
  { href: '/evidence', label: 'Evidence' },
  { href: '/patients', label: 'For patients' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/research', label: 'Research' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/legal', label: 'Legal' },
  { href: '/accessibility', label: 'Accessibility' }
] as const;

export const siteUrl = process.env.SITE_URL && /^https?:\/\//.test(process.env.SITE_URL)
  ? process.env.SITE_URL.replace(/\/$/, '')
  : 'https://www.hermohealth.com';

export const preview = process.env.SITE_PUBLIC !== 'true';
