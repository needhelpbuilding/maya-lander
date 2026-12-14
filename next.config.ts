import type { NextConfig } from "next";
import { BLOG_ORIGIN } from "./src/config/site";

// Domains: the site is served only on mayahospital.care (canonical, set in
// src/config/site.ts) and www.mayahospital.care. The www -> apex 301 lives in
// Vercel -> Project -> Settings -> Domains, not here: Vercel applies it before
// this app runs, and a second copy here would loop if the two ever disagreed.

const nextConfig: NextConfig = {
  // cacheComponents stays off: every page is static, and with it on an unknown
  // /departments/… or /doctors/… address answers 200 instead of 404.
  experimental: {
    agentUpgrade: 'security',
  },
  // Used as <lastmod> in sitemap.xml (the page data has no modified dates).
  env: {
    BUILD_DATE: new Date().toISOString(),
  },
  // The health blog used to be at /blog; it now has its own address.
  async redirects() {
    return [
      { source: "/blog", destination: BLOG_ORIGIN, permanent: true },
      { source: "/blog/:path+", destination: `${BLOG_ORIGIN}/:path+`, permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        // Leave CSS Modules alone: `as: "*.css"` would otherwise turn every
        // *.module.css into global CSS and its class-name exports into undefined.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
