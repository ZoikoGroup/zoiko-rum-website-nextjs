import type { NextConfig } from "next";

// The /public/assistant/v1/* -> /api/public/assistant/v1/* rewrite is now done
// by the web server (Caddy), because static export does not support rewrites().

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
