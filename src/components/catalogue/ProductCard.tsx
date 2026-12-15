import Image from "next/image";
import { Award, Scale } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Product } from "@/lib/cms/types";
import { pickLocalized } from "@/lib/cms/types";
import { getProductEnquiryWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { GoldCornerBrackets } from "@/components/ui/LuxuryBackdrop";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  locale: Locale;
  enquireLabel: string;
  weightLabel: string;
  whatsappNumber: string;
}

export function ProductCard({
  product,
  locale,
  enquireLabel,
  weightLabel,
  whatsappNumber,
}: ProductCardProps) {
  const name = pickLocalized(product.name, locale);
  const subType = pickLocalized(product.subType, locale);
  const whatsappUrl = getProductEnquiryWhatsAppUrl({
    locale,
    productName: name,
    sku: product.sku,
    purity: product.purity,
    weightRange: product.weightRange,
    phoneNumber: whatsappNumber,
  });

  return (
    <Card className="group relative flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#F4CC6C] hover:shadow-[0_14px_35px_-10px_rgba(97,42,146,0.45)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#441B5D]">
        <Image
          src={product.image}
          alt={`${name} — ${product.purity}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D1545]/80 via-transparent to-transparent"
        />
        <GoldCornerBrackets />
        <Badge variant="gold" className="absolute top-3.5 left-3.5">
          {subType}
        </Badge>
      </div>

      <div className="gold-gradient-bg h-[1.5px] w-full opacity-75" />

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F4CC6C] sm:text-xs">
            <Award className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{product.purity}</span>
          </p>
          <h3 className="mt-1.5 text-lg font-medium leading-[1.3] text-[#FCE4B4] sm:text-[20px]">
            {name}
          </h3>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#F4E4FC]/85">
            <Scale
              className="h-3.5 w-3.5 shrink-0 text-[#CC9C44]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>
              {weightLabel}:{" "}
              <strong className="font-semibold text-[#FCE4B4]">
                {product.weightRange}
              </strong>
            </span>
          </p>
          <p className="mt-1 font-label text-[11px] tracking-wider text-[#B48CCC]">
            SKU: {product.sku}
          </p>
        </div>

        <div className="mt-4">
          <WhatsAppButton
            href={whatsappUrl}
            label={enquireLabel}
            context="product_card"
            productSku={product.sku}
            category={product.collectionSlug}
            fullWidth
          />
        </div>
      </div>
    </Card>
  );
}
