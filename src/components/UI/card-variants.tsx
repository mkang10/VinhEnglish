"use client"

import type * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./card"

function InteractiveCard({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"div"> & { onClick?: () => void }) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-cyan-200",
        "active:scale-[0.98] group",
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </Card>
  )
}

function GradientCard({
  className,
  variant = "cyan",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "cyan" | "emerald" | "blue" | "purple"
}) {
  const gradientClasses = {
    cyan: "bg-gradient-to-br from-cyan-50 to-emerald-50 border-cyan-200",
    emerald: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200",
    blue: "bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200",
    purple: "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200",
  }

  return (
    <Card className={cn(gradientClasses[variant], "backdrop-blur-sm", className)} {...props}>
      {children}
    </Card>
  )
}

function StatsCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
  ...props
}: {
  title: string
  value: string | number
  description?: string
  icon?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  className?: string
} & React.ComponentProps<"div">) {
  const trendColors = {
    up: "text-emerald-600",
    down: "text-red-600",
    neutral: "text-gray-600",
  }

  return (
    <Card className={cn("p-6", className)} {...props}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {description && (
            <p className={cn("text-sm mt-1", trend ? trendColors[trend] : "text-muted-foreground")}>{description}</p>
          )}
        </div>
        {icon && <div className="ml-4 text-cyan-600">{icon}</div>}
      </div>
    </Card>
  )
}

function FeatureCard({
  title,
  description,
  icon,
  action,
  className,
  ...props
}: {
  title: string
  description: string
  icon?: React.ReactNode
  action?: React.ReactNode
  className?: string
} & React.ComponentProps<"div">) {
  return (
    <Card className={cn("group hover:shadow-md transition-shadow", className)} {...props}>
      <CardHeader>
        {icon && (
          <div className="w-12 h-12 rounded-lg bg-cyan-100 flex items-center justify-center text-cyan-600 mb-4 group-hover:bg-cyan-200 transition-colors">
            {icon}
          </div>
        )}
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {action && <CardContent>{action}</CardContent>}
    </Card>
  )
}

function TestimonialCard({
  content,
  author,
  role,
  avatar,
  rating,
  className,
  ...props
}: {
  content: string
  author: string
  role?: string
  avatar?: string
  rating?: number
  className?: string
} & React.ComponentProps<"div">) {
  return (
    <Card className={cn("p-6", className)} {...props}>
      <div className="space-y-4">
        {rating && (
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={cn("w-4 h-4", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        )}
        <blockquote className="text-muted-foreground italic">{content}</blockquote>
        <div className="flex items-center space-x-3">
          {avatar && (
            <img src={avatar || "/placeholder.svg"} alt={author} className="w-10 h-10 rounded-full object-cover" />
          )}
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            {role && <p className="text-sm text-muted-foreground">{role}</p>}
          </div>
        </div>
      </div>
    </Card>
  )
}

export { InteractiveCard, GradientCard, StatsCard, FeatureCard, TestimonialCard }
