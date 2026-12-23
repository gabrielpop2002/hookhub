import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files in `out/`, for IIS hosting at hookhub.kpa.ro.
  // Cache Components and Partial Prefetching do not support static exports.
  output: "export",
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
