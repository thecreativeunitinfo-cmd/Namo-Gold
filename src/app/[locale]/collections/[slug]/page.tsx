import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getCollectionBySlug,
  getPublishedProducts,
  getSiteSettings,
  getVisibleCollections,
} from "@/lib/cms/repository";
import { pickLocalized, type CollectionSlug } from "@/lib/cms/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CollectionCatalogue } from "@/components/catalogue/CollectionCatalogue";
import {
  IvoryLatticeBackdrop,
  PurpleGoldAura,
} from "@/components/ui/LuxuryBackdrop";

export async function generateStaticParams() {
  const collections = await getVisibleCollections();
  return locales.flatMap((locale) =>
    collections.map((c) => ({ locale, slug: c.slug }))
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  const [collection, allCollections, settings] = await Promise.all([
    getCollectionBySlug(slug),
    getVisibleCollections(),
    getSiteSettings(),
  ]);

  if (!collection) {
    notFound();
  }

  const products = await getPublishedProducts(
    collection.slug as CollectionSlug
  );

  return (
    <>
      <section className="bg-luxury-dark-grid relative overflow-hidden bg-[#441B5D] py-12 sm:py-16">
        <PurpleGoldAura />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {/* Category Switcher Pills */}
          <nav
            aria-label={messages.collections.title}
            className="mb-8 flex flex-wrap gap-2"
          >
            <Link
              href={`/${locale}/collections`}
              className="focus-gold rounded-full border border-[#B48CCC]/60 bg-[#2D1545] px-4 py-2 font-label text-xs font-semibold uppercase tracking-wider text-[#F4E4FC] hover:border-[#F4CC6C]"
            >
              {messages.collections.allCategories}
            </Link>
            {allCollections.map((col) => {
              const active = col.slug === collection.slug;
              return (
                <Link
                  key={col.id}
                  href={`/${locale}/collections/${col.slug}`}
                  className={`focus-gold rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-[#F4CC6C] text-[#441B5D]"
                      : "border border-[#B48CCC]/60 bg-[#2D1545] text-[#F4E4FC] hover:border-[#F4CC6C]"
                  }`}
                >
                  {pickLocalized(col.title, locale)}
                </Link>
              );
            })}
          </nav>

          <SectionHeader
            eyebrow={messages.collections.eyebrow}
            title={pickLocalized(collection.title, locale)}
            subtitle={pickLocalized(collection.description, locale)}
            tone="dark"
          />
        </div>
      </section>

      <section className="bg-luxury-white-lattice relative overflow-hidden py-12 sm:py-16">
        <IvoryLatticeBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <CollectionCatalogue
            products={products}
            locale={locale}
            messages={messages.collections}
            whatsappNumber={settings.whatsappNumber}
          />
        </div>
      </section>
    </>
  );
}
