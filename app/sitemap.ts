import type { MetadataRoute } from "next";
import { getRequestSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getRequestSiteUrl();
  if (!siteUrl) return [];
  return [
    { url: new URL("/", siteUrl).toString(), changeFrequency: "monthly", priority: 1 },
    { url: new URL("/work/chabi", siteUrl).toString(), changeFrequency: "yearly", priority: 0.8 },
    { url: new URL("/work/websites", siteUrl).toString(), changeFrequency: "yearly", priority: 0.8 },
    { url: new URL("/work/ocems", siteUrl).toString(), changeFrequency: "yearly", priority: 0.8 },
  ];
}
