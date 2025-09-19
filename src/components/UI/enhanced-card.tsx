"use client"

import * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./card"

function EnhancedCardContent({
  className,
  layout = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  layout?: "default" | "centered" | "split" | "grid"
}) {
  const layoutClasses = {
    default: "px-6",
    centered: "px-6 text-center",
    split: "px-6 grid grid-cols-2 gap-4",
    grid: "px-6 grid grid-cols-1 md:grid-cols-2 gap-4",
  }

  return (
    <CardContent className={cn(layoutClasses[layout], className)} {...props}>
      {children}
    </CardContent>
  )
}

function LoadingCard({
  className,
  lines = 3,
  ...props
}: React.ComponentProps<"div"> & {
  lines?: number
}) {
  return (
    <Card className={cn("animate-pulse", className)} {...props}>
      <CardHeader>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {[...Array(lines)].map((_, i) => (
            <div key={i} className="h-3 bg-gray-200 rounded" style={{ width: `${Math.random() * 40 + 60}%` }}></div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ExpandableCard({
  title,
  description,
  children,
  defaultExpanded = false,
  className,
  ...props
}: {
  title: string
  description?: string
  children: React.ReactNode
  defaultExpanded?: boolean
  className?: string
} & React.ComponentProps<"div">) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded)

  return (
    <Card className={cn("transition-all duration-300", className)} {...props}>
      <CardHeader
        className="cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          <svg
            className={cn("w-5 h-5 transition-transform duration-200", isExpanded ? "rotate-180" : "")}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </CardHeader>
      {isExpanded && <CardContent className="border-t">{children}</CardContent>}
    </Card>
  )
}

export { EnhancedCardContent, LoadingCard, ExpandableCard }
