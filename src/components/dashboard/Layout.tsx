/**
 * Dashboard Layout Component
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 */

import React, { useState, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Search,
  Bell,
  User,
  ChevronDown,
  Settings,
  Cloud,
  Activity,
  BarChart3,
  LayoutDashboard,
  Server,
  Shield,
  Zap,
  DollarSign,
  GitBranch,
  Monitor,
} from "lucide-react";
import {
  cloudProviders,
  navigationItems,
  mockDashboardStats,
} from "@/data/cloud-providers";
import type { CloudProviderType } from "@/types/providers";
import { ThemeProvider } from "@/lib/theme";
import { ThemeToggle } from "../ui/Themetoggle";

export interface DashboardLayoutProps {
  children: ReactNode;
  activeProvider?: CloudProviderType;
  activePage?: string;
  className?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeProvider = "aws",
  activePage,
  className,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] =
    useState<CloudProviderType>(activeProvider);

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

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 transform bg-card border-r transition-transform duration-300 ease-in-out lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-full flex-col">
            {/* Logo and Brand */}
            <div className="border-b">
              <a
                href="/"
                className="flex items-center gap-3 p-6 transition-colors hover:bg-accent/50 group"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold group-hover:text-primary transition-colors">OpenConsole</h1>
                  <p className="text-xs text-muted-foreground group-hover:text-muted-foreground/80 transition-colors">
                    Multi-Cloud Dashboard
                  </p>
                </div>
              </a>
            </div>

            {/* Cloud Provider Selection */}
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
                          "w-6 h-6 rounded flex items-center justify-center transition-transform group-hover:scale-110",
                          `bg-gradient-to-r ${provider.gradient}`
                        )}
                      >
                        <span className="text-white text-xs font-bold">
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
                          "w-2 h-2 rounded-full transition-all group-hover:scale-125",
                          provider.status === "online"
                            ? "bg-green-500 group-hover:shadow-green-500/50 group-hover:shadow-lg"
                            : "bg-red-500 group-hover:shadow-red-500/50 group-hover:shadow-lg"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-1">
                {navigationItems.map((item) => (
                  <div key={item.id}>
                    <a
                      href={item.path}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group",
                        isPageActive(item.path)
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:scale-[1.02]"
                      )}
                    >
                      <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-110">
                        {item.icon === "layout-dashboard" && (
                          <LayoutDashboard className="w-4 h-4" />
                        )}
                        {item.icon === "server" && <Server className="w-4 h-4" />}
                        {item.icon === "activity" && (
                          <Activity className="w-4 h-4" />
                        )}
                        {item.icon === "shield" && (
                          <Shield className="w-4 h-4" />
                        )}
                        {item.icon === "zap" && (
                          <Zap className="w-4 h-4" />
                        )}
                        {item.icon === "dollar-sign" && (
                          <DollarSign className="w-4 h-4" />
                        )}
                        {item.icon === "settings" && (
                          <Settings className="w-4 h-4" />
                        )}
                        {item.icon === "git-branch" && (
                          <GitBranch className="w-4 h-4" />
                        )}
                      </div>
                      <span className="flex-1 text-sm font-medium">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full transition-transform group-hover:scale-110 animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </a>
                    {item.children && (
                      <div className="ml-8 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <a
                            key={child.id}
                            href={child.path}
                            className={cn(
                              "w-full flex items-center gap-2 p-2 rounded text-left text-sm transition-colors",
                              isPageActive(child.path)
                                ? "bg-accent text-accent-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            <span>{child.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </nav>

            {/* Provider Stats */}
            <div className="p-4 border-t">
              <div className="bg-accent/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={cn(
                      "w-4 h-4 rounded",
                      `bg-gradient-to-r ${currentProvider?.gradient}`
                    )}
                  />
                  <span className="text-sm font-medium">
                    {currentProvider?.displayName}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-muted-foreground">Resources</p>
                    <p className="font-medium">{currentStats.totalResources}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Cost/Month</p>
                    <p className="font-medium">
                      ${currentStats.monthlyCost.toFixed(0)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content area */}
        <div className="lg:ml-64">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6">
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

            {/* Search bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search resources, services..."
                className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            {/* Header actions */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                  {currentStats.alerts}
                </span>
                <span className="sr-only">Notifications</span>
              </Button>

              {/* User menu */}
              <Button variant="ghost" className="flex items-center gap-2 px-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium">
                  Admin
                </span>
                <ChevronDown className="h-4 w-4" />
              </Button>

              <ThemeToggle/> 
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default DashboardLayout;
