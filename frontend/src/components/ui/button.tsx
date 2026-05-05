import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans uppercase tracking-deco text-xs font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Solid gold — primary CTA
        default:
          "bg-primary text-primary-foreground border-2 border-primary shadow-gold-subtle hover:bg-primary-light hover:shadow-gold-strong",
        // Outline gold — default deco button
        outline:
          "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground shadow-gold-subtle hover:shadow-gold",
        // Ghost — minimal
        ghost:
          "bg-transparent text-foreground border-2 border-transparent hover:text-primary hover:border-primary/40",
        // Secondary — midnight blue
        secondary:
          "bg-secondary text-secondary-foreground border-2 border-secondary hover:bg-secondary/80",
        // Destructive
        destructive:
          "bg-transparent text-destructive border-2 border-destructive hover:bg-destructive hover:text-destructive-foreground",
        // Link
        link:
          "text-primary underline-offset-4 hover:underline border-0",
        // Hairline — thin border
        hairline:
          "bg-transparent text-primary border border-primary/60 hover:border-primary hover:bg-primary/10",
      },
      size: {
        default: "h-12 px-7 py-2",
        sm: "h-10 px-5 text-[10px]",
        lg: "h-14 px-10 text-sm",
        xl: "h-16 px-14 text-sm",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
