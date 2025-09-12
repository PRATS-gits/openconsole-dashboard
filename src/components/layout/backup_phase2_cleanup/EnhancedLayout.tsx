/**
 * Enhanced Layout Component - Phase 4a Implementation
 * Recreating Base44's professional layout architecture with:
 * - Shadcn/UI Sidebar components (SidebarProvider, SidebarContent, etc.)
 * - Dynamic CSS-in-JS theming system like Base44
 * - Role-based navigation filtering
 * - Professional Lina ScrollArea integration
 * - Mobile-responsive SidebarTrigger
 * - User authentication context
 */

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { useTheme } from "@/components/ui/theme-provider";
import { useSidebarState } from "@/hooks/useSidebarState";
import { HamburgerButton } from "@/components/ui/sidebar-controls";
import {
  LayoutDashboard,
  Server,
  Activity,
  Shield,
  Zap,
  DollarSign,
  Settings,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  GitBranch
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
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

// Enhanced User type with role-based access
interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

interface EnhancedLayoutProps {
  children?: React.ReactNode;
}

export function EnhancedLayout({ children }: EnhancedLayoutProps) {
  const [user, setUser] = useState<User | null>(null);
  const { theme, setTheme } = useTheme();
  const location = useLocation();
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

  // Navigation items with role-based access control (matching Base44)
  const navigationItems = [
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
      icon: Settings,
      roles: ["admin"]
    }
  ];

  // Role-based access control
  const userCanAccess = (item: typeof navigationItems[0]) => {
    return !user || item.roles.includes(user.role);
  };

  // Role badge color mapping (matching Base44)
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'viewer': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    navigate("/");
  };

  return (
    <SidebarProvider open={isOpen} onOpenChange={toggle}>
      {/* Dynamic CSS Variables - Base44 Style + Phase 2 Sidebar Animations */}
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
          
          /* Phase 2: Professional sidebar variables */
          --sidebar-width: 280px;
          --sidebar-width-mobile: 0px;
        }
        
        body {
          background-color: ${theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 98%)'};
          color: ${theme === 'dark' ? 'hsl(210, 40%, 98%)' : 'hsl(222.2, 84%, 4.9%)'};
        }
        
        /* Professional sidebar transitions */
        .sidebar-transition {
          transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Content area with proper margin handling */
        .main-content {
          margin-left: ${isOpen && !isMobile ? 'var(--sidebar-width)' : '0'};
          transition: margin-left 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @media (max-width: 1024px) {
          .main-content {
            margin-left: 0 !important;
          }
        }
      `}</style>
      
      <div className={`min-h-screen w-full ${theme === 'dark' ? 'dark' : ''}`}>
        {/* Professional Sidebar - Fixed position for clean separation */}
        <Sidebar 
          variant="sidebar" 
          collapsible={isMobile ? "offcanvas" : "icon"}
          className="fixed inset-y-0 z-50 w-72 border-r border-border bg-card sidebar-transition"
        >
          {/* Sidebar Header - Matching Base44 */}
          <SidebarHeader className="border-b border-border p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-foreground">OpenConsole</h2>
                <p className="text-xs text-muted-foreground">Multi-Cloud Management</p>
              </div>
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
                          className={`rounded-lg mb-1 transition-all duration-200 ${
                            location.pathname === item.url 
                              ? 'bg-primary text-primary-foreground shadow-sm' 
                              : 'hover:bg-muted text-foreground'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-3 py-3">
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </ScrollArea>
          </SidebarContent>

          {/* Sidebar Footer - Matching Base44 */}
          <SidebarFooter className="border-t border-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted">
                  <UserIcon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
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
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Settings className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                    {theme === 'light' ? <Moon className="w-4 h-4 mr-2" /> : <Sun className="w-4 h-4 mr-2" />}
                    Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content Area - Professional Layout */}
        <div className="main-content min-h-screen">
          {/* Professional Top Navbar */}
          <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
            <div className="flex h-16 items-center px-6">
              {/* Left section: Hamburger + Title */}
              <div className="flex items-center gap-4">
                <HamburgerButton 
                  isOpen={isOpen}
                  onClick={toggle}
                  size="md"
                  className="flex-shrink-0"
                />
                
                {/* Professional branding */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-sm">
                    <LayoutDashboard className="w-4 h-4 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-lg font-semibold text-foreground">OpenConsole</h1>
                    <p className="text-xs text-muted-foreground hidden md:block">Multi-Cloud Management</p>
                  </div>
                </div>
              </div>

              {/* Center section: Breadcrumb/Page title (if needed) */}
              <div className="flex-1 flex justify-center">
                {/* This can be used for breadcrumbs or current page title */}
              </div>

              {/* Right section: User controls */}
              <div className="flex items-center gap-2">
                {/* Theme toggle */}
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="w-9 h-9"
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </Button>

                {/* User menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 h-9">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-muted">
                        <UserIcon className="w-3 h-3 text-muted-foreground" />
                      </div>
                      <span className="hidden md:block text-sm font-medium">
                        {user?.full_name || 'User'}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user?.full_name || 'User'}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                      {user?.role && (
                        <Badge className={`text-xs mt-1 ${getRoleBadgeColor(user.role)}`}>
                          {user.role}
                        </Badge>
                      )}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* Main content with proper scrolling */}
          <main className="flex-1">
            <div className="container mx-auto p-6">
              {children || <Outlet />}
            </div>
          </main>
        </div>

        {/* Mobile overlay for sidebar */}
        {isMobile && isOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden" 
            onClick={toggle}
          />
        )}
      </div>
    </SidebarProvider>
  );
}