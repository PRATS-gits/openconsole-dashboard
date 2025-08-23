/**
 * Professional Page Header Component - Phase 4 Implementation
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Standardized section header layout
 * - Flexible action buttons area
 * - Breadcrumb navigation support
 * - Professional typography and spacing
 */

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
  actions?: React.ReactNode
  className?: string
  children?: React.ReactNode
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div className={cn("section-header", className)}>
      <div className="flex-1">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={index}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-foreground font-medium">{item.label}</span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="h-3 w-3 mx-1" />
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        
        {/* Title and Description */}
        <div>
          <h1 className="section-title">{title}</h1>
          {description && (
            <p className="section-description">{description}</p>
          )}
        </div>
        
        {/* Additional content */}
        {children}
      </div>
      
      {/* Actions */}
      {actions && (
        <div className="section-actions">
          {actions}
        </div>
      )}
    </div>
  )
}

export default PageHeader
