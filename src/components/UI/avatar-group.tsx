"use client"

import * as React from "react"
import { cn } from "../lib/utils"
import { Avatar, AvatarFallback, AvatarProps } from "./avatar"

interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number
  size?: AvatarProps["size"]
  variant?: AvatarProps["variant"]
  children: React.ReactElement<AvatarProps>[]
}

function AvatarGroup({
  children,
  max = 5,
  size = "default",
  variant = "default",
  className,
  ...props
}: AvatarGroupProps) {
  const avatars = React.Children.toArray(children) as React.ReactElement<AvatarProps>[]
  const visibleAvatars = avatars.slice(0, max)
  const remainingCount = avatars.length - max

  return (
    <div className={cn("flex items-center -space-x-2", className)} {...props}>
      {visibleAvatars.map((avatar, index) =>
        React.cloneElement(avatar, {
          key: index,
          size,
          variant,
          className: cn(
            "border-2 border-background hover:z-10 hover:scale-110 transition-transform",
            avatar.props.className,
          ),
        }),
      )}
      {remainingCount > 0 && (
        <Avatar size={size} variant={variant} className="border-2 border-background">
          <AvatarFallback className="bg-muted text-muted-foreground font-medium">+{remainingCount}</AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}

export { AvatarGroup }
