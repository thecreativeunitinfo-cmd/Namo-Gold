import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getSiteSettings, getVisibleCollections } from "@/lib/cms/repository";
import { buildJewelryStoreJsonLd } from "@/lib/schema-org";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { ConsentBanner } from "@/components/layout/ConsentBanner";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return {
    alternates: {
      languages: {
        "mr-IN": "/mr",
        "en-IN": "/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const [messages, settings, collections] = await Promise.all([
    getMessages(typedLocale),
    getSiteSettings(),
    getVisibleCollections(),
  ]);

  const jsonLd = buildJewelryStoreJsonLd(settings, typedLocale);

  return (
    <div lang={typedLocale} className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header locale={typedLocale} messages={messages.nav} />
      <main className="flex-1">{children}</main>
      <Footer
        locale={typedLocale}
        messages={messages}
        settings={settings}
        collections={collections}
      />
      <StickyMobileBar
        locale={typedLocale}
        messages={messages.mobileBar}
        phone={settings.phone}
        whatsappNumber={settings.whatsappNumber}
        googleMapsUrl={settings.googleMapsUrl}
      />
      <ConsentBanner messages={messages.consent} />
    </div>
  );
}
