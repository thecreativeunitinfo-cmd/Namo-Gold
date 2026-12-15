import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getVisibleCollections } from "@/lib/cms/repository";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://namogold.example.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const collections = await getVisibleCollections();
  const staticPaths = ["", "/collections", "/why-namo", "/store"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${BASE_URL}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: p === "" ? "daily" : "weekly",
        priority: p === "" ? 1.0 : 0.8,
      });
    }

    for (const col of collections) {
      entries.push({
        url: `${BASE_URL}/${locale}/collections/${col.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  return entries;
}
