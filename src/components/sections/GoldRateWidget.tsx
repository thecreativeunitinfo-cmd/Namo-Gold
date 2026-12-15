import { Clock, Phone, TrendingUp } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { GoldRate } from "@/lib/cms/types";
import { pickLocalized } from "@/lib/cms/types";
import type { Messages } from "@/lib/i18n/messages";
import { Badge } from "@/components/ui/badge";

interface GoldRateWidgetProps {
  rate: GoldRate & { isStale: boolean };
  locale: Locale;
  messages: Messages["rates"];
  phone: string;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function GoldRateWidget({
  rate,
  locale,
  messages,
  phone,
}: GoldRateWidgetProps) {
  if (!rate.isVisible) return null;

  const formattedDate = new Intl.DateTimeFormat(
    locale === "mr" ? "mr-IN" : "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  ).format(new Date(rate.updatedAt));

  return (
    <section
      aria-label={messages.eyebrow}
      className="border-y border-[#B48CCC]/40 bg-[#2D1545] py-4"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {rate.isStale ? (
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <Badge variant="gold">
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{messages.eyebrow}</span>
            </Badge>
            <a
              href={`tel:+91${phone}`}
              className="focus-gold inline-flex items-center gap-2 text-sm font-medium text-[#FCE4B4] underline decoration-[#F4CC6C]/60 underline-offset-4 hover:text-[#F4CC6C]"
            >
              <Phone className="h-4 w-4 text-[#F4CC6C]" strokeWidth={1.5} />
              <span>{messages.staleFallback}</span>
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-4">
              <Badge variant="gold">
                <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{messages.eyebrow}</span>
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-[#B48CCC] lg:hidden">
                <Clock className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                {messages.updated}: {formattedDate}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <div className="rounded-[8px] border border-[#B48CCC]/30 bg-[#441B5D]/70 px-3 py-1.5">
                <p className="text-[11px] text-[#F4E4FC]/80">
                  {messages.gold24k}
                </p>
                <p className="text-base font-semibold text-[#FCE4B4]">
                  {formatInr(rate.rate24kPer10g)}
                </p>
              </div>
              <div className="rounded-[8px] border border-[#B48CCC]/30 bg-[#441B5D]/70 px-3 py-1.5">
                <p className="text-[11px] text-[#F4E4FC]/80">
                  {messages.gold22k}
                </p>
                <p className="text-base font-semibold text-[#F4CC6C]">
                  {formatInr(rate.rate22kPer10g)}
                </p>
              </div>
              {rate.rate18kPer10g ? (
                <div className="rounded-[8px] border border-[#B48CCC]/30 bg-[#441B5D]/70 px-3 py-1.5">
                  <p className="text-[11px] text-[#F4E4FC]/80">
                    {messages.gold18k}
                  </p>
                  <p className="text-base font-semibold text-[#FCE4B4]">
                    {formatInr(rate.rate18kPer10g)}
                  </p>
                </div>
              ) : null}
              {rate.silverRatePerKg ? (
                <div className="rounded-[8px] border border-[#B48CCC]/30 bg-[#441B5D]/70 px-3 py-1.5">
                  <p className="text-[11px] text-[#F4E4FC]/80">
                    {messages.silver1kg}
                  </p>
                  <p className="text-base font-semibold text-[#FCE4B4]">
                    {formatInr(rate.silverRatePerKg)}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="text-xs text-[#F4E4FC]/75 lg:text-right">
              <p className="hidden items-center justify-end gap-1 text-[#B48CCC] lg:inline-flex">
                <Clock className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {messages.updated}: {formattedDate}
                </span>
              </p>
              <p>{pickLocalized(rate.disclaimer, locale)}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
