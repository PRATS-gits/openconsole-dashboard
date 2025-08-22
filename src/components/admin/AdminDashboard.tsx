import React from 'react';
import AdminLayout from './AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Shield, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Server,
  Database,
  Network,
  Cpu,
  HardDrive,
  Wifi,
  Lock,
  UserCheck,
  UserX,
  Globe,
  Zap
} from 'lucide-react';
import { adminDashboardData } from '@/data/admin-data';

const iconMap = {
  Users, Shield, Activity, AlertTriangle, CheckCircle, Clock, TrendingUp, 
  Server, Database, Network, Cpu, HardDrive, Wifi, Lock, UserCheck, UserX, Globe, Zap
} as const;

export default function AdminDashboard() {
  const { metrics, recentActivity, systemHealth, userActivity } = adminDashboardData;

  return (
    <AdminLayout currentPage="dashboard" title="Admin Dashboard" description="System overview and key metrics">
      <div className="space-y-6">
        {/* Key Metrics Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.keyMetrics.map((metric) => {
            const IconComponent = iconMap[metric.icon as keyof typeof iconMap] || Activity;
            const isPositive = metric.change.startsWith('+');
            const isNegative = metric.change.startsWith('-');
            
            return (
              <Card key={metric.label}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                  <IconComponent className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="flex items-center gap-1 text-xs">
                    <span className={`flex items-center gap-1 ${
                      isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-muted-foreground'
                    }`}>
                      {metric.change}
                    </span>
                    <span className="text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                System Health
              </CardTitle>
              <CardDescription>
                Real-time system performance and health indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {systemHealth.components.map((component) => {
                const IconComponent = iconMap[component.icon as keyof typeof iconMap] || Server;
                return (
                  <div key={component.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <IconComponent className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{component.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={component.health} className="w-20" />
                      <Badge variant={component.health >= 95 ? 'default' : component.health >= 80 ? 'secondary' : 'destructive'}>
                        {component.health}%
                      </Badge>
                    </div>
                  </div>
                );
              })}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Health Score</span>
                  <Badge variant="default" className="text-lg px-3 py-1">
                    {systemHealth.overallHealth}%
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Activity
              </CardTitle>
              <CardDescription>
                Current user sessions and activity patterns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-green-600">{userActivity.activeUsers}</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-blue-600">{userActivity.avgSessionTime}</div>
                  <div className="text-sm text-muted-foreground">Avg Session</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Peak Hours Activity</span>
                  <span className="font-medium">{userActivity.peakHours}</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                {userActivity.regions.map((region) => (
                  <div key={region.name} className="text-center p-2 bg-muted rounded-lg">
                    <div className="font-semibold">{region.count}</div>
                    <div className="text-xs text-muted-foreground">{region.name}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security & Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Security Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Failed Login Attempts</span>
                <Badge variant="destructive">{metrics.security.failedLogins}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Sessions</span>
                <Badge variant="default">{metrics.security.activeSessions}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Suspicious Activity</span>
                <Badge variant="secondary">{metrics.security.suspiciousActivity}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Last Security Scan</span>
                <span className="text-sm text-muted-foreground">{metrics.security.lastScan}</span>
              </div>
              <Button className="w-full mt-4" variant="outline">
                View Security Report
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest system and user activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.slice(0, 6).map((activity) => {
                  const IconComponent = iconMap[activity.icon as keyof typeof iconMap] || Clock;
                  return (
                    <div key={activity.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                      <IconComponent className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{activity.action}</div>
                        <div className="text-xs text-muted-foreground">{activity.user}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{activity.timestamp}</div>
                    </div>
                  );
                })}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activity
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common administrative tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Users className="h-6 w-6" />
                <span>Manage Users</span>
                <span className="text-xs text-muted-foreground">Create, edit, deactivate</span>
              </Button>
              
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Shield className="h-6 w-6" />
                <span>Security Audit</span>
                <span className="text-xs text-muted-foreground">Run security checks</span>
              </Button>
              
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Database className="h-6 w-6" />
                <span>Backup System</span>
                <span className="text-xs text-muted-foreground">Create system backup</span>
              </Button>
              
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Activity className="h-6 w-6" />
                <span>System Reports</span>
                <span className="text-xs text-muted-foreground">Generate reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
