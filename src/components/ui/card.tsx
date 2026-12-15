import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-[16px] border border-[#CC9C44]/55 bg-[#2D1545] text-[#F4E4FC] shadow-xl",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardLight = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-[16px] border border-[#CC9C44]/45 bg-white/95 text-[#442C6C] shadow-[0_10px_30px_-15px_rgba(97,42,146,0.18)]",
      className
    )}
    {...props}
  />
));
CardLight.displayName = "CardLight";

export { Card, CardLight };
