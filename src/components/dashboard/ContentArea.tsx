import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface ContentAreaProps {
  children: ReactNode
  className?: string
  sidebarOpen?: boolean
}

export function ContentArea({ children, className, sidebarOpen = true }: ContentAreaProps) {
  return (
    <main 
      className={cn(
        "flex-1 transition-all duration-300 ease-out",
        "h-screen overflow-hidden flex flex-col",
        // Adjust margin based on sidebar state
        sidebarOpen ? "lg:ml-64" : "lg:ml-16",
        "ml-0", // Mobile always starts with no margin (sidebar overlay)
        className
      )}
    >
      {/* Scrollable Content Container */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="min-h-full">
          {children}
        </div>
      </div>
    </main>
  )
}
