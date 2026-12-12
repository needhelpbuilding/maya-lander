import type { NextConfig } from "next";

// Domains: the site is served only on mayahospital.care (canonical, set in
// src/config/site.ts) and www.mayahospital.care. The www -> apex 301 lives in
// Vercel -> Project -> Settings -> Domains, not here: Vercel applies it before
// this app runs, and a second copy here would loop if the two ever disagreed.

// The health blog is its own app (maya-blog) with basePath /blog. Set BLOG_ORIGIN
// to its deployment, without a trailing slash, to serve it at /blog here. Until
// then /blog does not exist and links to it are hidden (BLOG_ENABLED).
const BLOG_ORIGIN = process.env.BLOG_ORIGIN?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  // cacheComponents stays off: every page is static, and with it on an unknown
  // /departments/… or /doctors/… address answers 200 instead of 404.
  experimental: {
    agentUpgrade: 'security',
  },
  // Used as <lastmod> in sitemap.xml (the page data has no modified dates).
  env: {
    BUILD_DATE: new Date().toISOString(),
    BLOG_ENABLED: BLOG_ORIGIN ? "1" : "",
  },
  async rewrites() {
    if (!BLOG_ORIGIN) return [];
    return [
      { source: "/blog", destination: `${BLOG_ORIGIN}/blog` },
      { source: "/blog/:path+", destination: `${BLOG_ORIGIN}/blog/:path+` },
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
