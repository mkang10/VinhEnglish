"use client"

import * as React from "react"
import { Search, X } from "lucide-react"
import { cn } from "../lib/utils"
import { Input, type InputProps } from "./input"
import { Button } from "./button"

interface SearchInputProps extends Omit<InputProps, "type"> {
  onSearch?: (value: string) => void
  onClear?: () => void
  showClearButton?: boolean
  debounceMs?: number
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    { className, onSearch, onClear, showClearButton = true, debounceMs = 300, placeholder = "Tìm kiếm...", ...props },
    ref,
  ) => {
    const [value, setValue] = React.useState("")
    const timeoutRef = React.useRef<NodeJS.Timeout>()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      setValue(newValue)

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        onSearch?.(newValue)
      }, debounceMs)
    }

    const handleClear = () => {
      setValue("")
      onClear?.()
      onSearch?.("")
    }

    React.useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    }, [])

    return (
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={ref}
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className={cn("pl-10", showClearButton && value && "pr-10", className)}
          {...props}
        />
        {showClearButton && value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0 hover:bg-transparent"
            onClick={handleClear}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    )
  },
)
SearchInput.displayName = "SearchInput"

export { SearchInput }
