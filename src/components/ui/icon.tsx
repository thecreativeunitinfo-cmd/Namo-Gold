import type { LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";

interface IconBadgeProps {
  icon: LucideIcon;
  variant?: "royalGold" | "midnightGold" | "gold" | "purple";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ShadcnIconBadge({
  icon: Icon,
  variant = "royalGold",
  size = "md",
  className,
}: IconBadgeProps) {
  const containerStyles = {
    royalGold:
      "bg-[#441B5D] text-[#F4CC6C] border border-[#CC9C44] ring-2 ring-[#F4CC6C]/35 shadow-md",
    midnightGold:
      "bg-[#2D1545] text-[#FCE4B4] border border-[#F4CC6C]/65 ring-1 ring-[#CC9C44]/35 shadow-sm",
    gold:
      "bg-gradient-to-br from-[#F4CC6C] to-[#CC9C44] text-[#441B5D] ring-1 ring-[#B47C14]/35 shadow-sm",
    purple:
      "bg-[#612A92] text-[#F4CC6C] border border-[#CC9C44]/60 shadow-sm",
  }[variant];

  const sizeStyles = {
    sm: "h-7 w-7 rounded-full",
    md: "h-11 w-11 rounded-full",
    lg: "h-12 w-12 rounded-full",
  }[size];

  const iconSizes = {
    sm: "h-3.5 w-3.5",
    md: "h-5 w-5",
    lg: "h-5.5 w-5.5",
  }[size];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        containerStyles,
        sizeStyles,
        className
      )}
    >
      <Icon strokeWidth={1.5} className={iconSizes} />
    </span>
  );
}

export function WhatsAppBadgeIcon({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white ring-2 ring-white/85 shadow-sm",
        size === "sm" ? "h-5 w-5" : "h-6 w-6",
        className
      )}
    >
      <FaWhatsapp className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
    </span>
  );
}
