import { useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  DuotoneCloudIcon,
  DuotoneActivityIcon,
  DuotoneShieldIcon,
  DuotoneBarChartIcon,
  DuotoneSettingsIcon
} from '@/components/ui/duotone-icons'
import { 
  Home,
  Workflow,
  DollarSign,
  Menu,
  X,
  ChevronRight
} from 'lucide-react'

interface SidebarProps {
  currentPath: string
  selectedProvider: string
  onProviderChange: (provider: string) => void
  isOpen: boolean
  onToggle: () => void
  isMobile?: boolean
}

interface NavigationItem {
  path: string
  label: string
  icon: React.ComponentType<{ className?: string; size?: number }>
  badge?: string
}

interface ProviderOption {
  id: string
  label: string
  color: string
}

const navigationItems: NavigationItem[] = [
  { path: '/', label: 'Dashboard', icon: Home },
  { path: '/resources', label: 'Resources', icon: ({ className }) => <DuotoneCloudIcon className={className} size={16} />, badge: '12' },
  { path: '/monitoring', label: 'Monitoring', icon: ({ className }) => <DuotoneActivityIcon className={className} size={16} /> },
  { path: '/security', label: 'Security', icon: ({ className }) => <DuotoneShieldIcon className={className} size={16} />, badge: 'New' },
  { path: '/automation', label: 'Automation', icon: ({ className }) => <DuotoneSettingsIcon className={className} size={16} /> },
  { path: '/workflows', label: 'Workflows', icon: Workflow },
  { path: '/costs', label: 'Cost Analysis', icon: DollarSign },
  { path: '/settings', label: 'Settings', icon: ({ className }) => <DuotoneSettingsIcon className={className} size={16} /> }
]

const providerOptions: ProviderOption[] = [
  { id: 'aws', label: 'AWS', color: 'border-orange-500' },
  { id: 'gcp', label: 'Google Cloud', color: 'border-blue-500' },
  { id: 'azure', label: 'Azure', color: 'border-cyan-500' }
]

export function Sidebar({ 
  currentPath, 
  selectedProvider, 
  onProviderChange, 
  isOpen, 
  onToggle,
  isMobile = false
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Auto-collapse on mobile when closed
  useEffect(() => {
    if (isMobile && !isOpen) {
      setIsCollapsed(true)
    }
  }, [isMobile, isOpen])

  const handleMouseEnter = useCallback(() => {
    if (!isMobile) {
      setIsHovered(true)
    }
  }, [isMobile])

  const handleMouseLeave = useCallback(() => {
    if (!isMobile) {
      setIsHovered(false)
    }
  }, [isMobile])

  const toggleCollapse = useCallback(() => {
    setIsCollapsed(prev => !prev)
  }, [])

  const sidebarWidth = isCollapsed && !isHovered ? 'w-16' : 'w-64'
  const showLabels = !isCollapsed || isHovered

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full bg-background border-r border-border z-50 lg:z-auto",
          "transition-all duration-300 ease-out",
          "transform lg:transform-none",
          sidebarWidth,
          isMobile && !isOpen && "-translate-x-full",
          isMobile && isOpen && "translate-x-0",
          "lg:translate-x-0"
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className={cn(
              "flex items-center space-x-3 transition-opacity duration-200",
              showLabels ? "opacity-100" : "opacity-0 lg:opacity-0"
            )}>
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                OC
              </div>
              {showLabels && (
                <div>
                  <h2 className="text-sm font-semibold text-foreground">OpenConsole</h2>
                  <p className="text-xs text-muted-foreground">Cloud Management</p>
                </div>
              )}
            </div>

            {/* Mobile Close Button */}
            {isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                className="lg:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            )}

            {/* Desktop Collapse Button */}
            {!isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleCollapse}
                className={cn(
                  "hidden lg:flex transition-transform duration-200",
                  isCollapsed && !isHovered && "rotate-180"
                )}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Provider Selection */}
        <div className="p-4 border-b border-border space-y-3">
          {showLabels && (
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Cloud Provider
              </label>
            </div>
          )}
          
          <div className={cn(
            "grid gap-2",
            showLabels ? "grid-cols-1" : "grid-cols-1"
          )}>
            {providerOptions.map((provider) => (
              <Button
                key={provider.id}
                variant={selectedProvider === provider.id ? "default" : "outline"}
                size="sm"
                onClick={() => onProviderChange(provider.id)}
                className={cn(
                  "justify-start transition-all duration-200",
                  selectedProvider === provider.id && `border-l-4 ${provider.color}`,
                  !showLabels && "justify-center px-2"
                )}
              >
                <div className={cn(
                  "w-2 h-2 rounded-full mr-2",
                  provider.id === 'aws' && "bg-orange-500",
                  provider.id === 'gcp' && "bg-blue-500", 
                  provider.id === 'azure' && "bg-cyan-500",
                  !showLabels && "mr-0"
                )} />
                {showLabels && (
                  <span className="truncate">{provider.label}</span>
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {showLabels && (
            <div className="mb-4">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Navigation
              </label>
            </div>
          )}

          <div className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = currentPath === item.path
              const IconComponent = item.icon

              return (
                <a
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "w-full flex items-center transition-all duration-200 group rounded-md px-3 py-2",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive && "bg-primary text-primary-foreground shadow-sm",
                    !showLabels && "justify-center px-2"
                  )}
                >
                  <IconComponent className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    "group-hover:scale-110",
                    showLabels ? "mr-3" : "mr-0"
                  )} />
                  {showLabels && (
                    <>
                      <span className="truncate flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className={cn(
                          "ml-auto px-2 py-0.5 text-xs rounded-full",
                          isActive 
                            ? "bg-primary-foreground text-primary" 
                            : "bg-muted text-muted-foreground"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </a>
              )
            })}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-border">
          {showLabels ? (
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">
                Status: <span className="text-green-500 font-medium">Connected</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Last sync: 2 minutes ago
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
