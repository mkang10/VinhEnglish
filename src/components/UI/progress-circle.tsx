import type * as React from "react"
import { cn } from "../lib/utils"

interface ProgressCircleProps extends React.ComponentProps<"div"> {
  value: number
  size?: "sm" | "md" | "lg"
  color?: "cyan" | "emerald" | "blue" | "purple"
  showValue?: boolean
  label?: string
}

function ProgressCircle({
  className,
  value,
  size = "md",
  color = "cyan",
  showValue = true,
  label,
  ...props
}: ProgressCircleProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-20 h-20",
    lg: "w-24 h-24",
  }

  const strokeWidths = {
    sm: 4,
    md: 5,
    lg: 6,
  }

  const colorClasses = {
    cyan: "text-cyan-500",
    emerald: "text-emerald-500",
    blue: "text-blue-500",
    purple: "text-purple-500",
  }

  const radius = 45
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className={cn("flex flex-col items-center gap-2", className)} {...props}>
      <div className={cn("relative", sizeClasses[size])}>
        <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidths[size]}
            fill="none"
            className="text-gray-200"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidths[size]}
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={cn("transition-all duration-500 ease-out", colorClasses[color])}
          />
        </svg>
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={cn("font-bold", colorClasses[color])}>{value}%</span>
          </div>
        )}
      </div>
      {label && <span className="text-sm text-gray-600 text-center">{label}</span>}
    </div>
  )
}

export { ProgressCircle }
