/**
 * Enhanced Dashboard Layout - Phase 3 Implementation
 * OpenConsole Dashboard Main Layout Component
 * 
 * Features:
 * - Sophisticated sidebar animations with hardware acceleration
 * - Fit-to-window layout optimization for better UX
 * - Fixed sidebar positioning with scrollable content area
 * - Enhanced visual hierarchy and professional spacing
 * - Mobile-responsive design with proper backdrop handling
 * - Duotone icon system integration
 * - Cloud provider switching functionality
 * - Performance-optimized component architecture
 */

import { useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { ContentArea } from "./ContentArea";
import "../../styles/dashboard-layout.css";

interface LayoutProps {
  children: ReactNode;
  currentPath?: string;
}

export default function Layout({ children, currentPath = "/" }: LayoutProps) {
  // Enhanced state management for sidebar
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState("aws");
  const [isMobile, setIsMobile] = useState(false);

  // Responsive behavior management
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sidebar toggle with animation optimization
  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  // Provider selection handler
  const handleProviderChange = useCallback((provider: string) => {
    setSelectedProvider(provider);
    // TODO: Implement provider switching logic
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobile && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobile, sidebarOpen]);

  return (
    <div className="dashboard-container bg-background text-foreground">
      {/* Enhanced Sidebar Component */}
      <Sidebar
        currentPath={currentPath}
        selectedProvider={selectedProvider}
        onProviderChange={handleProviderChange}
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
        isMobile={isMobile}
      />

      {/* Main Content Area - Fit to Window Layout */}
      <div className="dashboard-main">
        <div className={cn(
          "flex flex-col flex-1 transition-all duration-300 ease-out",
          sidebarOpen && !isMobile ? "lg:ml-64" : "lg:ml-16",
          "ml-0" // Mobile always starts with no margin
        )}>
          {/* Enhanced Header Component */}
          <Header
            onMenuToggle={toggleSidebar}
            sidebarOpen={sidebarOpen && !isMobile}
            className="flex-shrink-0"
          />

          {/* Scrollable Content Area */}
          <ContentArea 
            sidebarOpen={sidebarOpen && !isMobile}
            className="dashboard-content"
          >
            {children}
          </ContentArea>
        </div>
      </div>
    </div>
  );
}
