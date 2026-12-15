import Image from "next/image";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getSiteSettings } from "@/lib/cms/repository";
import { pickLocalized } from "@/lib/cms/types";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ShadcnIconBadge } from "@/components/ui/icon";
import {
  GoldCornerBrackets,
  IvoryLatticeBackdrop,
  PurpleGoldAura,
} from "@/components/ui/LuxuryBackdrop";

export default async function StorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);
  const settings = await getSiteSettings();

  return (
    <>
      <section className="bg-luxury-dark-grid relative overflow-hidden bg-[#441B5D] py-12 sm:py-16">
        <PurpleGoldAura />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow={messages.store.eyebrow}
            title={messages.store.title}
            tone="dark"
          />
        </div>
      </section>

      <section className="bg-luxury-white-lattice relative overflow-hidden py-12 sm:py-16">
        <IvoryLatticeBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Store Info Column */}
            <div className="space-y-5 lg:col-span-5">
              <div className="relative overflow-hidden rounded-[16px] border border-[#CC9C44]/60 bg-[#2D1545] shadow-xl">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src="/images/showroom-editorial.jpg"
                    alt={messages.store.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <GoldCornerBrackets />
                </div>

                <div className="p-6">
                  <div className="flex items-start gap-3.5">
                    <ShadcnIconBadge icon={MapPin} variant="midnightGold" size="sm" className="mt-0.5" />
                    <div>
                      <h2 className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]">
                        {messages.store.addressTitle}
                      </h2>
                      <p className="mt-1.5 text-base font-medium text-[#FCE4B4]">
                        {pickLocalized(settings.address, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5 border-t border-[#B48CCC]/30 pt-5">
                    <ShadcnIconBadge icon={Clock} variant="midnightGold" size="sm" className="mt-0.5" />
                    <div>
                      <h2 className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]">
                        {messages.store.hoursTitle}
                      </h2>
                      {settings.storeHours.map((slot, idx) => (
                        <p key={idx} className="mt-1.5 text-sm text-[#F4E4FC]">
                          {pickLocalized(slot.days, locale)}:{" "}
                          <span className="font-semibold text-[#FCE4B4]">
                            {slot.hours}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5 border-t border-[#B48CCC]/30 pt-5">
                    <ShadcnIconBadge icon={Navigation} variant="midnightGold" size="sm" className="mt-0.5" />
                    <div>
                      <h2 className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]">
                        {messages.store.parkingTitle}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F4E4FC]/90">
                        {pickLocalized(settings.landmarkAndParking, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[#B48CCC]/30 pt-5">
                    <a
                      href={`tel:+91${settings.phone}`}
                      className="focus-gold inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border-[1.5px] border-[#F4CC6C] px-4 py-2.5 font-label text-sm font-bold text-[#F4CC6C] hover:bg-[#F4CC6C]/12"
                    >
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                      <span>{settings.phone}</span>
                    </a>

                    <WhatsAppButton
                      href={getGeneralWhatsAppUrl(
                        locale,
                        settings.whatsappNumber
                      )}
                      label={messages.mobileBar.whatsapp}
                      context="store_page"
                    />

                    <a
                      href={settings.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-gold inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[#B48CCC]/60 bg-[#612A92] px-4 py-2.5 font-label text-sm font-bold text-[#FCE4B4] hover:border-[#F4CC6C]"
                    >
                      <MapPin className="h-4 w-4 text-[#F4CC6C]" strokeWidth={1.5} />
                      <span>{messages.store.openMaps}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form Column (F6) */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <p className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#8A5F0A]">
                  {messages.store.formEyebrow}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[#442C6C]">
                  {messages.store.formTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#442C6C]/80">
                  {messages.store.formSubtitle}
                </p>
              </div>
              <EnquiryForm
                locale={locale}
                messages={messages.store}
                whatsappNumber={settings.whatsappNumber}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
