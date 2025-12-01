import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "~/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus:bg-brand-primary/15 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-brand-primary focus:bg-brand-primary/80 text-text-invertedPrimary shadow hover:bg-brand-dark disabled:text-text-disabled disabled:bg-background-disabled",
        destructive:
          "bg-background-primary border border-border-primary text-status-error-dark shadow-sm hover:bg-status-error-light hover:border-status-error-light disabled:text-text-disabled disabled:bg-background-secondary disabled:border-bg-background-secondary dark:hover:bg-status-error-light/15 dark:hover:border-status-error-light/15 ",
        outline:
          "border border-input bg-background-primary shadow-sm hover:bg-brand-light hover:text-brand-primary dark:hover:bg-brand-light/15",
        secondary:
          "bg-background-primary text-text-primary border border-border-primary shadow-sm disabled:text-text-disabled disabled:bg-background-secondary disabled:border-background-secondary focus:ring-brand-primary hover:bg-brand-light dark:hover:bg-brand-light/15 hover:border-brand-primary hover:border",
        ghost: "hover:text-text-secondary",
        link: "text-brand-primary hover:bg-brand-light dark:hover:bg-brand-light/15 hover:text-text-primary disabled:text-text-disabled",
      },
      size: {
        default: "h-9 px-4 py-2",
        xs: "h-6 rounded-md px-2 py-1 text-[10px]",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-9 rounded-md p-4",
        icon: "h-9 w-9",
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
