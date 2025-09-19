"use client"

import type * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/utils"

const avatarVariants = cva("relative flex shrink-0 overflow-hidden rounded-full transition-all duration-200", {
  variants: {
    size: {
      xs: "size-6",
      sm: "size-8",
      default: "size-10",
      md: "size-12",
      lg: "size-16",
      xl: "size-20",
      "2xl": "size-24",
      "3xl": "size-32",
    },
    variant: {
      default: "ring-2 ring-background",
      bordered: "ring-2 ring-primary/20 hover:ring-primary/40",
      gradient: "ring-2 ring-gradient-to-r from-cyan-500 to-emerald-500",
      teacher: "ring-2 ring-cyan-500/30 hover:ring-cyan-500/60 shadow-lg",
      student: "ring-2 ring-emerald-500/30 hover:ring-emerald-500/60",
    },
  },
  defaultVariants: {
    size: "default",
    variant: "default",
  },
})

interface AvatarProps extends React.ComponentProps<typeof AvatarPrimitive.Root>, VariantProps<typeof avatarVariants> {}

function Avatar({ className, size, variant, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn(avatarVariants({ size, variant }), className)} {...props} />
  )
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full font-sans font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, avatarVariants }
export type { AvatarProps }
