/**
 * Professional Dashboard Layout Component - Phase 6 Task 2 Implementation
 * OpenConsole Dashboard - Multi-Cloud Management Platform with Duotone Design System
 * 
 * Features:
 * - Professional navbar with Origin UI navigation patterns
 * - Collapsible sidebar with smooth animations
 * - Admin avatar dropdown for admin navigation
 * - Enhanced provider switching interface
 * - Mobile-first responsive design
 * - Duotone icon system integration
 * - Vercel Geist-inspired theme architecture
 */

import React, { useState, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  Search,
  Bell,
  User,
  ChevronDown,
  ChevronRight,
  Settings,
  Cloud,
  Activity,
  BarChart3,
  LayoutDashboard,
  Server,
  Shield,
  Database,
  HardDrive,
  Network,
  Zap,
  DollarSign,
  GitBranch,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  UserCog,
  LogOut,
  CreditCard,
} from "lucide-react";
import {
  cloudProviders,
  navigationItems,
  mockDashboardStats,
} from "@/data/cloud-providers";
import type { CloudProviderType } from "@/types/providers";
import { ThemeProvider } from "@/lib/theme";
import { ThemeToggle } from "../ui/Themetoggle";
import { 
  DuotoneCloudIcon, 
  DuotoneActivityIcon, 
  DuotoneUsersIcon, 
  DuotoneShieldIcon, 
  DuotoneBarChartIcon, 
  DuotoneSettingsIcon,
  renderDuotoneIcon 
} from "@/components/ui/duotone-icons";

