import type * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent } from "./card"

interface FeatureCardProps extends React.ComponentProps<"div"> {
  icon: React.ReactNode
  title: string
  description: string
  variant?: "default" | "highlight"
}

function FeatureCard({ className, icon, title, description, variant = "default", ...props }: FeatureCardProps) {
  return (
    <Card
      className={cn(
        "group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        variant === "highlight" && "border-cyan-200 bg-gradient-to-br from-cyan-50 to-emerald-50",
        className,
      )}
      {...props}
    >
      <CardContent className="p-6 text-center">
        <div
          className={cn(
            "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full transition-colors",
            variant === "highlight"
              ? "bg-gradient-to-br from-cyan-500 to-emerald-500 text-white"
              : "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white",
          )}
        >
          {icon}
        </div>
        <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )
}

export { FeatureCard }
