import type { MetadataRoute } from "next";
import { siteUrl } from "./content";

// Everything is open, AI search and training crawlers included: the goal is for people and models to know who he is.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
