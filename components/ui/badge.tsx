import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-brand-orange/10 text-brand-orange border-transparent",
        secondary: "bg-gray-100 dark:bg-gray-800 text-text-secondary border-transparent",
        destructive: "bg-red-100 dark:bg-red-900/30 text-danger border-transparent",
        success: "bg-green-100 dark:bg-green-900/30 text-success border-transparent",
        warning: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-transparent",
        outline: "border-border-light dark:border-border-dark text-text-secondary",
        new: "bg-brand-orange text-white border-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
