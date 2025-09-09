import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Settings2, Cloud, Bell, Shield, Users, CreditCard, Webhook } from 'lucide-react';
import GeneralSettings from './GeneralSettings';
import CloudProviderSettings from './CloudProviderSettings';
import NotificationSettings from './NotificationSettings';

// Settings categories with icons and descriptions
const settingsCategories = [
  {
    id: 'general',
    label: 'General',
    icon: Settings2,
    description: 'Theme, language, and dashboard preferences'
  },
  {
    id: 'cloud-providers',
    label: 'Cloud Providers',
    icon: Cloud,
    description: 'Manage cloud provider connections and configurations'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    description: 'Configure alerts, emails, and communication preferences'
  },
  {
    id: 'security',
    label: 'Security',
    icon: Shield,
    description: 'Authentication, permissions, and compliance settings'
  },
  {
    id: 'team',
    label: 'Team & Access',
    icon: Users,
    description: 'User management, roles, and access control'
  },
  {
    id: 'billing',
    label: 'Billing',
    icon: CreditCard,
    description: 'Plans, usage, and cost management'
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: Webhook,
    description: 'Third-party services and API connections'
  }
];

interface SettingsLayoutProps {
  children?: React.ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  const [activeTab, setActiveTab] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter categories based on search
  const filteredCategories = settingsCategories.filter(category =>
    category.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-lg text-muted-foreground">
            Configure your OpenConsole dashboard, cloud provider integrations, and preferences.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search settings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 search-enhanced"
          />
        </div>
      </div>

      {/* Settings Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} orientation="horizontal">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Settings Categories</CardTitle>
                <CardDescription>
                  {filteredCategories.length} of {settingsCategories.length} categories
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <TabsList className="grid w-full grid-cols-1 h-auto bg-transparent gap-1 p-2">
                  {filteredCategories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <TabsTrigger
                        key={category.id}
                        value={category.id}
                        className="flex items-start gap-3 p-4 w-full justify-start data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:border-primary/20 rounded-lg border-2 border-transparent transition-all duration-200 hover:bg-muted/50"
                      >
                        <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 text-left min-w-0">
                          <div className="font-medium text-sm truncate">{category.label}</div>
                          <div className="text-xs text-muted-foreground mt-1 leading-tight line-clamp-2 break-words">
                            {category.description}
                          </div>
                        </div>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>
              </CardContent>
            </Card>
          </div>

          {/* Settings Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <TabsContent value="general" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Settings2 className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="text-2xl font-semibold">General Settings</h2>
                    <p className="text-muted-foreground">Theme, language, and dashboard preferences</p>
                  </div>
                </div>
                <GeneralSettings />
              </div>
            </TabsContent>

            <TabsContent value="cloud-providers" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Cloud className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="text-2xl font-semibold">Cloud Providers</h2>
                    <p className="text-muted-foreground">Manage cloud provider connections and configurations</p>
                  </div>
                </div>
                <CloudProviderSettings />
              </div>
            </TabsContent>

            <TabsContent value="notifications" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Bell className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="text-2xl font-semibold">Notifications</h2>
                    <p className="text-muted-foreground">Configure alerts, emails, and communication preferences</p>
                  </div>
                </div>
                <NotificationSettings />
              </div>
            </TabsContent>

            {/* Placeholder sections for other categories */}
            {settingsCategories.filter(cat => !['general', 'cloud-providers', 'notifications'].includes(cat.id)).map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <category.icon className="h-6 w-6 text-primary" />
                    <div>
                      <h2 className="text-2xl font-semibold">{category.label}</h2>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        {category.label} Settings
                        <Badge variant="secondary" className="text-xs">
                          Coming Soon
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        Configure your {category.label.toLowerCase()} preferences and options.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12 text-muted-foreground">
                        <category.icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">
                          {category.label} configuration coming soon
                        </p>
                        <p className="text-sm">
                          This section will contain comprehensive {category.label.toLowerCase()} settings.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </div>
        </div>
      </Tabs>
    </div>
  );
}
