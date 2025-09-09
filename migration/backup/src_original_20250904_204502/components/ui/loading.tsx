/**
 * Professional Loading Component - Phase 4 Implementation
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Multiple loading states and variants
 * - Skeleton UI components
 * - Professional animations
 * - Accessible loading indicators
 */

import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8"
  }

  return (
    <Loader2 
      className={cn(
        "animate-spin text-muted-foreground",
        sizeClasses[size],
        className
      )}
    />
  )
}

interface PageLoadingProps {
  message?: string
  className?: string
}

function PageLoading({ message = "Loading...", className }: PageLoadingProps) {
  return (
    <div className={cn("page-loading flex items-center justify-center min-h-[200px]", className)}>
      <div className="flex flex-col items-center gap-3">
        <LoadingSpinner size="lg" />
        <p className="text-sm text-muted-foreground font-medium">{message}</p>
      </div>
    </div>
  )
}

interface SkeletonProps {
  className?: string
  variant?: "text" | "circular" | "rectangular"
  width?: string | number
  height?: string | number
}

function Skeleton({ 
  className, 
  variant = "rectangular",
  width,
  height,
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & SkeletonProps) {
  const variantClasses = {
    text: "skeleton-text",
    circular: "rounded-full",
    rectangular: "rounded-lg"
  }

  const style: React.CSSProperties = {}
  if (width) style.width = typeof width === 'number' ? `${width}px` : width
  if (height) style.height = typeof height === 'number' ? `${height}px` : height

  return (
    <div
      className={cn(
        "skeleton-container bg-muted animate-pulse",
        variantClasses[variant],
        variant === "text" && "h-4",
        className
      )}
      style={style}
      {...props}
    />
  )
}

interface CardSkeletonProps {
  className?: string
  showHeader?: boolean
  lines?: number
}

function CardSkeleton({ 
  className, 
  showHeader = true, 
  lines = 3 
}: CardSkeletonProps) {
  return (
    <div className={cn("skeleton-card space-y-4", className)}>
      {showHeader && (
        <div className="space-y-2">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-full" />
        </div>
      )}
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton 
            key={i} 
            className={cn(
              "h-4",
              i === lines - 1 ? "w-3/4" : "w-full"
            )} 
          />
        ))}
      </div>
    </div>
  )
}

interface TableSkeletonProps {
  rows?: number
  columns?: number
  className?: string
}

function TableSkeleton({ 
  rows = 5, 
  columns = 4, 
  className 
}: TableSkeletonProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Header */}
      <div className="flex gap-4">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-6 flex-1" />
        ))}
      </div>
      
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton 
              key={colIndex} 
              className={cn(
                "h-4 flex-1",
                colIndex === 0 && "w-1/4" // First column narrower
              )} 
            />
          ))}
        </div>
      ))}
    </div>
  )
}

interface StatCardSkeletonProps {
  className?: string
}

function StatCardSkeleton({ className }: StatCardSkeletonProps) {
  return (
    <div className={cn("metric-card space-y-3", className)}>
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-4 rounded" />
      </div>
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-12" />
    </div>
  )
}

export {
  LoadingSpinner,
  LoadingSpinner as Spinner,
  PageLoading,
  Skeleton,
  CardSkeleton,
  TableSkeleton,
  StatCardSkeleton
}
