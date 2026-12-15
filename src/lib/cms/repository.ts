import fs from "node:fs/promises";
import path from "node:path";
import seedData from "@/data/cms/seed.json";
import type {
  CmsSnapshot,
  Collection,
  CollectionSlug,
  GoldRate,
  JobOpening,
  Product,
  SiteSettings,
  TrustDocument,
} from "./types";

const OVERRIDE_FILE = path.join(process.cwd(), "data", "cms-overrides.json");
const STALE_RATE_HOURS = 36;

export async function getCmsSnapshot(): Promise<CmsSnapshot> {
  const base = seedData as CmsSnapshot;
  try {
    const raw = await fs.readFile(OVERRIDE_FILE, "utf-8");
    const overrides = JSON.parse(raw) as Partial<CmsSnapshot>;
    return {
      siteSettings: overrides.siteSettings ?? base.siteSettings,
      goldRate: overrides.goldRate ?? base.goldRate,
      collections: overrides.collections ?? base.collections,
      products: overrides.products ?? base.products,
      trustDocuments: overrides.trustDocuments ?? base.trustDocuments,
      jobOpenings: overrides.jobOpenings ?? base.jobOpenings,
    };
  } catch {
    return base;
  }
}

export async function saveCmsOverrides(
  updater: (current: CmsSnapshot) => CmsSnapshot
): Promise<CmsSnapshot> {
  const current = await getCmsSnapshot();
  const next = updater(current);
  await fs.mkdir(path.dirname(OVERRIDE_FILE), { recursive: true });
  await fs.writeFile(OVERRIDE_FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const snap = await getCmsSnapshot();
  return snap.siteSettings;
}

export async function getGoldRate(): Promise<GoldRate & { isStale: boolean }> {
  const snap = await getCmsSnapshot();
  const updatedTime = new Date(snap.goldRate.updatedAt).getTime();
  const ageHours = Number.isNaN(updatedTime)
    ? Infinity
    : (Date.now() - updatedTime) / (1000 * 60 * 60);
  return {
    ...snap.goldRate,
    isStale: ageHours > STALE_RATE_HOURS,
  };
}

export async function getVisibleCollections(): Promise<Collection[]> {
  const snap = await getCmsSnapshot();
  return snap.collections
    .filter((c) => c.isVisible)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCollectionBySlug(
  slug: string
): Promise<Collection | undefined> {
  const cols = await getVisibleCollections();
  return cols.find((c) => c.slug === slug);
}

export async function getPublishedProducts(
  collectionSlug?: CollectionSlug
): Promise<Product[]> {
  const snap = await getCmsSnapshot();
  return snap.products.filter(
    (p) =>
      p.isPublished &&
      (!collectionSlug || p.collectionSlug === collectionSlug)
  );
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getPublishedProducts();
  return products.filter((p) => p.isFeatured);
}

export async function getTrustDocuments(): Promise<TrustDocument[]> {
  const snap = await getCmsSnapshot();
  return snap.trustDocuments;
}

export async function getOpenJobs(): Promise<JobOpening[]> {
  const snap = await getCmsSnapshot();
  return snap.jobOpenings.filter((j) => j.isOpen);
}