export interface DashboardLayoutProps {
  children: ReactNode;
  activeProvider?: CloudProviderType;
  activePage?: string;
  className?: string;
  isAdminMode?: boolean;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeProvider = "aws",
  activePage,
  className,
  isAdminMode,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<CloudProviderType>(activeProvider);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  // Auto-detect active page from URL if not provided
  const [currentPage, setCurrentPage] = useState(activePage || "/");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentPage(window.location.pathname);
    }
  }, []);

  const currentProvider = cloudProviders.find((p) => p.id === selectedProvider);
  const currentStats = mockDashboardStats[selectedProvider];

  // Helper function to check if a page is active
  const isPageActive = (path: string) => {
    return currentPage === path || (path !== "/" && currentPage.startsWith(path));
  };

  // Auto-detect admin mode if not explicitly set
  const detectedAdminMode = isAdminMode || (activePage && activePage.startsWith('/admin'));

  // Admin navigation items
  const adminNavigationItems = [
    {
      id: 'admin-dashboard',
      label: 'Dashboard',
      icon: 'layout-dashboard',
      path: '/admin',
      badge: undefined,
      children: undefined,
    },
    {
      id: 'admin-accounts',
      label: 'User Accounts',
      icon: 'user',
      path: '/admin/accounts',
      badge: undefined,
      children: undefined,
    },
    {
      id: 'admin-roles',
      label: 'Roles & Permissions',
      icon: 'settings',
      path: '/admin/roles',
      badge: undefined,
      children: undefined,
    },
    {
      id: 'admin-security',
      label: 'Security & Audit',
      icon: 'shield',
      path: '/admin/security',
      badge: undefined,
      children: undefined,
    },
    {
      id: 'admin-system',
      label: 'System Settings',
      icon: 'settings',
      path: '/admin/system',
      badge: undefined,
      children: undefined,
    },
  ];

  // Choose navigation items based on mode
  const currentNavigationItems = detectedAdminMode ? adminNavigationItems : navigationItems;
  
  // Filter navigation items to move settings to bottom
  const mainNavigationItems = currentNavigationItems.filter(item => item.id !== 'settings');
  const settingsItem = currentNavigationItems.find(item => item.id === 'settings');

  // Determine if sidebar should show expanded content (either not collapsed or hovered)
  const shouldShowSidebarContent = !sidebarCollapsed || sidebarHovered;

  // Duotone Icon rendering helper - Phase 6 Task 2 Implementation
  const renderIcon = (iconName: string, className: string = "w-4 h-4") => {
    const duotoneIcons = {
      "layout-dashboard": () => <LayoutDashboard className={cn(className, "text-[var(--duotone-primary)]")} />,
      "server": () => <Server className={cn(className, "text-[var(--duotone-primary)]")} />,
      "activity": () => <DuotoneActivityIcon size={16} variant="primary" duotoneStyle="subtle" />,
      "shield": () => <DuotoneShieldIcon size={16} variant="primary" duotoneStyle="subtle" />,
      "bar-chart-3": () => <DuotoneBarChartIcon size={16} variant="primary" duotoneStyle="subtle" />,
      "users": () => <DuotoneUsersIcon size={16} variant="primary" duotoneStyle="subtle" />,
      "settings": () => <DuotoneSettingsIcon size={16} variant="primary" duotoneStyle="subtle" />,
      "zap": () => <Zap className={cn(className, "text-[var(--duotone-primary)]")} />,
      "dollar-sign": () => <DollarSign className={cn(className, "text-[var(--duotone-primary)]")} />,
      "git-branch": () => <GitBranch className={cn(className, "text-[var(--duotone-primary)]")} />,
      "monitor": () => <Monitor className={cn(className, "text-[var(--duotone-primary)]")} />,
      "user": () => <User className={cn(className, "text-[var(--duotone-primary)]")} />,
    };
    
    const IconRenderer = duotoneIcons[iconName as keyof typeof duotoneIcons] || 
                        (() => <Server className={cn(className, "text-[var(--duotone-primary)]")} />);
    return IconRenderer();
  };

  return (
    <ThemeProvider>
      <div className={cn("min-h-screen bg-background", className)}>
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Professional Sidebar with Enhanced Hover Interactions */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 bg-card border-r transition-all duration-300 ease-in-out lg:translate-x-0 group",
            sidebarCollapsed && !sidebarHovered ? "w-16" : "w-64",
            sidebarCollapsed && sidebarHovered && "shadow-xl",
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
          onMouseEnter={() => setSidebarHovered(true)}
          onMouseLeave={() => setSidebarHovered(false)}
        >
          <div className="flex h-full flex-col">
            {/* Logo and Brand */}
            <div className="border-b">
              <a
                href={detectedAdminMode ? "/" : "/"}
                className={cn(
                  "flex items-center gap-3 p-6 transition-all duration-300 hover:bg-accent/50 group",
                  !shouldShowSidebarContent && "justify-center p-4"
                )}
              >
                <div className="w-8 h-8 bg-[var(--duotone-primary)] rounded-lg flex items-center justify-center transition-all duration-150 group-hover:scale-110 group-hover:bg-[var(--duotone-primary-hover)]">
                  <DuotoneCloudIcon size={20} variant="secondary" duotoneStyle="contrast" />
                </div>
                {shouldShowSidebarContent && (
                  <div className="transition-all duration-300 overflow-hidden">
                    <h1 className="text-lg font-bold text-[var(--duotone-primary)] group-hover:text-[var(--duotone-primary-hover)] transition-colors">
                      OpenConsole
                    </h1>
                    <p className="text-xs text-[var(--duotone-secondary)] group-hover:opacity-80 transition-opacity">
                      {detectedAdminMode ? "Admin Panel" : "Multi-Cloud Dashboard"}
                    </p>
                  </div>
                )}
              </a>
            </div>

            {/* Cloud Provider Selection */}
            {shouldShowSidebarContent && !detectedAdminMode && (
              <div className="p-4 border-b">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Cloud Provider
                  </label>
                  <div className="space-y-1">
                    {cloudProviders.map((provider) => (
                      <button
                        key={provider.id}
                        onClick={() => setSelectedProvider(provider.id)}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group",
                          selectedProvider === provider.id
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:scale-[1.02]"
                        )}
                      >
                        <div
                          className={cn(
                            "w-6 h-6 rounded flex items-center justify-center transition-all duration-150 group-hover:scale-110",
                            `bg-[var(--duotone-secondary)] duotone-provider-${provider.id}`
                          )}
                        >
                          <span className="text-[var(--duotone-background)] text-xs font-bold">
                            {provider.name.toUpperCase().slice(0, 2)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {provider.displayName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {provider.region}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "w-2 h-2 rounded-full transition-all duration-150 group-hover:scale-125",
                            provider.status === "online"
                              ? "bg-[var(--chart-4)] shadow-sm"
                              : "bg-[var(--destructive)] shadow-sm"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-1">
                {mainNavigationItems.map((item) => (
                  <div key={item.id}>
                    {item.children ? (
                      <Collapsible
                        open={resourcesExpanded}
                        onOpenChange={setResourcesExpanded}
                      >
                        <CollapsibleTrigger asChild>
                          <button
                            className={cn(
                              "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group",
                              isPageActive(item.path)
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:scale-[1.02]",
                              !shouldShowSidebarContent && "justify-center"
                            )}
                          >
                            <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-110">
                              {renderIcon(item.icon)}
                            </div>
                            {shouldShowSidebarContent && (
                              <>
                                <span className="flex-1 text-sm font-medium">
                                  {item.label}
                                </span>
                                <ChevronRight
                                  className={cn(
                                    "w-4 h-4 transition-transform duration-200",
                                    resourcesExpanded && "rotate-90"
                                  )}
                                />
                              </>
                            )}
                          </button>
                        </CollapsibleTrigger>
                        {shouldShowSidebarContent && (
                          <CollapsibleContent className="ml-8 mt-1 space-y-1">
                            {item.children.map((child) => (
                              <a
                                key={child.id}
                                href={child.path}
                                className={cn(
                                  "w-full flex items-center gap-2 p-2 rounded text-left text-sm transition-all duration-200 hover:scale-[1.02]",
                                  isPageActive(child.path)
                                    ? "bg-accent text-accent-foreground font-medium"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                              >
                                <span>{child.label}</span>
                              </a>
                            ))}
                          </CollapsibleContent>
                        )}
                      </Collapsible>
                    ) : (
                      <a
                        href={item.path}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group",
                          isPageActive(item.path)
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:scale-[1.02]",
                          !shouldShowSidebarContent && "justify-center"
                        )}
                      >
                        <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-110">
                          {renderIcon(item.icon)}
                        </div>
                        {shouldShowSidebarContent && (
                          <span className="flex-1 text-sm font-medium">
                            {item.label}
                          </span>
                        )}
                        {item.badge && shouldShowSidebarContent && (
                          <span className="bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full transition-transform group-hover:scale-110 animate-pulse">
                            {item.badge}
                          </span>
                        )}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </nav>

            {/* Settings at Bottom */}
            {settingsItem && (
              <div className="p-4 border-t">
                <a
                  href={settingsItem.path}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group",
                    isPageActive(settingsItem.path)
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:scale-[1.02]",
                    !shouldShowSidebarContent && "justify-center"
                  )}
                >
                  <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-110">
                    {renderIcon(settingsItem.icon)}
                  </div>
                  {shouldShowSidebarContent && (
                    <span className="flex-1 text-sm font-medium">
                      {settingsItem.label}
                    </span>
                  )}
                </a>
              </div>
            )}
          </div>
        </aside>

        {/* Main content area with improved responsiveness */}
        <div className={cn(
          "dashboard-main transition-all duration-300", 
          sidebarCollapsed && !sidebarHovered ? "lg:ml-16" : "lg:ml-64"
        )}>
          {/* Professional Header/Navbar - Improved Layout */}
          <header className="dashboard-header flex items-center gap-4 px-6">
            {/* Left Side - Mobile Menu, Collapse Button, and Search */}
            <div className="flex items-center gap-4 flex-1">
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>

              {/* Desktop Sidebar Collapse Button - Moved to Navbar */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden lg:flex"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-5 w-5" />
                ) : (
                  <PanelLeftClose className="h-5 w-5" />
                )}
                <span className="sr-only">Toggle sidebar</span>
              </Button>

              {/* Enhanced Search bar - Repositioned with better spacing */}
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search resources, services, documentation..."
                  className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2 text-sm ring-offset-background transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:border-ring/50"
                />
              </div>
            </div>

            {/* Right Side - Notifications, Admin Avatar, Theme Toggle */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                  {currentStats.alerts}
                </span>
                <span className="sr-only">Notifications</span>
              </Button>

              {/* Professional Admin Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 px-3 h-10">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/admin-avatar.png" alt="Admin" />
                      <AvatarFallback className="bg-[var(--duotone-primary)] text-[var(--duotone-background)]">
                        AD
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-[var(--duotone-primary)]">Admin User</p>
                      <p className="text-xs text-[var(--duotone-secondary)]">admin@openconsole.dev</p>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/admin" className="flex items-center gap-2 cursor-pointer">
                      <UserCog className="w-4 h-4" />
                      Admin Dashboard
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/admin/accounts" className="flex items-center gap-2 cursor-pointer">
                      <User className="w-4 h-4" />
                      User Management
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/admin/billing" className="flex items-center gap-2 cursor-pointer">
                      <CreditCard className="w-4 h-4" />
                      Billing & Plans
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <ThemeToggle />
            </div>
          </header>

          {/* Page content */}
          <main className="dashboard-content page-transition">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default DashboardLayout;
