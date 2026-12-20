import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML in out/, served by a Cloudflare Worker (wrangler.jsonc).
  output: "export",
  // Inline the 8 KB stylesheet: it was the only render-blocking request on a mobile Lighthouse run.
  experimental: { inlineCss: true },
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
