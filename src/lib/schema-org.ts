import type { Locale } from "@/lib/i18n/config";
import type { JobOpening, SiteSettings } from "./cms/types";
import { pickLocalized } from "./cms/types";

export function buildJewelryStoreJsonLd(
  settings: SiteSettings,
  locale: Locale,
  baseUrl = "https://namogold.example.com"
) {
  const sameAs = Object.values(settings.socialLinks).filter(
    (v): v is string => Boolean(v)
  );

  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: pickLocalized(settings.brandName, locale),
    slogan: pickLocalized(settings.tagline, locale),
    url: `${baseUrl}/${locale}`,
    telephone: `+91-${settings.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Matrix Business Center, Shriram Chowk, Kalda Corner",
      addressLocality: "Chhatrapati Sambhajinagar",
      addressRegion: "MH",
      addressCountry: "IN",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildJobPostingsJsonLd(
  jobs: JobOpening[],
  settings: SiteSettings,
  locale: Locale
) {
  return jobs.map((job) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: pickLocalized(job.title, locale),
    description: `${pickLocalized(job.summary, locale)} ${pickLocalized(job.minExperience, locale)}. ${pickLocalized(job.eligibility, locale)}.`,
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: pickLocalized(settings.brandName, locale),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Matrix Business Center, Shriram Chowk, Kalda Corner",
        addressLocality: "Chhatrapati Sambhajinagar",
        addressRegion: "MH",
        addressCountry: "IN",
      },
    },
  }));
}
