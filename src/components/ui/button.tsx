import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background duotone-interactive",
  {
    variants: {
      variant: {
        default: "bg-[var(--duotone-primary)] text-[var(--duotone-background)] hover:bg-[var(--duotone-primary-hover)] shadow-sm hover:shadow-md border border-transparent",
        destructive: "bg-[var(--destructive)] text-[var(--destructive-foreground)] hover:opacity-90 shadow-sm hover:shadow-md border border-transparent",
        outline: "border border-[var(--duotone-secondary)] bg-transparent text-[var(--duotone-primary)] hover:bg-[var(--duotone-surface)] hover:border-[var(--duotone-secondary-hover)] shadow-sm hover:shadow-md",
        secondary: "bg-[var(--duotone-surface)] text-[var(--duotone-primary)] hover:bg-[var(--duotone-secondary)] hover:bg-opacity-20 shadow-sm hover:shadow-md border border-transparent",
        ghost: "text-[var(--duotone-primary)] hover:bg-[var(--duotone-surface)] hover:bg-opacity-60 border border-transparent",
        link: "text-[var(--duotone-primary)] underline-offset-4 hover:underline border border-transparent",
      },
      size: {
        default: "h-10 px-4 py-2.5 gap-2",
        sm: "h-8 rounded-md px-3 py-1.5 text-xs gap-1.5",
        lg: "h-12 rounded-lg px-6 py-3 text-base gap-2.5",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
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
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
