/**
 * Layout Component - Main orchestrator for Header and Sidebar
 * Phase 4.1: CSS Grid Layout Architecture Implementation
 * Professional responsive layout with proper grid system and z-index layering
 */

import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { useTheme } from "@/components/ui/theme-provider";
import { useSidebarState } from "@/hooks/useSidebarState";
import { useResponsiveLayout, useLayoutCSSProperties } from "@/hooks/useResponsiveLayout";
import { Header } from "./Header";
import { SidebarComponent } from "./SidebarComponent";
import { SidebarProvider } from "@/components/ui/sidebar";

// Import grid system styles
import "@/styles/layout-grid.css";
import "@/styles/responsive-containers.css";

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

export function Layout({ children }: LayoutProps) {
  const [user, setUser] = useState<User | null>(null);
  const { theme } = useTheme();
  const navigate = useNavigate();
  
  // Integrate sidebar state management from Phase 2
  const { isOpen, isMobile, toggle } = useSidebarState();
  
  // Phase 4.1: Responsive layout calculations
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

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    navigate("/");
  };

  return (
    <SidebarProvider 
      open={isOpen} 
      onOpenChange={toggle}
      className={theme === 'dark' ? 'dark' : ''}
    >
      {/* Phase 4.1: CSS Grid Layout Container with dynamic properties */}
      <div 
        className="layout-container"
        style={{
          ...cssProperties,
          '--sidebar-width': isOpen && !isMobile ? '280px' : '0px',
          '--header-height': '64px',
          '--theme-background': theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 98%)',
          '--theme-foreground': theme === 'dark' ? 'hsl(210, 40%, 98%)' : 'hsl(222.2, 84%, 4.9%)',
          '--theme-card': theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 100%)',
          '--theme-muted': theme === 'dark' ? 'hsl(217.2, 32.6%, 17.5%)' : 'hsl(210, 40%, 96%)',
          '--theme-border': theme === 'dark' ? 'hsl(217.2, 32.6%, 17.5%)' : 'hsl(214.3, 31.8%, 91.4%)'
        } as React.CSSProperties}
      >
        
        {/* Header - Grid Area */}
        <div className="layout-header">
          <Header 
            user={user}
            isOpen={isOpen}
            onToggle={toggle}
            onLogout={handleLogout}
            resourceCounts={{ aws: 23, gcp: 15, azure: 9 }}
          />
        </div>

        {/* Sidebar - Grid Area (desktop push-content pattern) */}
        {isOpen && !isMobile && (
          <div className="layout-sidebar">
            <SidebarComponent 
              user={user}
              isMobile={isMobile}
              onLogout={handleLogout}
            />
          </div>
        )}

        {/* Main Content - Grid Area */}
        <div className="layout-main">
          <main className="page-container scrollable-content">
            <div className="container-responsive">
              {children || <Outlet />}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Sidebar - Overlay Pattern */}
      {isMobile && isOpen && (
        <>
          <div 
            className="layout-mobile-backdrop open" 
            onClick={toggle}
          />
          <div className="layout-sidebar open">
            <SidebarComponent 
              user={user}
              isMobile={isMobile}
              onLogout={handleLogout}
            />
          </div>
        </>
      )}
    </SidebarProvider>
  );
}