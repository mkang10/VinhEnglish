"use client"

import { useIntersectionObserver } from "./hooks/use-intersection-observer"
import type { ReactNode } from "react"

interface AnimatedSectionProps {
  children: ReactNode
  direction?: "up" | "down" | "left" | "right" | "fade"
  delay?: number
  className?: string
}

export function AnimatedSection({ children, direction = "up", delay = 0, className = "" }: AnimatedSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "-50px",
  })

  const getAnimationClasses = () => {
    const baseClasses = "transition-all duration-1000 ease-out"

    if (!isIntersecting) {
      switch (direction) {
        case "up":
          return `${baseClasses} opacity-0 translate-y-16`
        case "down":
          return `${baseClasses} opacity-0 -translate-y-16`
        case "left":
          return `${baseClasses} opacity-0 translate-x-16`
        case "right":
          return `${baseClasses} opacity-0 -translate-x-16`
        case "fade":
          return `${baseClasses} opacity-0 scale-95`
        default:
          return `${baseClasses} opacity-0 translate-y-16`
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100`
  }

  return (
    <div ref={ref} className={`${getAnimationClasses()} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
