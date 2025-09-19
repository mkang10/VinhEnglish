"use client"

import type * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { Button } from "./button"
import { Badge } from "./badge"

interface CourseCardProps extends React.ComponentProps<"div"> {
  title: string
  description: string
  price: string
  duration: string
  level: string
  features: string[]
  isPopular?: boolean
  onSelect?: () => void
}

function CourseCard({
  className,
  title,
  description,
  price,
  duration,
  level,
  features,
  isPopular = false,
  onSelect,
  ...props
}: CourseCardProps) {
  return (
    <Card
      className={cn(
        "group relative transition-all duration-300 hover:shadow-xl hover:-translate-y-2",
        isPopular && "border-2 border-cyan-500 shadow-lg",
        className,
      )}
      {...props}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-4 py-1">Phổ biến nhất</Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-cyan-600 transition-colors">
          {title}
        </CardTitle>
        <p className="text-gray-600 text-sm">{description}</p>
        <div className="flex justify-center items-baseline gap-1 mt-4">
          <span className="text-3xl font-bold text-cyan-600">{price}</span>
          <span className="text-gray-500 text-sm">/ khóa</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Thời lượng: {duration}</span>
          <Badge variant="outline">{level}</Badge>
        </div>

        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <span className="text-emerald-500 mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <Button
          onClick={onSelect}
          className={cn(
            "w-full mt-6 transition-all duration-300",
            isPopular
              ? "bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600"
              : "hover:bg-cyan-600",
          )}
        >
          Chọn gói này
        </Button>
      </CardContent>
    </Card>
  )
}

export { CourseCard }
