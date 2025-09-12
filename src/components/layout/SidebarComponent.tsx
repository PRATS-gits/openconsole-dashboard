/**
 * Sidebar Component - Extracted from EnhancedLayout
 * Professional sidebar with navigation, user info, and role-based access
 * Fixed positioning to prevent header overlap issues
 */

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
  User as UserIcon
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

// Enhanced User type with role-based access
interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

interface SidebarComponentProps {
  user: User | null;
  isMobile: boolean;
  onLogout: () => void;
}

export function SidebarComponent({ user, isMobile, onLogout }: SidebarComponentProps) {
  const location = useLocation();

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
      icon: SettingsIcon,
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

  return (
    <ShadcnSidebar 
      variant="sidebar" 
      collapsible={isMobile ? "offcanvas" : "icon"}
      className="fixed inset-y-0 z-40 w-72 border-r border-border bg-card sidebar-transition"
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
        </div>
      </SidebarFooter>
    </ShadcnSidebar>
  );
}