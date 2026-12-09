import type { NextConfig } from 'next';

const trafficSources = ['linkedin', 'cv', 'glints', 'jobstreet', 'github', 'whatsapp', 'indeed'];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      // Keep global styles on Turbopack's native CSS path for live edits.
      'tailwind.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return trafficSources.map(source => ({
      source: `/${source}`,
      destination: `/?utm_source=${source}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
