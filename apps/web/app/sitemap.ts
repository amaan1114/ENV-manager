import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site";

// Only public pages that should appear in search results.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/docs` }];
}
