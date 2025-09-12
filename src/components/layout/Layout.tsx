/**
 * Enhanced Layout Component - Phase 4.2 Implementation
 * Main orchestrator with integrated sidebar store, responsive hooks, and advanced animations
 * 
 * Combines Phase 4.1 CSS Grid foundation with Phase 4.2 sidebar integration,
 * keyboard navigation, touch gestures, and performance optimization
 */

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { Header } from "./Header";
import { SidebarComponent } from "./SidebarComponent";
import { MobileHeader } from "@/components/ui/sidebar-controls";
import { SidebarProvider } from "@/components/ui/sidebar";

// Phase 4.2 Imports
import { useSidebarStore } from "@/stores/sidebarStore";
import { 
  useResponsiveBreakpoint, 
  useSidebarCSSProperties, 
  useSidebarKeyboard, 
  useSidebarPerformance, 
  useSidebarTouchGestures 
} from "@/hooks/useResponsiveBreakpoint";

// Legacy Phase 4.1 hook for transition compatibility
import { useResponsiveLayout, useLayoutCSSProperties } from "@/hooks/useResponsiveLayout";

// Import enhanced grid system and animation styles
import "@/styles/layout-grid.css";
import "@/styles/responsive-containers.css";
import "@/styles/sidebar-animations.css";

// Enhanced User type with role-based access
interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

interface LayoutProps {
  children?: React.ReactNode;
}

// Memoized Layout component for performance optimization
export const Layout = React.memo<LayoutProps>(({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const { theme } = useTheme();
  const navigate = useNavigate();
  
  // Phase 4.2: Enhanced sidebar store integration
  const {
    isOpen,
    isCollapsed,
    isMobile,
    toggleSidebar
  } = useSidebarStore();
  
  // Phase 4.2: Comprehensive hook integration
  useResponsiveBreakpoint();
  useSidebarCSSProperties();
  useSidebarKeyboard();
  useSidebarPerformance();
  useSidebarTouchGestures();
  
  // Legacy Phase 4.1: Responsive layout calculations (for compatibility)
  const layoutState = useResponsiveLayout(isOpen);
  const cssProperties = useLayoutCSSProperties(layoutState);

  // Load user data (simulated for now)
  useEffect(() => {
    // TODO: Replace with actual user authentication
    setUser({
      id: "1",
      full_name: "OpenConsole User", 
      email: "user@openconsole.dev",
      role: "admin"
    });
  }, []);

  // Memoized logout handler
  const handleLogout = useCallback(() => {
    // TODO: Implement actual logout logic
    navigate("/");
  }, [navigate]);

  return (
    <>
      {/* Phase 4.2: Enhanced Mobile Header */}
      <MobileHeader title="OpenConsole" showKeyboardHints={true}>
        {/* Add any mobile header actions here */}
      </MobileHeader>

      <SidebarProvider 
        open={isOpen} 
        onOpenChange={toggleSidebar}
        className={theme === 'dark' ? 'dark' : ''}
      >
        {/* Phase 4.1/4.2: Enhanced CSS Grid Layout Container */}
        <div 
          className="layout-container"
          style={{
            ...cssProperties,
            '--sidebar-width': isMobile 
              ? '0px' 
              : isCollapsed 
                ? '60px' 
                : window.innerWidth >= 1366 
                  ? '320px'  // Wide desktop
                  : '280px', // Standard desktop
            '--header-height': isMobile ? 'var(--header-height-mobile)' : 'var(--header-height-desktop)',
            '--theme-background': theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 98%)',
            '--theme-foreground': theme === 'dark' ? 'hsl(210, 40%, 98%)' : 'hsl(222.2, 84%, 4.9%)',
            '--theme-card': theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 100%)',
            '--theme-muted': theme === 'dark' ? 'hsl(217.2, 32.6%, 17.5%)' : 'hsl(210, 40%, 96%)',
            '--theme-border': theme === 'dark' ? 'hsl(217.2, 32.6%, 17.5%)' : 'hsl(214.3, 31.8%, 91.4%)'
          } as React.CSSProperties}
        >
          
          {/* Header - Grid Area (hidden on mobile since we use MobileHeader) */}
          {!isMobile && (
            <div className="layout-header">
              <Header 
                user={user}
                isOpen={isOpen}
                onToggle={toggleSidebar}
                onLogout={handleLogout}
                resourceCounts={{ aws: 23, gcp: 15, azure: 9 }}
              />
            </div>
          )}

          {/* Sidebar - CSS Grid Area with proper wrapper */}
          <div className={`layout-sidebar ${isOpen ? 'open' : ''}`}>
            <SidebarComponent 
              user={user}
              onLogout={handleLogout}
            />
          </div>

          {/* Main Content - Grid Area with responsive margins */}
          <div className="layout-main">
            <main className="page-container scrollable-content">
              <div className="container-responsive">
                {children || <Outlet />}
              </div>
            </main>
          </div>
          
          {/* Desktop Sidebar Toggle - Always Visible */}
          {!isMobile && (
            <button
              className="sidebar-desktop-toggle"
              onClick={toggleSidebar}
              aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
              title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              <ChevronLeft 
                className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-0' : 'rotate-180'}`}
              />
            </button>
          )}
        </div>
      </SidebarProvider>
    </>
  );
});

// Display name for debugging
Layout.displayName = 'Layout';