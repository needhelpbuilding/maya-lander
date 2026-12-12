import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/config/site";
import { BLOG_ENABLED } from "@/data/blog";

// Nothing is disallowed: the only API route takes booking enquiries and has no
// page to index. The blog publishes its own sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: [canonicalUrl("/sitemap.xml"), ...(BLOG_ENABLED ? [canonicalUrl("/blog/sitemap.xml")] : [])],
  };
}
