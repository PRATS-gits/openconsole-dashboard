/**
 * Header Component - Extracted from EnhancedLayout
 * Professional header with hamburger button, branding, and user controls
 * Fixed z-index layering to prevent sidebar overlap issues
 */

import { useTheme } from "@/components/ui/theme-provider";
import { HamburgerButton } from "@/components/ui/sidebar-controls";
import {
  LayoutDashboard,
  Sun,
  Moon,
  LogOut,
  Settings,
  User as UserIcon
} from "lucide-react";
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

interface HeaderProps {
  user: User | null;
  isOpen: boolean;
  onToggle: () => void;
  onLogout: () => void;
}

export function Header({ user, isOpen, onToggle, onLogout }: HeaderProps) {
  const { theme, setTheme } = useTheme();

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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-16 items-center px-6">
        {/* Left section: Hamburger + Title */}
        <div className="flex items-center gap-4">
          <HamburgerButton 
            isOpen={isOpen}
            onClick={onToggle}
            size="md"
            className="flex-shrink-0 z-50"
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
              <DropdownMenuItem onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
