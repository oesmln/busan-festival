import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.visitbusan.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
