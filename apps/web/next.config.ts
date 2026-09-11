import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@wellness/core'],
  allowedDevOrigins: ['192.168.116.8'],
};

export default nextConfig;
