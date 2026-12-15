"use client";

import { MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { ShadcnIconBadge, WhatsAppBadgeIcon } from "@/components/ui/icon";

interface StickyMobileBarProps {
  locale: Locale;
  messages: Messages["mobileBar"];
  phone: string;
  whatsappNumber: string;
  googleMapsUrl: string;
}

export function StickyMobileBar({
  locale,
  messages,
  phone,
  whatsappNumber,
  googleMapsUrl,
}: StickyMobileBarProps) {
  const whatsappUrl = getGeneralWhatsAppUrl(locale, whatsappNumber);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#B48CCC]/70 bg-[#441B5D]/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 divide-x divide-[#B48CCC]/40">
        <a
          href={`tel:+91${phone}`}
          onClick={() => trackEvent("tap_call", { location: "sticky_bar" })}
          className="focus-gold flex min-h-[60px] flex-col items-center justify-center gap-1 px-2 py-2 text-[#FCE4B4] active:bg-[#2D1545]"
        >
          <ShadcnIconBadge icon={Phone} variant="midnightGold" size="sm" />
          <span className="font-label text-[11px] font-bold uppercase tracking-wider">
            {messages.call}
          </span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("click_whatsapp", { context: "sticky_bar" })
          }
          className="focus-gold flex min-h-[60px] flex-col items-center justify-center gap-1 bg-[#F4CC6C] px-2 py-2 text-[#441B5D] active:bg-[#CC9C44]"
        >
          <WhatsAppBadgeIcon size="sm" />
          <span className="font-label text-[11px] font-bold uppercase tracking-wider">
            {messages.whatsapp}
          </span>
        </a>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("tap_directions", { location: "sticky_bar" })
          }
          className="focus-gold flex min-h-[60px] flex-col items-center justify-center gap-1 px-2 py-2 text-[#FCE4B4] active:bg-[#2D1545]"
        >
          <ShadcnIconBadge icon={MapPin} variant="midnightGold" size="sm" />
          <span className="font-label text-[11px] font-bold uppercase tracking-wider">
            {messages.directions}
          </span>
        </a>
      </div>
    </div>
  );
}
