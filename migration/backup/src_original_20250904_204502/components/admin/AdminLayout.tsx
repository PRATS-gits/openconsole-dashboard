import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  LayoutDashboard, 
  Users, 
  Shield, 
  Key, 
  Settings, 
  Bell,
  Search,
  ArrowLeft,
  Activity,
  UserCheck,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage?: string;
  title?: string;
  description?: string;
}

const adminNavigation = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/admin',
    description: 'Overview and system metrics'
  },
  {
    id: 'accounts',
    label: 'User Accounts',
    icon: Users,
    href: '/admin/accounts',
    description: 'Manage users and account settings'
  },
  {
    id: 'roles',
    label: 'Roles & Permissions',
    icon: Key,
    href: '/admin/roles',
    description: 'Configure roles and access control'
  },
  {
    id: 'security',
    label: 'Security & Audit',
    icon: Shield,
    href: '/admin/security',
    description: 'Security monitoring and audit logs'
  },
  {
    id: 'settings',
    label: 'System Settings',
    icon: Settings,
    href: '/admin/settings',
    description: 'System configuration and integration'
  }
];

const quickStats = [
  { 
    label: 'Active Users', 
    value: '27', 
    change: '+3', 
    icon: UserCheck, 
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  { 
    label: 'Failed Logins', 
    value: '3', 
    change: '-2', 
    icon: AlertTriangle, 
    color: 'text-red-600',
    bgColor: 'bg-red-50'
  },
  { 
    label: 'System Health', 
    value: '99.7%', 
    change: '+0.1%', 
    icon: Activity, 
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  }
];

export default function AdminLayout({ children, currentPage = 'dashboard', title, description }: AdminLayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const currentNav = adminNavigation.find(nav => nav.id === currentPage);
  const filteredNavigation = adminNavigation.filter(nav =>
    nav.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nav.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <div className="border-b bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Admin</span>
              <ChevronRight className="h-4 w-4" />
              <span className="font-medium text-foreground">
                {title || currentNav?.label || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4">
            {/* Quick Stats */}
            <div className="hidden lg:flex items-center gap-4">
              {quickStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${stat.bgColor}`}>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Separator orientation="vertical" className="h-6" />

            <Button variant="outline" size="sm" className="gap-2">
              <Bell className="h-4 w-4" />
              Alerts
              <Badge variant="destructive" className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                3
              </Badge>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Admin Sidebar */}
        <div className="w-64 border-r bg-card">
          <div className="p-6">
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search admin..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {filteredNavigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === currentPage;
                  
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted ${
                        isActive 
                          ? 'bg-primary/10 text-primary border-r-2 border-primary' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.label}</div>
                        <div className="text-xs text-muted-foreground">{item.description}</div>
                      </div>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-6">
            {/* Page Header */}
            {(title || description) && (
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  {currentNav?.icon && <currentNav.icon className="h-6 w-6 text-primary" />}
                  <h1 className="text-2xl font-semibold">{title || currentNav?.label}</h1>
                </div>
                {description && (
                  <p className="text-muted-foreground">{description}</p>
                )}
              </div>
            )}

            {/* Page Content */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
