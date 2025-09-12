/**
 * Enhanced Sidebar Component - Phase 4.2 Implementation
 * Professional sidebar with advanced responsive behaviors, keyboard navigation,
 * touch gestures, and performance optimizations
 * 
 * Integrates with Phase 4.2 sidebar store and animation system
 */

import React, { useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Server,
  Activity,
  Shield,
  Zap,
  DollarSign,
  Settings as SettingsIcon,
  GitBranch,
  LogOut,
  User as UserIcon,
  ChevronLeft,
  X
} from "lucide-react";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

// Phase 4.2 Imports
import { useSidebarStore } from "@/stores/sidebarStore";
import { 
  useResponsiveBreakpoint, 
  useSidebarCSSProperties, 
  useSidebarKeyboard, 
  useSidebarPerformance, 
  useSidebarTouchGestures 
} from "@/hooks/useResponsiveBreakpoint";
import "@/styles/sidebar-animations.css";

// Enhanced User type with role-based access
interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

interface SidebarComponentProps {
  user: User | null;
  onLogout: () => void;
}

// Memoized sidebar component for performance optimization
export const SidebarComponent = React.memo<SidebarComponentProps>(({ user, onLogout }) => {
  const location = useLocation();
  
  // Phase 4.2 Sidebar Store Integration
  const {
    isOpen,
    isCollapsed,
    isMobile,
    closeSidebar,
    setCollapsed,
    animationsEnabled,
    handleKeyboardToggle
  } = useSidebarStore();

  // Phase 4.2 Hook Integration
  useResponsiveBreakpoint();
  useSidebarCSSProperties();
  useSidebarKeyboard();
  useSidebarPerformance();
  useSidebarTouchGestures();

  // Memoized navigation items with role-based access control
  const navigationItems = useMemo(() => [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Resources",
      url: "/resources",
      icon: Server,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Monitoring",
      url: "/monitoring",
      icon: Activity,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Security",
      url: "/security",
      icon: Shield,
      roles: ["admin", "manager"]
    },
    {
      title: "Automation",
      url: "/automation",
      icon: Zap,
      roles: ["admin", "manager"]
    },
    {
      title: "Workflows",
      url: "/workflows",
      icon: GitBranch,
      roles: ["admin", "manager"]
    },
    {
      title: "Costs",
      url: "/costs",
      icon: DollarSign,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Settings",
      url: "/settings",
      icon: SettingsIcon,
      roles: ["admin"]
    }
  ], []);

  // Memoized role-based access control
  const userCanAccess = useCallback((item: typeof navigationItems[0]) => {
    return !user || item.roles.includes(user.role);
  }, [user]);

  // Memoized role badge color mapping
  const getRoleBadgeColor = useCallback((role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'viewer': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    handleKeyboardToggle(event.code);
  }, [handleKeyboardToggle]);

  // Handle mobile backdrop click
  const handleBackdropClick = useCallback(() => {
    if (isMobile && isOpen) {
      closeSidebar();
    }
  }, [isMobile, isOpen, closeSidebar]);

  // Dynamic class names for responsive behavior
  const sidebarClasses = useMemo(() => {
    const baseClasses = [
      'sidebar-component',
      'border-r',
      'border-border',
      'bg-card',
      'transition-transform',
      'duration-250',
      'ease-in-out'
    ];

    // Conditional positioning - CSS Grid handles desktop positioning
    // Mobile uses fixed overlay positioning from layout-grid.css
    if (isMobile) {
      baseClasses.push('fixed', 'inset-y-0', 'z-40');
    }

    if (isOpen) baseClasses.push('open');
    if (isCollapsed) baseClasses.push('collapsed');
    if (isMobile) baseClasses.push('mobile');
    if (!animationsEnabled) baseClasses.push('no-animations');

    return baseClasses.join(' ');
  }, [isOpen, isCollapsed, isMobile, animationsEnabled]);

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && isOpen && (
        <div 
          className="sidebar-backdrop fixed inset-0 z-30 bg-black/50 visible"
          onClick={handleBackdropClick}
          aria-hidden="true"
        />
      )}

      {/* Enhanced Sidebar Component */}
      <ShadcnSidebar 
        variant="sidebar" 
        collapsible={isMobile ? "offcanvas" : "icon"}
        className={sidebarClasses}
        style={{ 
          // Use CSS custom properties for consistent width management
          width: isMobile 
            ? 'var(--sidebar-width-mobile-overlay)' 
            : isCollapsed 
              ? 'var(--sidebar-width-collapsed)' 
              : 'var(--sidebar-width)'
        }}
        onKeyDown={handleKeyDown}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Sidebar Header with Toggle Controls */}
        <SidebarHeader className="border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              {!isCollapsed && (
                <div className="sidebar-text">
                  <h2 className="font-bold text-lg text-foreground">OpenConsole</h2>
                  <p className="text-xs text-muted-foreground">Multi-Cloud Management</p>
                </div>
              )}
            </div>
            
            {/* Desktop Collapse Toggle */}
            {!isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCollapsed(!isCollapsed)}
                className="sidebar-toggle w-8 h-8 sidebar-focusable"
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <ChevronLeft className={`sidebar-collapse-icon w-4 h-4 ${isCollapsed ? 'rotate-180' : ''}`} />
              </Button>
            )}
            
            {/* Mobile Close Toggle */}
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={closeSidebar}
                className="sidebar-toggle w-8 h-8 sidebar-focusable"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </SidebarHeader>
        
        {/* Sidebar Content with Professional ScrollArea */}
        <SidebarContent className="p-4">
          <ScrollArea className="h-full">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium uppercase tracking-wider px-2 py-3 text-muted-foreground">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.filter(userCanAccess).map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`sidebar-nav-item sidebar-focusable rounded-lg mb-1 transition-all duration-200 ${
                          location.pathname === item.url 
                            ? 'bg-primary text-primary-foreground shadow-sm active' 
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        <Link 
                          to={item.url} 
                          className="flex items-center gap-3 px-3 py-3"
                          aria-current={location.pathname === item.url ? 'page' : undefined}
                        >
                          <item.icon className="sidebar-icon w-5 h-5 flex-shrink-0" />
                          {!isCollapsed && (
                            <span className="sidebar-text font-medium">{item.title}</span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </ScrollArea>
        </SidebarContent>

        {/* Sidebar Footer with User Info */}
        <SidebarFooter className="border-t border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted flex-shrink-0">
                <UserIcon className="w-4 h-4 text-muted-foreground" />
              </div>
              {!isCollapsed && (
                <div className="sidebar-text flex-1 min-w-0">
                  <p className="font-medium text-sm truncate text-foreground">
                    {user?.full_name || 'User'}
                  </p>
                  <div className="flex items-center gap-2">
                    {user?.role && (
                      <Badge className={`text-xs ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="sidebar-toggle w-8 h-8 sidebar-focusable"
                    aria-label="User menu"
                  >
                    <SettingsIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </SidebarFooter>
      </ShadcnSidebar>
    </>
  );
});

// Display name for debugging
SidebarComponent.displayName = 'SidebarComponent';