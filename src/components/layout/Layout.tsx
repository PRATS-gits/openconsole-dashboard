/**
 * Layout Component - Main orchestrator for Header and Sidebar
 * Professional layout architecture with proper z-index layering
 * Fixed positioning conflicts and responsive behavior
 */

import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { useTheme } from "@/components/ui/theme-provider";
import { useSidebarState } from "@/hooks/useSidebarState";
import { Header } from "./Header";
import { SidebarComponent } from "./SidebarComponent";
import { SidebarProvider } from "@/components/ui/sidebar";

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
      {/* Dynamic CSS Variables + Modern CSS Grid Layout Variables */}
      <style>{`
        :root {
          --background: ${theme === 'dark' ? '222.2 84% 4.9%' : '0 0% 100%'};
          --foreground: ${theme === 'dark' ? '210 40% 98%' : '222.2 84% 4.9%'};
          --card: ${theme === 'dark' ? '222.2 84% 4.9%' : '0 0% 100%'};
          --card-foreground: ${theme === 'dark' ? '210 40% 98%' : '222.2 84% 4.9%'};
          --primary: ${theme === 'dark' ? '210 40% 98%' : '222.2 47.4% 11.2%'};
          --primary-foreground: ${theme === 'dark' ? '222.2 84% 4.9%' : '210 40% 98%'};
          --muted: ${theme === 'dark' ? '217.2 32.6% 17.5%' : '210 40% 96%'};
          --muted-foreground: ${theme === 'dark' ? '215 20.2% 65.1%' : '215.4 16.3% 46.9%'};
          --border: ${theme === 'dark' ? '217.2 32.6% 17.5%' : '214.3 31.8% 91.4%'};
          
          /* Modern CSS Grid Layout Variables */
          --sidebar-width: ${isOpen && !isMobile ? '280px' : '0px'};
          --header-height: 64px;
        }
        
        body {
          background-color: ${theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 98%)'};
          color: ${theme === 'dark' ? 'hsl(210, 40%, 98%)' : 'hsl(222.2, 84%, 4.9%)'};
        }
        
        /* Modern CSS Grid Layout - Prevents Overlap */
        .layout-grid {
          display: grid;
          grid-template-areas: 
            "header header"
            "sidebar main";
          grid-template-columns: var(--sidebar-width) 1fr;
          grid-template-rows: var(--header-height) 1fr;
          height: 100vh;
          overflow: hidden;
          transition: grid-template-columns 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Mobile-first responsive design */
        @media (max-width: 768px) {
          .layout-grid {
            grid-template-areas: 
              "header"
              "main";
            grid-template-columns: 1fr;
          }
        }
        
        .layout-header {
          grid-area: header;
          z-index: 50;
          overflow: hidden;
        }
        
        .layout-sidebar {
          grid-area: sidebar;
          overflow-y: auto;
          overflow-x: hidden;
          position: relative;
        }
        
        .layout-main {
          grid-area: main;
          overflow-y: auto;
          overflow-x: hidden;
          background-color: ${theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 98%)'};
        }
      `}</style>
      
      {/* Modern CSS Grid Layout Container */}
      <div className="layout-grid">
        {/* Header - Grid Area */}
        <div className="layout-header">
          <Header 
            user={user}
            isOpen={isOpen}
            onToggle={toggle}
            onLogout={handleLogout}
            resourceCounts={{ aws: 23, gcp: 15, azure: 9 }} // Mock resource counts - Phase 3: Connect to real data
          />
        </div>

        {/* Sidebar - Grid Area (only on desktop when open) */}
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
          <main className="h-full">
            <div className="container mx-auto p-6 h-full">
              {children || <Outlet />}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Sidebar - Overlay when open */}
      {isMobile && isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-black/50" 
            onClick={toggle}
          />
          <div className="fixed left-0 top-0 h-full w-80 z-50 bg-background border-r">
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