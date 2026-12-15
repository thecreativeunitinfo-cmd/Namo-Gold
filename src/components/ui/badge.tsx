import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        gold: "border border-[#F4CC6C]/55 bg-[#2D1545]/90 px-3 py-1 text-[#F4CC6C] backdrop-blur-sm",
        goldLight:
          "border border-[#CC9C44]/60 bg-[#FCE4B4]/40 px-3 py-1 text-[#8A5F0A]",
        purple:
          "border border-[#B48CCC]/50 bg-[#441B5D] px-3 py-1 text-[#FCE4B4]",
        verified:
          "border border-[#1C944C] bg-[#1C944C]/10 px-3 py-1 text-[#1C944C]",
      },
    },
    defaultVariants: {
      variant: "gold",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
