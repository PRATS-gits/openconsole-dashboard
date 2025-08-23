import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none focus-visible:border-[var(--duotone-secondary)] focus-visible:ring-[var(--duotone-secondary)]/20 focus-visible:ring-2 transition-all duration-150 overflow-hidden duotone-interactive",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--duotone-primary)] text-[var(--duotone-background)] shadow-sm [a&]:hover:bg-[var(--duotone-primary-hover)] [a&]:hover:shadow-md",
        secondary:
          "border-transparent bg-[var(--duotone-surface)] text-[var(--duotone-primary)] shadow-sm [a&]:hover:bg-[var(--duotone-secondary)] [a&]:hover:bg-opacity-20",
        destructive:
          "border-transparent bg-[var(--destructive)] text-[var(--destructive-foreground)] shadow-sm [a&]:hover:opacity-90",
        outline:
          "text-[var(--duotone-primary)] border-[var(--duotone-secondary)] bg-transparent [a&]:hover:bg-[var(--duotone-surface)] [a&]:hover:border-[var(--duotone-secondary-hover)]",
        success:
          "border-transparent bg-[var(--chart-4)] text-[var(--duotone-background)] shadow-sm [a&]:hover:opacity-90",
        warning:
          "border-transparent bg-[var(--destructive)] text-[var(--duotone-background)] shadow-sm [a&]:hover:opacity-90",
        info:
          "border-transparent bg-[var(--duotone-secondary)] text-[var(--duotone-primary)] shadow-sm [a&]:hover:bg-[var(--duotone-secondary-hover)]",
      },
      size: {
        default: "px-3 py-1.5 text-xs",
        sm: "px-2 py-1 text-xs",
        lg: "px-4 py-2 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
