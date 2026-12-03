import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['mysql2'],
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
};

export default nextConfig;
