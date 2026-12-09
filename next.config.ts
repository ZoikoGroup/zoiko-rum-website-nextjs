import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node container on website-vm (the assistant API runs in-process).
  output: "standalone",
  images: { unoptimized: true },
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
