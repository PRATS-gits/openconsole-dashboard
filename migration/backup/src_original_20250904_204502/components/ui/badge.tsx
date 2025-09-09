import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none duotone-focus-ring duotone-fast-transition overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "duotone-badge-primary [a&]:duotone-hover-subtle",
        secondary:
          "duotone-badge-secondary [a&]:duotone-hover-subtle",
        destructive:
          "border-transparent bg-[var(--destructive)] text-[var(--destructive-foreground)] shadow-sm [a&]:hover:opacity-90",
        outline:
          "duotone-badge-outline [a&]:duotone-hover-subtle",
        success:
          "border-transparent bg-[var(--chart-4)] text-[var(--duotone-background)] shadow-sm [a&]:hover:opacity-90",
        warning:
          "border-transparent bg-[var(--destructive)] text-[var(--duotone-background)] shadow-sm [a&]:hover:opacity-90",
        info:
          "border-transparent bg-[var(--duotone-secondary)] text-[var(--duotone-primary)] shadow-sm [a&]:duotone-hover-subtle",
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
