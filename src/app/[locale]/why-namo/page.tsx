import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  Gem,
  Receipt,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getSiteSettings, getTrustDocuments } from "@/lib/cms/repository";
import { pickLocalized, type TrustDocument } from "@/lib/cms/types";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CardLight } from "@/components/ui/card";
import { ShadcnIconBadge } from "@/components/ui/icon";
import {
  GoldCornerBrackets,
  IvoryLatticeBackdrop,
  PurpleGoldAura,
} from "@/components/ui/LuxuryBackdrop";

const TRUST_ICONS: Record<TrustDocument["category"], typeof ShieldCheck> = {
  hallmark: Award,
  certification: Gem,
  exchange: RefreshCw,
  making_charges: Receipt,
};

export default async function WhyNamoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  const [trustDocs, settings] = await Promise.all([
    getTrustDocuments(),
    getSiteSettings(),
  ]);

  return (
    <>
      <section className="bg-luxury-dark-grid relative overflow-hidden bg-[#441B5D] py-12 sm:py-16">
        <PurpleGoldAura />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow={messages.whyNamo.eyebrow}
            title={messages.whyNamo.title}
            subtitle={messages.whyNamo.subtitle}
            tone="dark"
          />
        </div>
      </section>

      <section className="bg-luxury-white-lattice relative overflow-hidden py-12 sm:py-16">
        <IvoryLatticeBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {trustDocs.map((doc) => {
              const Icon = TRUST_ICONS[doc.category] ?? ShieldCheck;
              return (
                <CardLight
                  key={doc.id}
                  className="relative flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <ShadcnIconBadge icon={Icon} variant="royalGold" size="lg" />
                      <Badge
                        variant={doc.verifiedByOwner ? "verified" : "goldLight"}
                      >
                        {doc.verifiedByOwner ? (
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        ) : (
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        )}
                        {doc.verifiedByOwner
                          ? messages.whyNamo.verified
                          : messages.whyNamo.pendingDoc}
                      </Badge>
                    </div>

                    <h2 className="mt-4 text-xl font-semibold text-[#442C6C]">
                      {pickLocalized(doc.title, locale)}
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-[#442C6C]/85">
                      {pickLocalized(doc.summary, locale)}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#CC9C44]/25 pt-3 text-xs text-[#442C6C]/75">
                    <span className="font-semibold text-[#8A5F0A]">
                      {messages.whyNamo.statusLabel}:
                    </span>{" "}
                    {pickLocalized(doc.documentStatus, locale)}
                  </div>
                </CardLight>
              );
            })}
          </div>

          {/* CTA Box */}
          <div className="relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[20px] border border-[#CC9C44]/70 bg-[#612A92] p-6 shadow-xl sm:flex-row sm:items-center sm:p-8">
            <GoldCornerBrackets />
            <div>
              <h2 className="text-2xl font-semibold text-[#FCE4B4]">
                {messages.whyNamo.ctaTitle}
              </h2>
              <p className="mt-1 text-sm text-[#F4E4FC]">
                {pickLocalized(settings.address, locale)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton
                href={getGeneralWhatsAppUrl(locale, settings.whatsappNumber)}
                label={messages.whyNamo.ctaButton}
                context="why_namo"
              />
              <Link
                href={`/${locale}/store`}
                className={buttonVariants({ variant: "goldOutline" })}
              >
                {messages.nav.store}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
