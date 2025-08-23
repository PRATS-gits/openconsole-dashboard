import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  Search, 
  Download, 
  RefreshCw,
  Activity,
  Lock,
  Unlock,
  UserX,
  Globe,
  Clock,
  Filter,
  TrendingUp,
  TrendingDown,
  Zap,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  ExternalLink,
  FileText
} from 'lucide-react';
import { auditLogs, securityEvents, users } from '@/data/admin-data';
import type { AuditLog, SecurityEvent } from '@/types/admin';

const severityColors = {
  low: 'bg-green-100 text-green-800 border-green-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  critical: 'bg-red-100 text-red-800 border-red-200'
};

const eventTypeColors = {
  'login-attempt': 'bg-blue-100 text-blue-800 border-blue-200',
  'permission-change': 'bg-purple-100 text-purple-800 border-purple-200',
  'suspicious-activity': 'bg-red-100 text-red-800 border-red-200',
  'data-access': 'bg-green-100 text-green-800 border-green-200',
  'system-change': 'bg-orange-100 text-orange-800 border-orange-200'
};

export default function SecurityAuditPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedEventType, setSelectedEventType] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('overview');

  // Filter security events
  const filteredSecurityEvents = securityEvents.filter(event => {
    const userEmail = users.find(u => u.id === event.userId)?.email || 'Unknown';
    const matchesSearch = 
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.ipAddress.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSeverity = selectedSeverity === 'all' || event.severity === selectedSeverity;
    const matchesType = selectedEventType === 'all' || event.type === selectedEventType;
    
    return matchesSearch && matchesSeverity && matchesType;
  });

  // Filter audit logs  
  const filteredAuditLogs = auditLogs.filter(log =>
    log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.resource.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Security metrics
  const securityMetrics = {
    failedLogins: securityEvents.filter(e => e.type === 'login-attempt' && !e.resolved).length,
    suspiciousActivities: securityEvents.filter(e => e.type === 'suspicious-activity').length,
    securityScore: 87,
    lastScan: '2 hours ago',
    openIncidents: securityEvents.filter(e => !e.resolved).length,
    resolvedToday: securityEvents.filter(e => e.resolved && new Date(e.timestamp).toDateString() === new Date().toDateString()).length
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <Shield className="h-8 w-8" />
          Security & Audit
        </h1>
        <p className="text-muted-foreground">
          Monitor security events, audit logs, and system compliance
        </p>
      </div>

      <div className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Security Overview</TabsTrigger>
            <TabsTrigger value="events">Security Events</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Security Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Security Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="text-2xl font-bold text-green-600">{securityMetrics.securityScore}%</div>
                      <div className="text-xs text-muted-foreground">Security Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <div>
                      <div className="text-2xl font-bold text-red-600">{securityMetrics.openIncidents}</div>
                      <div className="text-xs text-muted-foreground">Open Incidents</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <UserX className="h-5 w-5 text-orange-600" />
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{securityMetrics.failedLogins}</div>
                      <div className="text-xs text-muted-foreground">Failed Logins (24h)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{securityMetrics.resolvedToday}</div>
                      <div className="text-xs text-muted-foreground">Resolved Today</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Security Health */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Security Health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Password Policies</span>
                      <div className="flex items-center gap-2">
                        <Progress value={95} className="w-20" />
                        <Badge variant="default">95%</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Access Controls</span>
                      <div className="flex items-center gap-2">
                        <Progress value={88} className="w-20" />
                        <Badge variant="default">88%</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Encryption</span>
                      <div className="flex items-center gap-2">
                        <Progress value={100} className="w-20" />
                        <Badge variant="default">100%</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Audit Coverage</span>
                      <div className="flex items-center gap-2">
                        <Progress value={92} className="w-20" />
                        <Badge variant="default">92%</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Vulnerability Scanning</span>
                      <div className="flex items-center gap-2">
                        <Progress value={78} className="w-20" />
                        <Badge variant="secondary">78%</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full" variant="outline">
                    Run Security Scan
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Security Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent Security Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {securityEvents.slice(0, 6).map((event) => (
                      <div key={event.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                        <div className={`p-1 rounded ${
                          event.severity === 'critical' ? 'bg-red-100' :
                          event.severity === 'high' ? 'bg-orange-100' :
                          event.severity === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                        }`}>
                          <AlertTriangle className={`h-4 w-4 ${
                            event.severity === 'critical' ? 'text-red-600' :
                            event.severity === 'high' ? 'text-orange-600' :
                            event.severity === 'medium' ? 'text-yellow-600' : 'text-green-600'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{event.description}</div>
                          <div className="text-xs text-muted-foreground">
                            {users.find(u => u.id === event.userId)?.email || 'Unknown'} • {event.ipAddress}
                          </div>
                        </div>
                        <Badge className={severityColors[event.severity as keyof typeof severityColors]}>
                          {event.severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Events
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Security Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Security Events
                    </CardTitle>
                    <CardDescription>
                      Monitor and investigate security incidents and threats
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Export
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Filters */}
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search security events..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <select
                    value={selectedSeverity}
                    onChange={(e) => setSelectedSeverity(e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="all">All Severities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>

                  <select
                    value={selectedEventType}
                    onChange={(e) => setSelectedEventType(e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="all">All Types</option>
                    <option value="login-attempt">Login Attempts</option>
                    <option value="permission-change">Permission Changes</option>
                    <option value="suspicious-activity">Suspicious Activity</option>
                    <option value="data-access">Data Access</option>
                    <option value="system-change">System Changes</option>
                  </select>
                </div>

                {/* Security Events Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Event</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[50px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSecurityEvents.map((event) => (
                        <TableRow key={event.id}>
                          <TableCell>
                            <div className="font-medium">{event.description}</div>
                          </TableCell>
                          <TableCell>
                            <Badge className={eventTypeColors[event.type as keyof typeof eventTypeColors]}>
                              {event.type.replace('-', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={severityColors[event.severity as keyof typeof severityColors]}>
                              {event.severity}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {users.find(u => u.id === event.userId)?.email || 'Unknown'}
                          </TableCell>
                          <TableCell className="font-mono text-sm">{event.ipAddress}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(event.timestamp)}
                          </TableCell>
                          <TableCell>
                            <Badge variant={event.resolved ? 'default' : 'destructive'}>
                              {event.resolved ? 'Resolved' : 'Open'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem className="gap-2">
                                  <Eye className="h-4 w-4" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="gap-2">
                                  <FileText className="h-4 w-4" />
                                  Generate Report
                                </DropdownMenuItem>
                                {!event.resolved && (
                                  <>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="gap-2 text-green-600">
                                      <CheckCircle className="h-4 w-4" />
                                      Mark Resolved
                                    </DropdownMenuItem>
                                  </>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Audit Logs
                    </CardTitle>
                    <CardDescription>
                      Comprehensive audit trail of system activities
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Export Logs
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Filter className="h-4 w-4" />
                      Advanced Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search audit logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Audit Logs Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Action</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Resource</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAuditLogs.slice(0, 20).map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="font-medium">{log.action}</TableCell>
                          <TableCell>{log.userEmail}</TableCell>
                          <TableCell className="font-mono text-sm">{log.resource}</TableCell>
                          <TableCell className="font-mono text-sm">{log.ipAddress}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(log.timestamp)}
                          </TableCell>
                          <TableCell>
                            <Badge variant={log.success ? 'default' : 'destructive'}>
                              {log.success ? 'Success' : 'Failed'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Compliance Dashboard
                </CardTitle>
                <CardDescription>
                  Monitor compliance with security standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-medium">Security Standards</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">SOC 2 Type II</span>
                        <Badge variant="default">Compliant</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">ISO 27001</span>
                        <Badge variant="default">Compliant</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">GDPR</span>
                        <Badge variant="secondary">Partial</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">HIPAA</span>
                        <Badge variant="destructive">Non-Compliant</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium">Policy Adherence</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Password Policy</span>
                        <div className="flex items-center gap-2">
                          <Progress value={95} className="w-16" />
                          <span className="text-sm">95%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Access Reviews</span>
                        <div className="flex items-center gap-2">
                          <Progress value={88} className="w-16" />
                          <span className="text-sm">88%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Data Classification</span>
                        <div className="flex items-center gap-2">
                          <Progress value={72} className="w-16" />
                          <span className="text-sm">72%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Incident Response</span>
                        <div className="flex items-center gap-2">
                          <Progress value={100} className="w-16" />
                          <span className="text-sm">100%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
