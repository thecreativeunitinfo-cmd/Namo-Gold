import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Collection, SiteSettings } from "@/lib/cms/types";
import { pickLocalized } from "@/lib/cms/types";
import type { Messages } from "@/lib/i18n/messages";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GoldCornerBrackets } from "@/components/ui/LuxuryBackdrop";
import { ShadcnIconBadge } from "@/components/ui/icon";

interface FooterProps {
  locale: Locale;
  messages: Messages;
  settings: SiteSettings;
  collections: Collection[];
}

export function Footer({
  locale,
  messages,
  settings,
  collections,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t-2 border-[#CC9C44]/70 bg-[#622993] pb-20 pt-12 text-[#F4E4FC] md:pb-10">
      {/* Subtle right-side warm golden glow without altering #622993 behind the logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,204,108,0.16)_0%,transparent_70%)] blur-2xl"
      />
      <GoldCornerBrackets />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <BrandLogo variant="purple" size="footer" />
            <p className="mt-4 max-w-xs text-sm text-[#F4E4FC]/90">
              {messages.footer.policyNote}
            </p>
          </div>

          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]">
              {messages.footer.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href={`/${locale}`}
                  className="focus-gold rounded hover:text-[#F4CC6C]"
                >
                  {messages.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collections`}
                  className="focus-gold rounded hover:text-[#F4CC6C]"
                >
                  {messages.nav.collections}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/why-namo`}
                  className="focus-gold rounded hover:text-[#F4CC6C]"
                >
                  {messages.nav.whyNamo}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/store`}
                  className="focus-gold rounded hover:text-[#F4CC6C]"
                >
                  {messages.nav.store}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/admin`}
                  className="focus-gold rounded text-[#F4E4FC]/70 hover:text-[#F4CC6C]"
                >
                  {messages.nav.staffAdmin}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]">
              {messages.footer.collectionsLinks}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {collections.map((col) => (
                <li key={col.id}>
                  <Link
                    href={`/${locale}/collections/${col.slug}`}
                    className="focus-gold rounded hover:text-[#F4CC6C]"
                  >
                    {pickLocalized(col.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Brand Footer Strip: Phone with gold icon -> divider line -> address */}
        <div className="mt-10 flex flex-col gap-3 rounded-[16px] border border-[#F4CC6C]/45 bg-[#2D1545]/95 px-5 py-4 shadow-lg sm:flex-row sm:items-center sm:gap-5">
          <a
            href={`tel:+91${settings.phone}`}
            className="focus-gold inline-flex shrink-0 items-center gap-2.5 text-base font-semibold text-[#FCE4B4] hover:text-[#F4CC6C]"
          >
            <ShadcnIconBadge icon={Phone} variant="midnightGold" size="sm" />
            <span>{settings.phone}</span>
          </a>

          <div
            className="h-[1px] w-full bg-[#CC9C44]/70 sm:h-6 sm:w-[1px]"
            aria-hidden="true"
          />

          <a
            href={settings.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-gold inline-flex items-center gap-2.5 text-sm text-[#F4E4FC] hover:text-[#FCE4B4]"
          >
            <ShadcnIconBadge icon={MapPin} variant="midnightGold" size="sm" />
            <span>{pickLocalized(settings.address, locale)}</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-[#F4E4FC]/75">
          © {new Date().getFullYear()} {messages.footer.rights}
        </p>
      </div>
    </footer>
  );
}
