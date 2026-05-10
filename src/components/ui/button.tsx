"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-squad-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer text-sm",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-squad-500 to-blue-500 text-white hover:from-squad-400 hover:to-blue-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95",
        neon: "bg-gradient-to-r from-squad-500 to-blue-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.3),0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_15px_rgba(6,182,212,0.5),0_0_30px_rgba(6,182,212,0.25),0_0_45px_rgba(6,182,212,0.1)] hover:scale-105 active:scale-95",
        ghost:
          "bg-transparent text-squad-400 hover:bg-squad-500/10 hover:text-squad-300",
        outline:
          "border border-squad-500/30 bg-transparent text-squad-400 hover:border-squad-500/60 hover:bg-squad-500/10 hover:text-squad-300 hover:shadow-[0_0_10px_rgba(6,182,212,0.15)]",
        destructive:
          "bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-400 hover:to-orange-400 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] active:scale-95",
        secondary:
          "bg-surface-lighter text-text-primary hover:bg-squad-500/10 hover:text-squad-300 border border-border-subtle",
        link: "text-squad-400 underline-offset-4 hover:underline hover:text-squad-300 bg-transparent",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
