import * as React from "react"
import { cn } from "../lib/utils"
import { Input, type InputProps } from "./input"

interface FormInputProps extends InputProps {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, label, error, helperText, required, leftIcon, rightIcon, id, ...props }, ref) => {
    const inputId = React.useId() // Moved React.useId to the top level
    const finalId = id || inputId

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={finalId}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{leftIcon}</div>}
          <Input
            id={finalId}
            ref={ref}
            className={cn(
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              error && "border-destructive focus-visible:ring-destructive/20",
              className,
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${finalId}-error` : helperText ? `${finalId}-helper` : undefined}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{rightIcon}</div>
          )}
        </div>
        {error && (
          <p id={`${finalId}-error`} className="text-sm text-destructive">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${finalId}-helper`} className="text-sm text-muted-foreground">
            {helperText}
          </p>
        )}
      </div>
    )
  },
)
FormInput.displayName = "FormInput"

export { FormInput }
