import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Gem,
  MapPin,
  Phone,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getFeaturedProducts,
  getGoldRate,
  getSiteSettings,
  getTrustDocuments,
  getVisibleCollections,
} from "@/lib/cms/repository";
import { pickLocalized, type TrustDocument } from "@/lib/cms/types";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { GoldRateWidget } from "@/components/sections/GoldRateWidget";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CardLight } from "@/components/ui/card";
import { ShadcnIconBadge } from "@/components/ui/icon";
import {
  GoldCornerBrackets,
  GoldDiamondDivider,
  HeroLuxuryBackdrop,
  IvoryLatticeBackdrop,
  PurpleGoldAura,
} from "@/components/ui/LuxuryBackdrop";

const TRUST_ICONS: Record<TrustDocument["category"], typeof ShieldCheck> = {
  hallmark: Award,
  certification: Gem,
  exchange: RefreshCw,
  making_charges: Receipt,
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  const [settings, goldRate, collections, featuredProducts, trustDocs] =
    await Promise.all([
      getSiteSettings(),
      getGoldRate(),
      getVisibleCollections(),
      getFeaturedProducts(),
      getTrustDocuments(),
    ]);

  return (
    <>
      {/* 1. HERO — Velvet Royal Arch + Faceted Gold Light Rays + White Purity Seal */}
      <section className="relative overflow-hidden bg-[#2D1545] py-14 sm:py-20">
        <HeroLuxuryBackdrop />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge variant="gold" className="px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{messages.hero.eyebrow}</span>
            </Badge>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.12] text-[#FCE4B4] sm:text-5xl lg:text-[52px]">
              {messages.hero.title}
            </h1>
            <div
              className="mt-4 h-[2.5px] w-20 rounded-full bg-gradient-to-r from-[#F4CC6C] via-[#CC9C44] to-transparent"
              aria-hidden="true"
            />
            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#F4E4FC] sm:text-lg">
              {messages.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/${locale}/collections`}
                className={buttonVariants({ variant: "gold" })}
              >
                <span>{messages.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>

              <Link
                href={`/${locale}/store`}
                className={buttonVariants({ variant: "goldOutline" })}
              >
                {messages.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            {/* Concentric Golden Spotlight & Architectural Arch locked directly behind the Hero Showcase */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,204,108,0.28)_0%,rgba(204,156,68,0.12)_40%,transparent_72%)] blur-2xl"
            />
            <div className="relative mx-auto max-w-[390px]">
              {/* Outer Concentric Gold Architectural Arch Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -bottom-2 rounded-t-[210px] rounded-b-[28px] border border-[#F4CC6C]/30 bg-gradient-to-b from-[#612A92]/35 via-[#441B5D]/15 to-transparent"
              >
                <div className="m-2 h-[calc(100%-1rem)] rounded-t-[202px] rounded-b-[22px] border border-dashed border-[#FCE4B4]/25" />
                <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#FCE4B4] bg-[#F4CC6C] shadow-[0_0_12px_rgba(244,204,108,0.85)]" />
              </div>

              {/* Hero Image Card aligned concentrically inside the arch */}
              <div className="relative rounded-t-[192px] rounded-b-[20px] border border-[#CC9C44]/80 bg-[#2D1545]/95 p-3 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[182px] rounded-b-[14px] bg-[#2D1545]">
                  <Image
                    src="/images/hero-bridal-showcase.jpg"
                    alt={messages.hero.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 390px"
                    className="object-cover object-[50%_22%]"
                  />
                  {/* Seamless purple edge vignette blending photo into arch */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(45,21,69,0.55)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2D1545]/85 to-transparent"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-[10px] border border-[#CC9C44]/40 bg-white px-3.5 py-2.5 shadow-sm">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5F0A]">
                    {pickLocalized(settings.tagline, locale)}
                  </span>
                  <span className="font-label text-xs font-bold text-[#442C6C]">
                    {settings.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DAILY GOLD & SILVER RATES */}
      <GoldRateWidget
        rate={goldRate}
        locale={locale}
        messages={messages.rates}
        phone={settings.phone}
      />

      {/* 3. PURITY & SURETY PILLARS — Crisp White Editorial Section with Gold Lattice */}
      <section className="bg-luxury-white-lattice relative overflow-hidden py-16 sm:py-20">
        <IvoryLatticeBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={messages.home.promiseEyebrow}
              title={messages.home.promiseTitle}
              tone="light"
            />
            <Link
              href={`/${locale}/why-namo`}
              className="focus-gold inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.1em] text-[#612A92] underline decoration-[#CC9C44] underline-offset-4 hover:text-[#442C6C]"
            >
              <span>{messages.home.promiseAction}</span>
              <ArrowRight className="h-4 w-4 text-[#8A5F0A]" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustDocs.map((doc) => {
              const Icon = TRUST_ICONS[doc.category] ?? ShieldCheck;
              return (
                <CardLight
                  key={doc.id}
                  className="group relative flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#612A92]/60"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-[#CC9C44]/70"
                  />
                  <div>
                    <ShadcnIconBadge icon={Icon} variant="royalGold" size="md" />
                    <h3 className="mt-4 text-lg font-semibold text-[#442C6C]">
                      {pickLocalized(doc.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#442C6C]/80">
                      {pickLocalized(doc.summary, locale)}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#CC9C44]/25 pt-3 text-[11px] font-medium text-[#8A5F0A]">
                    {pickLocalized(doc.documentStatus, locale)}
                  </p>
                </CardLight>
              );
            })}
          </div>

          <GoldDiamondDivider tone="light" />
        </div>
      </section>

      {/* 4. CURATED COLLECTIONS — Deep Royal Purple Velvet Showcase */}
      <section className="bg-luxury-dark-grid relative overflow-hidden bg-[#441B5D] py-16 sm:py-20">
        <PurpleGoldAura />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow={messages.home.collectionsEyebrow}
            title={messages.home.collectionsTitle}
            tone="dark"
          />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/${locale}/collections/${col.slug}`}
                className="focus-gold group relative flex flex-col overflow-hidden rounded-[16px] border border-[#CC9C44]/55 bg-[#2D1545] shadow-xl transition-all hover:-translate-y-1 hover:border-[#F4CC6C]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#441B5D]">
                  <Image
                    src={col.coverImage}
                    alt={pickLocalized(col.title, locale)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <GoldCornerBrackets />
                </div>
                <div className="gold-gradient-bg h-[1.5px] w-full opacity-75" />
                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="text-base font-medium text-[#FCE4B4]">
                    {pickLocalized(col.title, locale)}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 font-label text-xs font-bold uppercase tracking-wider text-[#F4CC6C]">
                    {messages.collections.exploreCategory}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED DESIGNS — Crisp White Gallery with Purple Velvet Jewellery Cards */}
      <section className="bg-luxury-white-lattice relative overflow-hidden py-16 sm:py-20">
        <IvoryLatticeBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={messages.home.featuredEyebrow}
              title={messages.home.featuredTitle}
              tone="light"
            />
            <Link
              href={`/${locale}/collections`}
              className="focus-gold inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.1em] text-[#612A92] underline decoration-[#CC9C44] underline-offset-4 hover:text-[#442C6C]"
            >
              <span>{messages.home.viewAllCollections}</span>
              <ArrowRight className="h-4 w-4 text-[#8A5F0A]" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                enquireLabel={messages.collections.enquireWhatsapp}
                weightLabel={messages.collections.weightLabel}
                whatsappNumber={settings.whatsappNumber}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SHOWROOM EDITORIAL — Royal Purple + Marble Showroom Photo */}
      <section className="bg-luxury-dark-grid relative overflow-hidden border-t border-[#CC9C44]/50 bg-[#2D1545] py-16 sm:py-20">
        <PurpleGoldAura />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center overflow-hidden rounded-[20px] border border-[#CC9C44]/60 bg-[#441B5D] shadow-2xl lg:grid-cols-12">
            {/* Showroom Interior Photo */}
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[380px]">
              <Image
                src="/images/showroom-editorial.jpg"
                alt={messages.home.showroomTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <GoldCornerBrackets />
            </div>

            {/* Showroom Copy & Actions */}
            <div className="p-6 sm:p-10 lg:col-span-6">
              <SectionHeader
                eyebrow={messages.home.showroomEyebrow}
                title={messages.home.showroomTitle}
                subtitle={messages.home.showroomBody}
                tone="dark"
              />
              <p className="mt-4 text-sm font-medium text-[#FCE4B4]/90">
                {pickLocalized(settings.address, locale)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-gold inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#F4CC6C] px-5 py-3 font-label text-[15px] font-bold text-[#441B5D] hover:bg-[#CC9C44]"
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>{messages.home.directionsCta}</span>
                </a>
                <a
                  href={`tel:+91${settings.phone}`}
                  className="focus-gold inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border-[1.5px] border-[#F4CC6C] px-5 py-3 font-label text-[15px] font-bold text-[#F4CC6C] hover:bg-[#F4CC6C]/12"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  <span>{messages.home.callNowCta}</span>
                </a>
                <WhatsAppButton
                  href={getGeneralWhatsAppUrl(locale, settings.whatsappNumber)}
                  label={messages.mobileBar.whatsapp}
                  context="showroom_section"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
