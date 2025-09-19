import type * as React from "react"
import { cn } from "../lib/utils"
import { Badge } from "./badge"

interface SkillBadgeProps extends React.ComponentProps<"span"> {
  skill: string
  level?: "beginner" | "intermediate" | "advanced" | "expert"
  showLevel?: boolean
}

function SkillBadge({ className, skill, level = "intermediate", showLevel = false, ...props }: SkillBadgeProps) {
  const levelColors = {
    beginner: "bg-gray-100 text-gray-700 border-gray-200",
    intermediate: "bg-blue-100 text-blue-700 border-blue-200",
    advanced: "bg-emerald-100 text-emerald-700 border-emerald-200",
    expert: "bg-purple-100 text-purple-700 border-purple-200",
  }

  const levelLabels = {
    beginner: "Cơ bản",
    intermediate: "Trung cấp",
    advanced: "Nâng cao",
    expert: "Chuyên gia",
  }

  return (
    <Badge
      variant="outline"
      className={cn("transition-all duration-300 hover:scale-105 cursor-default", levelColors[level], className)}
      {...props}
    >
      {skill}
      {showLevel && <span className="ml-1 text-xs opacity-75">({levelLabels[level]})</span>}
    </Badge>
  )
}

export { SkillBadge }
