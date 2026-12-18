import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents is off for now: revisit once data loading exists (Phase 1).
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
