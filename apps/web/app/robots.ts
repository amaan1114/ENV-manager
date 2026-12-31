import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site";

// Signed-in pages are not listed here: crawlers must be able to read their
// "noindex". They are protected by sign-in, not by this file.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
