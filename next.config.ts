import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['lazy-cascade-tree.ngrok-free.dev'],
  transpilePackages: ['react-leaflet'],
};

export default nextConfig;