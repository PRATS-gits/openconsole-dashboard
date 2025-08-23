import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Shield, 
  Activity, 
  Clock, 
  Database,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

export default function FullAdminDashboard() {
  // Mock comprehensive data
  const mockData = {
    keyMetrics: [
      { label: 'Total Users', value: '1,234', change: '+12%', icon: 'Users' },
      { label: 'Active Sessions', value: '89', change: '+5%', icon: 'Activity' },
      { label: 'System Health', value: '98%', change: '+1%', icon: 'Shield' },
      { label: 'Uptime', value: '99.9%', change: '0%', icon: 'Clock' }
    ],
    security: {
      failedLogins: 3,
      activeSessions: 89,
      suspiciousActivity: 2,
      lastScan: '2 hours ago'
    },
    systemHealth: {
      overallHealth: 98,
      components: [
        { name: 'API Server', health: 99, icon: 'Server' },
        { name: 'Database', health: 97, icon: 'Database' },
        { name: 'Cache Layer', health: 100, icon: 'Activity' },
        { name: 'File Storage', health: 98, icon: 'Database' },
        { name: 'Network', health: 96, icon: 'Activity' }
      ]
    },
    userActivity: {
      activeUsers: 89,
      avgSessionTime: '28m',
      peakHours: '2:00 PM - 4:00 PM',
      regions: [
        { name: 'NA', count: 45 },
        { name: 'EU', count: 32 },
        { name: 'AP', count: 12 }
      ]
    },
    recentActivity: [
      { id: '1', action: 'User login attempt failed', user: 'unknown@badactor.com', timestamp: '2 min ago' },
      { id: '2', action: 'System backup completed', user: 'system', timestamp: '1 hour ago' },
      { id: '3', action: 'Configuration updated', user: 'admin@example.com', timestamp: '3 hours ago' },
      { id: '4', action: 'New user registered', user: 'newuser@example.com', timestamp: '4 hours ago' },
      { id: '5', action: 'Security scan initiated', user: 'admin@example.com', timestamp: '6 hours ago' },
      { id: '6', action: 'Database maintenance', user: 'system', timestamp: '8 hours ago' }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Admin Page Header */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            System overview, user management, and administrative controls for OpenConsole.
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockData.keyMetrics.map((metric, index) => {
          const isPositive = metric.change.startsWith('+');
          const isNegative = metric.change.startsWith('-');
          
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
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

      {/* System Health and User Activity */}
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
            {mockData.systemHealth.components.map((component, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{component.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: `${component.health}%`}}></div>
                  </div>
                  <Badge variant={component.health >= 95 ? 'default' : component.health >= 80 ? 'secondary' : 'destructive'}>
                    {component.health}%
                  </Badge>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Health Score</span>
                <Badge variant="default" className="text-lg px-3 py-1">
                  {mockData.systemHealth.overallHealth}%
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
                <div className="text-2xl font-bold text-green-600">{mockData.userActivity.activeUsers}</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-600">{mockData.userActivity.avgSessionTime}</div>
                <div className="text-sm text-muted-foreground">Avg Session</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Peak Hours Activity</span>
                <span className="font-medium">{mockData.userActivity.peakHours}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              {mockData.userActivity.regions.map((region, index) => (
                <div key={index} className="text-center p-2 bg-muted rounded-lg">
                  <div className="font-semibold">{region.count}</div>
                  <div className="text-xs text-muted-foreground">{region.name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Status and Recent Activity */}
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
              <Badge variant="destructive">{mockData.security.failedLogins}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Active Sessions</span>
              <Badge variant="default">{mockData.security.activeSessions}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Suspicious Activity</span>
              <Badge variant="secondary">{mockData.security.suspiciousActivity}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Last Security Scan</span>
              <span className="text-sm text-muted-foreground">{mockData.security.lastScan}</span>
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
              Latest admin and system activities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  <div className="p-2 rounded-md bg-blue-50">
                    <Activity className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-muted-foreground">{activity.user}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Activity
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks and system operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button className="h-auto p-4 flex-col gap-2" variant="outline">
              <Users className="h-6 w-6" />
              <span>User Management</span>
              <span className="text-xs text-muted-foreground">Manage user accounts</span>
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
  );
}
