import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cpus: 1,
  },
  async rewrites() {
    return [
      {
        source: "/public/assistant/v1/:path*",
        destination: "/api/public/assistant/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
