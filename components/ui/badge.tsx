import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success: "border-transparent bg-green-100 text-green-800",
        warning: "border-transparent bg-yellow-100 text-yellow-800",
        grade: "border-gray-200 bg-white text-gray-800 shadow-sm",
        undefined: "bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium border-transparent",
        missingEnrollment: "bg-red-100 text-red-800 border-red-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  gradeNumber?: string | number
  gradeLetter?: string
  formatGrade?: boolean
  studiesStartDate?: string
  enrollmentDate?: string
}

function Badge({
  className,
  variant,
  gradeNumber,
  gradeLetter,
  formatGrade = true,
  studiesStartDate,
  enrollmentDate,
  ...props
}: BadgeProps) {
  // Handle case when gradeNumber and gradeLetter are provided
  if (gradeNumber !== undefined && gradeLetter !== undefined) {
    // Extract just the number if gradeNumber contains "klass" or other text
    let gradeNum = gradeNumber
    if (typeof gradeNumber === "string") {
      // Extract just the number from strings like "9. klass"
      const match = gradeNumber.match(/(\d+)/)
      if (match) {
        gradeNum = match[1]
      }
    }

    return (
      <span className={cn(badgeVariants({ variant: variant || "grade" }), "whitespace-nowrap", className)} {...props}>
        {formatGrade ? `${gradeNum}. ${gradeLetter}` : `${gradeNum}${gradeLetter}`}
      </span>
    )
  }

  // Check if studies start date exists but enrollment date is missing
  if (studiesStartDate && studiesStartDate !== "-" && (!enrollmentDate || enrollmentDate === "-")) {
    return (
      <span className={cn(badgeVariants({ variant: "missingEnrollment" }), className)}>Puudu vastuvõtu kuupäev</span>
    )
  }

  // Check if the content is "Määramata" and apply consistent styling
  if (props.children === "Määramata") {
    return <span className={cn(badgeVariants({ variant: "undefined" }), className)} {...props} />
  }

  // Check if the content indicates missing enrollment date
  if (props.children === "Puudu vastuvõtu kuupäev") {
    return <span className={cn(badgeVariants({ variant: "missingEnrollment" }), className)} {...props} />
  }

  // Check if the content is "kordav" and apply indigo styling
  if (typeof props.children === "string" && props.children.toLowerCase() === "kordav") {
    return (
      <span
        className={cn(
          "bg-indigo-100 text-indigo-800 border-indigo-200 border rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
          className,
        )}
        {...props}
      />
    )
  }

  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
