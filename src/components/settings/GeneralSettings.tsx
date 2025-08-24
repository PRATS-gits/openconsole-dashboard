import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ThemeSwitcher } from '@/components/ui/kibo-ui/theme-switcher';
import { ColorSchemeSwitcher } from '@/components/ui/color-scheme-switcher';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Info, RefreshCw, Save, RotateCcw } from 'lucide-react';
import { cloudProviders } from '@/data/cloud-providers';
import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

interface GeneralSettingsProps {
  onSave?: (settings: any) => void;
}

export default function GeneralSettings({ onSave }: GeneralSettingsProps) {
  // Use global theme context for synchronization
  const { theme, setTheme } = useTheme();
  const [defaultDashboard, setDefaultDashboard] = useState('overview');
  const [timezone, setTimezone] = useState('America/New_York');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [quickStats, setQuickStats] = useState(true);
  const [costEstimates, setCostEstimates] = useState(false);
  const [keyboardShortcuts, setKeyboardShortcuts] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState('aws');
  const [hasChanges, setHasChanges] = useState(false);

  const handleSave = () => {
    const settings = {
      theme,
      defaultDashboard,
      timezone,
      autoRefresh,
      quickStats,
      costEstimates,
      keyboardShortcuts,
      selectedProvider
    };
    
    onSave?.(settings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setTheme('light');
    setDefaultDashboard('overview');
    setTimezone('America/New_York');
    setAutoRefresh(true);
    setQuickStats(true);
    setCostEstimates(false);
    setKeyboardShortcuts(true);
    setSelectedProvider('aws');
    setHasChanges(false);
  };

  const dashboardOptions = [
    { value: 'overview', label: 'Overview Dashboard', description: 'General cloud resources overview' },
    { value: 'resources', label: 'Resources', description: 'Detailed resource management view' },
    { value: 'monitoring', label: 'Monitoring', description: 'Real-time monitoring and analytics' },
    { value: 'costs', label: 'Cost Analysis', description: 'Cost optimization and budget tracking' },
    { value: 'workflows', label: 'Workflows', description: 'Automation and CI/CD pipelines' },
    { value: 'security', label: 'Security', description: 'Security posture and compliance' }
  ];

  const timezones = [
    { value: 'UTC', label: 'UTC', description: 'Coordinated Universal Time' },
    { value: 'America/New_York', label: 'Eastern Time (ET)', description: 'UTC-5/-4' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)', description: 'UTC-8/-7' },
    { value: 'Europe/London', label: 'London (GMT)', description: 'UTC+0/+1' },
    { value: 'Europe/Paris', label: 'Central European Time', description: 'UTC+1/+2' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)', description: 'UTC+9' },
    { value: 'Asia/Shanghai', label: 'Shanghai (CST)', description: 'UTC+8' },
    { value: 'Australia/Sydney', label: 'Sydney (AEST)', description: 'UTC+10/+11' }
  ];

  return (
    <div className="space-y-6">
      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Theme & Appearance
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <Info className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="start">
                <div className="space-y-2">
                  <h4 className="font-medium">Theme Settings</h4>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred theme appearance. System theme will automatically 
                    switch between light and dark based on your device settings.
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          </CardTitle>
          <CardDescription>
            Customize the visual appearance of your OpenConsole dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Theme Mode</Label>
            <ThemeSwitcher
              value={theme}
              onChange={setTheme}
              className="w-fit"
            />
            <p className="text-sm text-muted-foreground">
              Current theme: <Badge variant="outline" className="ml-1">{theme}</Badge>
            </p>
          </div>

          <Separator />

          {/* Tweakcn Color Scheme System */}
          <div className="space-y-3">
            <ColorSchemeSwitcher />
          </div>

          <Separator />

          {/* Provider Typography Settings */}
          <div className="space-y-3">
            <Label>Typography Settings</Label>
            <p className="text-sm text-muted-foreground">
              Typography automatically adapts based on selected cloud provider (AWS Ember, Google Sans, Segoe UI)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size</Label>
                <Select defaultValue="medium">
                  <SelectTrigger>
                    <SelectValue placeholder="Select font size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="line-height">Line Height</Label>
                <Select defaultValue="normal">
                  <SelectTrigger>
                    <SelectValue placeholder="Select line height" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tight">Tight</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="relaxed">Relaxed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Provider Theme Preview */}
          <div className="space-y-3">
            <Label>Provider Theme Colors</Label>
            <div className="grid grid-cols-3 gap-3">
              {cloudProviders.map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => {
                    setSelectedProvider(provider.id);
                    setHasChanges(true);
                  }}
                  className={cn(
                    "flex items-center gap-2 p-3 rounded-lg border bg-card transition-all duration-200 hover:scale-[1.02] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    selectedProvider === provider.id
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 transition-all duration-200",
                      selectedProvider === provider.id
                        ? "border-primary scale-110 shadow-md"
                        : "border-muted-foreground/30"
                    )}
                    style={{ backgroundColor: provider.color }}
                  />
                  <span className={cn(
                    "text-sm font-medium transition-colors",
                    selectedProvider === provider.id
                      ? "text-primary"
                      : "text-foreground"
                  )}>
                    {provider.displayName}
                  </span>
                  {selectedProvider === provider.id && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      Active
                    </Badge>
                  )}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Click to select your preferred provider theme. Colors automatically adapt based on your selection.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Dashboard Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Preferences</CardTitle>
          <CardDescription>
            Configure your default dashboard and display options
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="defaultDashboard">Default Dashboard</Label>
              <Select value={defaultDashboard} onValueChange={setDefaultDashboard}>
                <SelectTrigger id="defaultDashboard">
                  <SelectValue placeholder="Select default dashboard" />
                </SelectTrigger>
                <SelectContent>
                  {dashboardOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex flex-col">
                        <span>{option.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {option.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="timezone">Timezone</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger id="timezone">
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map((tz) => (
                    <SelectItem key={tz.value} value={tz.value}>
                      <div className="flex flex-col">
                        <span>{tz.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {tz.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Display Options */}
          <div className="space-y-4">
            <Label>Display Options</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quickStats}
                  onChange={(e) => setQuickStats(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium">Show quick stats</span>
                  <p className="text-xs text-muted-foreground">
                    Display resource statistics on overview page
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium">Auto-refresh data</span>
                  <p className="text-xs text-muted-foreground">
                    Refresh dashboard data every 30 seconds
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={costEstimates}
                  onChange={(e) => setCostEstimates(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium">Show cost estimates</span>
                  <p className="text-xs text-muted-foreground">
                    Display estimated costs on resource pages
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keyboardShortcuts}
                  onChange={(e) => setKeyboardShortcuts(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium">Keyboard shortcuts</span>
                  <p className="text-xs text-muted-foreground">
                    Enable keyboard navigation and shortcuts
                  </p>
                </div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-refresh Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Data Refresh Settings
          </CardTitle>
          <CardDescription>
            Configure how frequently dashboard data is updated
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="text-sm font-medium mb-1">Real-time Data</div>
              <div className="text-xs text-muted-foreground mb-2">
                Live updates via WebSocket
              </div>
              <Badge variant="outline" className="text-xs">
                Monitoring & Alerts
              </Badge>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="text-sm font-medium mb-1">30 Second Refresh</div>
              <div className="text-xs text-muted-foreground mb-2">
                Automatic data polling
              </div>
              <Badge variant="outline" className="text-xs">
                Resource Status
              </Badge>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="text-sm font-medium mb-1">Manual Refresh</div>
              <div className="text-xs text-muted-foreground mb-2">
                Update only when requested
              </div>
              <Badge variant="outline" className="text-xs">
                Cost Data
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced UI Settings */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Advanced UI Settings</CardTitle>
          <CardDescription>
            Configure advanced interface behavior and visual preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="animation-speed">Animation Speed</Label>
              <Select defaultValue="normal">
                <SelectTrigger>
                  <SelectValue placeholder="Select animation speed" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slow">Slow</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="fast">Fast</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sidebar-behavior">Sidebar Behavior</Label>
              <Select defaultValue="auto">
                <SelectTrigger>
                  <SelectValue placeholder="Select sidebar behavior" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto Collapse</SelectItem>
                  <SelectItem value="persistent">Always Visible</SelectItem>
                  <SelectItem value="hidden">Always Hidden</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-xs">
              Duotone Design System Active
            </Badge>
            <Badge variant="outline" className="text-xs">
              Hardware Acceleration Enabled
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-4">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
        <Button variant="outline" onClick={handleReset} className="flex items-center gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset to Defaults
        </Button>
        {hasChanges && (
          <Badge variant="secondary" className="ml-auto">
            Unsaved changes
          </Badge>
        )}
      </div>
    </div>
  );
}
