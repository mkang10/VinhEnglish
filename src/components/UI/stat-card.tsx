import type * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent } from "./card"

interface StatCardProps extends React.ComponentProps<"div"> {
  value: string | number
  label: string
  icon?: React.ReactNode
  trend?: {
    value: string
    isPositive: boolean
  }
}

function StatCard({ className, value, label, icon, trend, ...props }: StatCardProps) {
  return (
    <Card
      className={cn("group transition-all duration-300 hover:shadow-md hover:border-cyan-200", className)}
      {...props}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900 group-hover:text-cyan-600 transition-colors">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
            {trend && (
              <div
                className={cn("mt-1 flex items-center text-xs", trend.isPositive ? "text-emerald-600" : "text-red-600")}
              >
                <span>{trend.isPositive ? "↗" : "↘"}</span>
                <span className="ml-1">{trend.value}</span>
              </div>
            )}
          </div>
          {icon && <div className="text-cyan-500 opacity-80 group-hover:opacity-100 transition-opacity">{icon}</div>}
        </div>
      </CardContent>
    </Card>
  )
}

export { StatCard }
