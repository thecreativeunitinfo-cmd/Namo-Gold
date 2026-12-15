import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getPublishedProducts,
  getSiteSettings,
  getVisibleCollections,
} from "@/lib/cms/repository";
import { pickLocalized } from "@/lib/cms/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CollectionCatalogue } from "@/components/catalogue/CollectionCatalogue";
import {
  GoldCornerBrackets,
  IvoryLatticeBackdrop,
  PurpleGoldAura,
} from "@/components/ui/LuxuryBackdrop";

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  const [collections, products, settings] = await Promise.all([
    getVisibleCollections(),
    getPublishedProducts(),
    getSiteSettings(),
  ]);

  return (
    <>
      <section className="bg-luxury-dark-grid relative overflow-hidden bg-[#441B5D] py-12 sm:py-16">
        <PurpleGoldAura />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow={messages.collections.eyebrow}
            title={messages.collections.title}
            subtitle={messages.collections.subtitle}
            tone="dark"
          />

          {/* Category Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/${locale}/collections/${col.slug}`}
                className="focus-gold group relative flex flex-col overflow-hidden rounded-[16px] border border-[#CC9C44]/55 bg-[#2D1545] shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[#F4CC6C]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={col.coverImage}
                    alt={pickLocalized(col.title, locale)}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <GoldCornerBrackets />
                </div>
                <div className="gold-gradient-bg h-[1.5px] w-full opacity-75" />
                <div className="p-3.5">
                  <h2 className="text-sm font-semibold text-[#FCE4B4] sm:text-base">
                    {pickLocalized(col.title, locale)}
                  </h2>
                  <span className="mt-1 inline-flex items-center gap-1 font-label text-[11px] font-bold uppercase tracking-wider text-[#F4CC6C]">
                    {messages.collections.exploreCategory}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Filterable Catalogue on Crisp White */}
      <section className="bg-luxury-white-lattice relative overflow-hidden py-12 sm:py-16">
        <IvoryLatticeBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow={messages.collections.allCategories}
            title={messages.home.featuredTitle}
            tone="light"
          />
          <div className="mt-6">
            <CollectionCatalogue
              products={products}
              locale={locale}
              messages={messages.collections}
              whatsappNumber={settings.whatsappNumber}
            />
          </div>
        </div>
      </section>
    </>
  );
}
