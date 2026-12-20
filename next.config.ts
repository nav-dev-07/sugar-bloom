import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The tour is one self-contained page: public/index.html
  rewrites: () => ({
    beforeFiles: [{ source: "/", destination: "/index.html" }],
    afterFiles: [],
    fallback: [],
  }),
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
