import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { User } from "@/entities/User";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, 
  Server, 
  Activity, 
  Shield, 
  Zap, 
  DollarSign, 
  Settings, 
  Menu,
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
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children, currentPageName }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const location = useLocation();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
      setTheme(userData.theme || 'light');
    } catch (error) {
      console.error("User not authenticated");
    }
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (user) {
      await User.updateMyUserData({ theme: newTheme });
    }
  };

  const handleLogout = async () => {
    await User.logout();
  };

  const navigationItems = [
    {
      title: "Dashboard",
      url: createPageUrl("Dashboard"),
      icon: LayoutDashboard,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Resources", 
      url: createPageUrl("Resources"),
      icon: Server,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Workflows",
      url: createPageUrl("Workflows"),
      icon: GitBranch,
      roles: ["admin", "manager"]
    },
    {
      title: "Monitoring",
      url: createPageUrl("Monitoring"), 
      icon: Activity,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Security",
      url: createPageUrl("Security"),
      icon: Shield,
      roles: ["admin", "manager"]
    },
    {
      title: "Automation",
      url: createPageUrl("Automation"),
      icon: Zap,
      roles: ["admin", "manager"]
    },
    {
      title: "Costs",
      url: createPageUrl("Costs"),
      icon: DollarSign,
      roles: ["admin", "manager", "viewer"]
    },
    {
      title: "Settings",
      url: createPageUrl("Settings"),
      icon: Settings,
      roles: ["admin"]
    }
  ];

  const userCanAccess = (item) => {
    return !user || item.roles.includes(user.role);
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'manager': return 'bg-blue-100 text-blue-800';
      case 'viewer': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --background: ${theme === 'dark' ? '222.2% 84% 4.9%' : '0 0% 100%'};
          --foreground: ${theme === 'dark' ? '210 40% 98%' : '222.2% 84% 4.9%'};
          --card: ${theme === 'dark' ? '222.2% 84% 4.9%' : '0 0% 100%'};
          --card-foreground: ${theme === 'dark' ? '210 40% 98%' : '222.2% 84% 4.9%'};
          --primary: ${theme === 'dark' ? '210 40% 98%' : '222.2% 47.4% 11.2%'};
          --primary-foreground: ${theme === 'dark' ? '222.2% 84% 4.9%' : '210 40% 98%'};
        }
        body {
          background-color: ${theme === 'dark' ? 'hsl(222.2%, 84%, 4.9%)' : '#F9FAFB'};
          color: ${theme === 'dark' ? 'hsl(210, 40%, 98%)' : 'hsl(222.2%, 84%, 4.9%)'};
        }
      `}</style>
      
      <div className={`min-h-screen flex w-full ${theme === 'dark' ? 'dark' : ''}`}>
        <Sidebar className={`border-r ${theme === 'dark' ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
          <SidebarHeader className={`border-b p-6 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>OpenConsole</h2>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Multi-Cloud Management</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className={`text-xs font-medium uppercase tracking-wider px-2 py-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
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
                            ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' 
                            : `hover:bg-gray-50 ${theme === 'dark' ? 'hover:bg-gray-800 text-gray-300' : 'text-gray-700'}`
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
          </SidebarContent>

          <SidebarFooter className={`border-t p-4 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <UserIcon className={`w-4 h-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm truncate ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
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
                  <DropdownMenuItem onClick={toggleTheme}>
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

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className={`border-b px-6 py-4 lg:hidden ${theme === 'dark' ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
            <div className="flex items-center gap-4">
              <SidebarTrigger className={`p-2 rounded-lg transition-colors duration-200 ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`} />
              <h1 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>OpenConsole</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}