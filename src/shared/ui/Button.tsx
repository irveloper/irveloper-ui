import * as React from "react";
import { Slot } from "@radix-ui/react-slot"; // Use headless primitives like Radix later
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils"; // Your class merging utility

// 1. CVA defines the Component API (SOLID: Open for Extension, Closed for Modification)
const buttonVariants = cva(
  // Base Styles (Applied to ALL buttons)
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
  {
    variants: {
      // 2. Define Variants using your Design Tokens (DRY)
      variant: {
        default: "bg-brand-primary text-primary-foreground hover:bg-brand-primary/90", // Uses token from tailwind.config.js
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        lg: "h-11 px-8 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// 3. The React Component (Agnostic/Headless principles)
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
        className={cn(buttonVariants({ variant, size, className }))} // CN Utility handles merging
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
