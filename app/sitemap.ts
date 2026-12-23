import type { MetadataRoute } from "next";
import { siteUrl, updated } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: updated, changeFrequency: "monthly", priority: 1 }];
}
