import type { Locale } from "@/lib/i18n/config";

export interface LocalizedString {
  mr: string;
  en: string;
}

export interface SiteSettings {
  brandName: LocalizedString;
  tagline: LocalizedString;
  phone: string;
  whatsappNumber: string;
  address: LocalizedString;
  landmarkAndParking: LocalizedString;
  googleMapsUrl: string;
  storeHours: Array<{
    days: LocalizedString;
    hours: string;
  }>;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    googleBusinessProfile?: string;
  };
}

export interface GoldRate {
  isVisible: boolean;
  rate24kPer10g: number;
  rate22kPer10g: number;
  rate18kPer10g?: number;
  silverRatePerKg?: number;
  updatedAt: string;
  disclaimer: LocalizedString;
}

export type CollectionSlug = "gold" | "diamond" | "bridal" | "coins" | "silver";

export interface Collection {
  id: string;
  slug: CollectionSlug;
  title: LocalizedString;
  description: LocalizedString;
  coverImage: string;
  sortOrder: number;
  isVisible: boolean;
}

export type WeightBucket = "under-5g" | "5-15g" | "15-30g" | "30g-plus";

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: LocalizedString;
  collectionSlug: CollectionSlug;
  subType: LocalizedString;
  image: string;
  purity: string;
  weightRange: string;
  weightBucket: WeightBucket;
  linkedTrustDocId?: string;
  isFeatured: boolean;
  isPublished: boolean;
}

export interface TrustDocument {
  id: string;
  category: "hallmark" | "certification" | "exchange" | "making_charges";
  title: LocalizedString;
  summary: LocalizedString;
  documentStatus: LocalizedString;
  verifiedByOwner: boolean;
}

export interface JobOpening {
  id: string;
  slug: string;
  title: LocalizedString;
  minExperience: LocalizedString;
  eligibility: LocalizedString;
  summary: LocalizedString;
  isWalkInActive: boolean;
  walkInDateTime?: LocalizedString;
  documentsToBring?: LocalizedString;
  isOpen: boolean;
}

export interface CmsSnapshot {
  siteSettings: SiteSettings;
  goldRate: GoldRate;
  collections: Collection[];
  products: Product[];
  trustDocuments: TrustDocument[];
  jobOpenings: JobOpening[];
}

export function pickLocalized(value: LocalizedString, locale: Locale): string {
  return value[locale] || value.en || value.mr;
}
