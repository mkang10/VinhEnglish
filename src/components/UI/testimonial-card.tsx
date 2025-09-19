import type * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent } from "./card"
import { Avatar, AvatarFallback } from "./avatar"
import { AvatarImage } from "@radix-ui/react-avatar"

interface TestimonialCardProps extends React.ComponentProps<"div"> {
  content: string
  author: {
    name: string
    role: string
    avatar?: string
  }
  rating?: number
}

function TestimonialCard({ className, content, author, rating = 5, ...props }: TestimonialCardProps) {
  return (
    <Card
      className={cn("group transition-all duration-300 hover:shadow-lg hover:border-cyan-200", className)}
      {...props}
    >
      <CardContent className="p-6">
        {/* Rating stars */}
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={cn("text-lg", i < rating ? "text-yellow-400" : "text-gray-300")}>
              ★
            </span>
          ))}
        </div>

        {/* Testimonial content */}
        <blockquote className="text-gray-700 mb-6 italic">{content}</blockquote>

        {/* Author info */}
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
            <AvatarFallback className="bg-cyan-100 text-cyan-600">
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-gray-900">{author.name}</p>
            <p className="text-sm text-gray-600">{author.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { TestimonialCard }
