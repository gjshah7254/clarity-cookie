import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  poweredByHeader: false,

  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
  },

  // Experimental features
  experimental: {
    // Enable optimizePackageImports for better performance
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
