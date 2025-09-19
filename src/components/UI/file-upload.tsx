"use client"

import type React from "react"

import { useState, useRef } from "react"
import { cn } from "../lib/utils"
import { Button } from "./button"

interface FileUploadProps {
  accept?: string
  multiple?: boolean
  maxSize?: number // in MB
  onFileSelect: (files: File[]) => void
  className?: string
  children?: React.ReactNode
}

export function FileUpload({
  accept,
  multiple = false,
  maxSize = 10,
  onFileSelect,
  className,
  children,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter((file) => {
      if (maxSize && file.size > maxSize * 1024 * 1024) {
        alert(`File ${file.name} quá lớn. Kích thước tối đa: ${maxSize}MB`)
        return false
      }
      return true
    })

    onFileSelect(validFiles)
  }

  return (
    <div
      className={cn(
        "border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer transition-colors",
        isDragOver && "border-cyan-500 bg-cyan-50",
        className,
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileInput}
        className="hidden"
      />

      {children || (
        <div>
          <div className="text-gray-600 mb-2">Kéo thả file vào đây hoặc click để chọn</div>
          <Button variant="outline" size="sm">
            Chọn file
          </Button>
        </div>
      )}
    </div>
  )
}
