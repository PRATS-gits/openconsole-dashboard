import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Menu, Bell, User } from 'lucide-react'

interface HeaderProps {
  onMenuToggle: () => void
  sidebarOpen: boolean
  className?: string
}

export function Header({ onMenuToggle, sidebarOpen, className }: HeaderProps) {
  const [notificationCount] = useState(3)

  const handleNotificationClick = useCallback(() => {
    // TODO: Implement notification panel
    console.log('Notifications clicked')
  }, [])

  const handleProfileClick = useCallback(() => {
    // TODO: Implement profile menu
    console.log('Profile clicked')
  }, [])

  return (
    <header 
      className={cn(
        "sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        "border-b border-border",
        "transition-all duration-300 ease-out",
        // Adjust margin based on sidebar state
        sidebarOpen ? "lg:ml-64" : "lg:ml-16",
        "ml-0", // Mobile always starts with no margin
        className
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left Section - Mobile Menu & Title */}
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuToggle}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>

          {/* Page Title */}
          <div className="hidden lg:block">
            <h1 className="text-lg font-semibold text-foreground">
              Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Cloud infrastructure overview
            </p>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNotificationClick}
            className="relative"
          >
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
            <span className="sr-only">Notifications</span>
          </Button>

          {/* Profile */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleProfileClick}
            className="flex items-center space-x-2"
          >
            <User className="h-5 w-5" />
            <span className="hidden md:inline text-sm">Admin</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
