import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-gold inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] font-label text-[15px] font-bold leading-none transition-all disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-r from-[#F4CC6C] via-[#E6B854] to-[#CC9C44] text-[#441B5D] shadow-md hover:brightness-95",
        goldSolid:
          "bg-[#F4CC6C] text-[#441B5D] hover:bg-[#CC9C44]",
        goldOutline:
          "border-[1.5px] border-[#F4CC6C] bg-[#2D1545]/40 text-[#F4CC6C] hover:bg-[#F4CC6C]/15",
        purpleOutline:
          "border-[1.5px] border-[#612A92] text-[#442C6C] hover:bg-[#612A92] hover:text-white",
        purple:
          "border border-[#B48CCC]/60 bg-[#612A92] text-[#FCE4B4] hover:border-[#F4CC6C]",
        ghost:
          "text-[#442C6C] hover:bg-[#612A92]/10",
      },
      size: {
        default: "min-h-[48px] px-5 py-3",
        sm: "min-h-[40px] px-3.5 py-2 text-xs",
        lg: "min-h-[52px] px-7 py-3.5 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "goldSolid",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
