"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-ink-950 shadow-gold hover:-translate-y-0.5 hover:bg-gold-400",
        dark: "bg-ink-900 text-cream hover:-translate-y-0.5 hover:bg-ink-800",
        outline:
          "border border-ink-900/20 bg-transparent text-ink-900 hover:border-gold hover:text-gold-700",
        outlineLight:
          "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-gold hover:text-gold-300",
        ghost: "text-ink-900 hover:text-gold-700",
        link: "px-0 text-gold-700 hover:text-gold-600",
      },
      size: {
        sm: "h-10 px-5 text-[13px]",
        md: "h-12 px-7",
        lg: "h-14 px-8 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
