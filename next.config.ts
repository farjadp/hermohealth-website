import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    // One public address: hermohealth.com always goes to www.hermohealth.com.
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'hermohealth.com' }],
      destination: 'https://www.hermohealth.com/:path*',
      permanent: true
    }, {
      // English pages have no language prefix.
      source: '/en/:path*',
      destination: '/:path*',
      permanent: true
    }];
  },
  async rewrites() {
    return [
      { source: '/', destination: '/en' },
      { source: '/:path((?!(?:en|fi|sv|de)(?:/|$)).*)', destination: '/en/:path' }
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
      ]
    }];
  }
};

export default nextConfig;
