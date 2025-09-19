"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"

const textareaVariants = cva(
  "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content w-full rounded-md border bg-transparent shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 font-sans",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        filled: "bg-muted/50 border-muted",
        ghost: "border-transparent bg-transparent shadow-none focus-visible:border-ring",
        teacher: "border-cyan-200 focus-visible:border-cyan-500 focus-visible:ring-cyan-500/20",
      },
      size: {
        sm: "min-h-12 px-2 py-1.5 text-sm",
        default: "min-h-16 px-3 py-2 text-base md:text-sm",
        lg: "min-h-20 px-4 py-3 text-lg md:text-base",
        xl: "min-h-24 px-4 py-3 text-xl md:text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface TextareaProps extends React.ComponentProps<"textarea">, VariantProps<typeof textareaVariants> {
  error?: string
  label?: string
  helperText?: string
  maxLength?: number
  showCount?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, size, error, label, helperText, maxLength, showCount, ...props }, ref) => {
    const [count, setCount] = React.useState(props.value?.toString().length || 0)

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCount(e.target.value.length)
      props.onChange?.(e)
    }

    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm font-medium text-foreground">
            {label}
            {props.required && <span className="text-destructive ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <textarea
            ref={ref}
            data-slot="textarea"
            className={cn(
              textareaVariants({ variant, size }),
              error && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
              className,
            )}
            maxLength={maxLength}
            onChange={handleChange}
            {...props}
          />
          {showCount && maxLength && (
            <div className="absolute bottom-2 right-2 text-xs text-muted-foreground bg-background/80 px-1 rounded">
              {count}/{maxLength}
            </div>
          )}
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {helperText && !error && <p className="text-sm text-muted-foreground">{helperText}</p>}
      </div>
    )
  },
)

Textarea.displayName = "Textarea"

export { Textarea, textareaVariants }
