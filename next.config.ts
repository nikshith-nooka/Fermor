import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML in out/, served by a Cloudflare Worker (wrangler.jsonc).
  output: "export",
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
