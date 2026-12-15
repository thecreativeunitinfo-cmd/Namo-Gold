"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface HeaderProps {
  locale: Locale;
  messages: Messages["nav"];
}

export function Header({ locale, messages }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const otherLocale: Locale = locale === "mr" ? "en" : "mr";
  const switchedPath = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${otherLocale}`
  );

  const navLinks = [
    { href: `/${locale}`, label: messages.home },
    { href: `/${locale}/collections`, label: messages.collections },
    { href: `/${locale}/why-namo`, label: messages.whyNamo },
    { href: `/${locale}/store`, label: messages.store },
  ];

  const handleLanguageSwitch = () => {
    document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; SameSite=Lax`;
    trackEvent("toggle_language", {
      from_locale: locale,
      to_locale: otherLocale,
    });
  };

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Slim Royal Purple & Gold Announcement Ribbon */}
      <div className="bg-[#441B5D] px-4 py-1.5 text-center text-[11px] text-[#FCE4B4] sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 truncate font-label tracking-wider text-[#F4CC6C]">
            <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate">
              Kalda Corner, Chhatrapati Sambhajinagar
            </span>
          </span>
          <a
            href="tel:+918010084418"
            className="focus-gold inline-flex shrink-0 items-center gap-1.5 font-label font-semibold tracking-wider text-[#FCE4B4] hover:text-[#F4CC6C]"
          >
            <Phone className="h-3.5 w-3.5 text-[#F4CC6C]" strokeWidth={1.5} aria-hidden="true" />
            <span>8010084418</span>
          </a>
        </div>
      </div>

      {/* Pure White Main Header matching #FFFFFF logo background */}
      <div className="bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Link
            href={`/${locale}`}
            className="focus-gold shrink-0 rounded-[8px] p-0.5"
            aria-label="Namo Gold & Diamond Home"
          >
            <BrandLogo variant="white" priority size="header" />
          </Link>

          {/* Desktop Nav (Indigo #442C6C on White) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((item) => {
              const active =
                item.href === `/${locale}`
                  ? pathname === `/${locale}`
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`focus-gold rounded px-1 py-1 text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#612A92] underline decoration-[#CC9C44] decoration-2 underline-offset-8"
                      : "text-[#442C6C] hover:text-[#612A92]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href={switchedPath}
              onClick={handleLanguageSwitch}
              className="focus-gold inline-flex min-h-[40px] items-center rounded-[8px] border-[1.5px] border-[#612A92] px-3 py-1.5 font-label text-xs font-bold tracking-wider text-[#442C6C] transition-colors hover:bg-[#612A92] hover:text-white"
              aria-label={
                locale === "mr" ? "Switch to English" : "मराठी भाषेत पहा"
              }
            >
              {locale === "mr" ? "EN" : "मराठी"}
            </Link>

            <Link
              href={`/${locale}/store`}
              className="focus-gold hidden min-h-[44px] items-center rounded-[8px] bg-gradient-to-r from-[#F4CC6C] via-[#CC9C44] to-[#F4CC6C] px-4 py-2 font-label text-[13px] font-bold text-[#441B5D] shadow-sm transition-all hover:brightness-95 lg:inline-flex"
            >
              {messages.visitUs}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="focus-gold inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#612A92]/30 text-[#442C6C] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
        {/* Thin Gold Gradient Accent Line */}
        <div className="gold-gradient-bg h-[2px] w-full" aria-hidden="true" />
      </div>

      {/* Mobile Drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-[#B48CCC]/40 bg-[#441B5D] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="focus-gold block rounded-[8px] px-3 py-3 text-base font-medium text-[#FCE4B4] hover:bg-[#2D1545]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-t border-[#B48CCC]/30 pt-2">
              <Link
                href={`/${locale}/admin`}
                onClick={() => setMenuOpen(false)}
                className="focus-gold block rounded-[8px] px-3 py-2 font-label text-xs uppercase tracking-wider text-[#B48CCC] hover:bg-[#2D1545]"
              >
                {messages.staffAdmin}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
