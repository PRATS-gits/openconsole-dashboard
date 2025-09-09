import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Shield, 
  Activity, 
  Clock, 
  Database
} from 'lucide-react';

export default function AdminDashboard() {
  // Mock data for testing
  const mockMetrics = {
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
    }
  };

  const mockActivity = [
    { id: '1', action: 'User login', user: 'admin@example.com', timestamp: '2 min ago', icon: 'Users' },
    { id: '2', action: 'System backup', user: 'system', timestamp: '1 hour ago', icon: 'Database' },
    { id: '3', action: 'Config update', user: 'admin@example.com', timestamp: '3 hours ago', icon: 'Activity' }
  ];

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
        {mockMetrics.keyMetrics.map((metric, index) => {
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
              <Badge variant="destructive">{mockMetrics.security.failedLogins}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Active Sessions</span>
              <Badge variant="default">{mockMetrics.security.activeSessions}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Suspicious Activity</span>
              <Badge variant="secondary">{mockMetrics.security.suspiciousActivity}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Last Security Scan</span>
              <span className="text-sm text-muted-foreground">{mockMetrics.security.lastScan}</span>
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
              {mockActivity.map((activity) => (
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
