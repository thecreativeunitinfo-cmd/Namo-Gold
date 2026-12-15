"use client";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppBadgeIcon } from "@/components/ui/icon";

interface WhatsAppButtonProps {
  href: string;
  label: string;
  context: string;
  productSku?: string;
  category?: string;
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  href,
  label,
  context,
  productSku,
  category,
  className = "",
  fullWidth = false,
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("click_whatsapp", {
          context,
          ...(productSku ? { product_sku: productSku } : {}),
          ...(category ? { category } : {}),
        })
      }
      className={cn(
        buttonVariants({ variant: "goldSolid" }),
        "gap-2.5",
        fullWidth && "w-full",
        className
      )}
    >
      <WhatsAppBadgeIcon size="md" />
      <span>{label}</span>
    </a>
  );
}
