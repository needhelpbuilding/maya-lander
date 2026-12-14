import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/config/site";

// Nothing is disallowed: the only API route takes booking enquiries and has no
// page to index. The blog has its own robots.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
