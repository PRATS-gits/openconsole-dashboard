import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Bell, 
  Mail, 
  Smartphone, 
  MessageSquare, 
  Slack, 
  Webhook,
  Info,
  Settings,
  TestTube,
  Volume2,
  VolumeX,
  Clock,
  AlertTriangle,
  CheckCircle,
  Save,
  RotateCcw
} from 'lucide-react';

interface NotificationChannel {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'slack' | 'webhook' | 'push';
  icon: React.ComponentType<any>;
  enabled: boolean;
  config: Record<string, any>;
}

interface NotificationSettingsProps {
  onSave?: (settings: any) => void;
}

export default function NotificationSettings({ onSave }: NotificationSettingsProps) {
  const [channels, setChannels] = useState<NotificationChannel[]>([
    {
      id: 'email',
      name: 'Email Notifications',
      type: 'email',
      icon: Mail,
      enabled: true,
      config: { email: 'admin@company.com', frequency: 'immediate' }
    },
    {
      id: 'slack',
      name: 'Slack Integration',
      type: 'slack',
      icon: Slack,
      enabled: false,
      config: { workspace: '', channel: '#cloud-alerts' }
    },
    {
      id: 'webhook',
      name: 'Webhook Notifications',
      type: 'webhook',
      icon: Webhook,
      enabled: false,
      config: { url: '', secret: '' }
    }
  ]);

  const [alertTypes, setAlertTypes] = useState({
    security: { enabled: true, channels: ['email'], severity: 'high' },
    budget: { enabled: true, channels: ['email', 'slack'], severity: 'medium', threshold: 80 },
    resource: { enabled: true, channels: ['email'], severity: 'medium' },
    performance: { enabled: false, channels: ['slack'], severity: 'low' },
    compliance: { enabled: true, channels: ['email'], severity: 'high' },
    backup: { enabled: false, channels: ['email'], severity: 'low' }
  });

  const [globalSettings, setGlobalSettings] = useState({
    quietHours: { enabled: false, start: '22:00', end: '08:00' },
    digestMode: { enabled: false, frequency: 'weekly' },
    testMode: { enabled: false }
  });

  const getSeverityBadge = (severity: string) => {
    const variants = {
      high: { variant: 'destructive' as const, color: 'bg-red-100 text-red-800' },
      medium: { variant: 'default' as const, color: 'bg-yellow-100 text-yellow-800' },
      low: { variant: 'secondary' as const, color: 'bg-gray-100 text-gray-800' }
    };
    const config = variants[severity as keyof typeof variants];
    return (
      <Badge variant={config.variant} className={config.color}>
        {severity.toUpperCase()}
      </Badge>
    );
  };

  const alertTypeConfig = {
    security: {
      title: 'Security Alerts',
      description: 'Unauthorized access, suspicious activity, compliance violations',
      icon: AlertTriangle,
      examples: ['Failed login attempts', 'Permission changes', 'Security policy violations']
    },
    budget: {
      title: 'Budget & Cost Alerts',
      description: 'Cost threshold breaches, budget overruns, spending anomalies',
      icon: Bell,
      examples: ['Budget threshold reached', 'Unexpected cost spikes', 'Resource overspending']
    },
    resource: {
      title: 'Resource Health',
      description: 'Resource failures, capacity issues, health check failures',
      icon: CheckCircle,
      examples: ['Service downtime', 'High CPU usage', 'Storage capacity warnings']
    },
    performance: {
      title: 'Performance Alerts',
      description: 'Latency issues, throughput degradation, performance metrics',
      icon: TestTube,
      examples: ['High response times', 'Memory leaks', 'Database slow queries']
    },
    compliance: {
      title: 'Compliance Monitoring',
      description: 'Regulatory compliance, audit findings, policy violations',
      icon: Settings,
      examples: ['GDPR violations', 'Audit trail gaps', 'Policy non-compliance']
    },
    backup: {
      title: 'Backup & Recovery',
      description: 'Backup failures, recovery tests, data integrity issues',
      icon: Clock,
      examples: ['Backup job failures', 'Recovery test results', 'Data corruption detected']
    }
  };

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Channels
          </CardTitle>
          <CardDescription>
            Configure how you want to receive alerts and notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div key={channel.id} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${channel.enabled ? 'bg-primary/10' : 'bg-muted'}`}>
                      <Icon className={`h-5 w-5 ${channel.enabled ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <h3 className="font-medium">{channel.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {channel.type} notifications
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={channel.enabled ? 'default' : 'secondary'}>
                      {channel.enabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setChannels(prev => prev.map(c => 
                          c.id === channel.id ? { ...c, enabled: !c.enabled } : c
                        ));
                      }}
                    >
                      {channel.enabled ? 'Disable' : 'Enable'}
                    </Button>
                  </div>
                </div>

                {channel.enabled && (
                  <div className="ml-14 space-y-3 p-4 border rounded-lg bg-muted/30">
                    {channel.type === 'email' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email-address">Email Address</Label>
                          <Input
                            id="email-address"
                            type="email"
                            placeholder="admin@company.com"
                            value={channel.config.email}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email-frequency">Frequency</Label>
                          <Select value={channel.config.frequency}>
                            <SelectTrigger id="email-frequency">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="immediate">Immediate</SelectItem>
                              <SelectItem value="hourly">Hourly Digest</SelectItem>
                              <SelectItem value="daily">Daily Digest</SelectItem>
                              <SelectItem value="weekly">Weekly Summary</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {channel.type === 'slack' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="slack-workspace">Workspace</Label>
                          <Input
                            id="slack-workspace"
                            placeholder="your-workspace.slack.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="slack-channel">Channel</Label>
                          <Input
                            id="slack-channel"
                            placeholder="#cloud-alerts"
                            value={channel.config.channel}
                          />
                        </div>
                      </div>
                    )}

                    {channel.type === 'webhook' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="webhook-url">Webhook URL</Label>
                          <Input
                            id="webhook-url"
                            placeholder="https://your-webhook.com/endpoint"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="webhook-secret">Secret Key</Label>
                          <Input
                            id="webhook-secret"
                            type="password"
                            placeholder="Enter webhook secret"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <TestTube className="h-4 w-4 mr-1" />
                        Test {channel.name}
                      </Button>
                    </div>
                  </div>
                )}

                {channel.id !== channels[channels.length - 1].id && (
                  <Separator className="mt-6" />
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Alert Types Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Alert Types & Severity</CardTitle>
          <CardDescription>
            Configure which alerts you want to receive and their notification channels
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(alertTypes).map(([key, alert]) => {
            const config = alertTypeConfig[key as keyof typeof alertTypeConfig];
            const Icon = config.icon;
            
            return (
              <div key={key} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{config.title}</h3>
                        {getSeverityBadge(alert.severity)}
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <Info className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-80" align="start">
                            <div className="space-y-2">
                              <h4 className="font-medium">{config.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                {config.description}
                              </p>
                              <div className="pt-2">
                                <p className="text-sm font-medium mb-1">Examples:</p>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {config.examples.map((example, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                      <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                                      {example}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <p className="text-sm text-muted-foreground">{config.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={alert.enabled ? 'default' : 'secondary'}>
                      {alert.enabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setAlertTypes(prev => ({
                          ...prev,
                          [key]: { ...prev[key as keyof typeof prev], enabled: !alert.enabled }
                        }));
                      }}
                    >
                      {alert.enabled ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {alert.enabled && (
                  <div className="ml-8 p-4 border rounded-lg bg-muted/30">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Severity Level</Label>
                        <Select 
                          value={alert.severity}
                          onValueChange={(value) => {
                            setAlertTypes(prev => ({
                              ...prev,
                              [key]: { ...prev[key as keyof typeof prev], severity: value }
                            }));
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="high">High Priority</SelectItem>
                            <SelectItem value="medium">Medium Priority</SelectItem>
                            <SelectItem value="low">Low Priority</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Notification Channels</Label>
                        <div className="flex flex-wrap gap-2">
                          {channels.filter(c => c.enabled).map((channel) => (
                            <Badge
                              key={channel.id}
                              variant={alert.channels.includes(channel.id) ? 'default' : 'outline'}
                              className="cursor-pointer"
                              onClick={() => {
                                setAlertTypes(prev => ({
                                  ...prev,
                                  [key]: {
                                    ...prev[key as keyof typeof prev],
                                    channels: alert.channels.includes(channel.id)
                                      ? alert.channels.filter(c => c !== channel.id)
                                      : [...alert.channels, channel.id]
                                  }
                                }));
                              }}
                            >
                              {channel.name}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {key === 'budget' && (
                        <div className="space-y-2">
                          <Label htmlFor={`${key}-threshold`}>Budget Threshold (%)</Label>
                          <Input
                            id={`${key}-threshold`}
                            type="number"
                            min="1"
                            max="100"
                            value={alert.threshold}
                            onChange={(e) => {
                              setAlertTypes(prev => ({
                                ...prev,
                                [key]: { ...prev[key as keyof typeof prev], threshold: parseInt(e.target.value) }
                              }));
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {key !== Object.keys(alertTypes)[Object.keys(alertTypes).length - 1] && (
                  <Separator className="mt-6" />
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Global Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Global Notification Settings
          </CardTitle>
          <CardDescription>
            Configure global preferences for all notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Quiet Hours</h4>
                  <p className="text-sm text-muted-foreground">
                    Suppress non-critical notifications during specified hours
                  </p>
                </div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={globalSettings.quietHours.enabled}
                    onChange={(e) => {
                      setGlobalSettings(prev => ({
                        ...prev,
                        quietHours: { ...prev.quietHours, enabled: e.target.checked }
                      }));
                    }}
                    className="rounded border-input text-primary focus:ring-ring"
                  />
                </label>
              </div>

              {globalSettings.quietHours.enabled && (
                <div className="grid grid-cols-2 gap-3 ml-4">
                  <div className="space-y-2">
                    <Label htmlFor="quiet-start">Start Time</Label>
                    <Input
                      id="quiet-start"
                      type="time"
                      value={globalSettings.quietHours.start}
                      onChange={(e) => {
                        setGlobalSettings(prev => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, start: e.target.value }
                        }));
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quiet-end">End Time</Label>
                    <Input
                      id="quiet-end"
                      type="time"
                      value={globalSettings.quietHours.end}
                      onChange={(e) => {
                        setGlobalSettings(prev => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, end: e.target.value }
                        }));
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Test Mode</h4>
                  <p className="text-sm text-muted-foreground">
                    Enable test notifications for configuration verification
                  </p>
                </div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={globalSettings.testMode.enabled}
                    onChange={(e) => {
                      setGlobalSettings(prev => ({
                        ...prev,
                        testMode: { ...prev.testMode, enabled: e.target.checked }
                      }));
                    }}
                    className="rounded border-input text-primary focus:ring-ring"
                  />
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-4">
        <Button onClick={() => onSave?.({})} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Notification Settings
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset to Defaults
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <TestTube className="h-4 w-4" />
          Send Test Notification
        </Button>
      </div>
    </div>
  );
}
