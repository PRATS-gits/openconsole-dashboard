import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Cloud, 
  Settings, 
  Eye, 
  EyeOff, 
  Plus, 
  Edit2, 
  Trash2, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Info,
  Key,
  Shield
} from 'lucide-react';
import { cloudProviders } from '@/data/cloud-providers';

interface CloudAccount {
  id: string;
  name: string;
  provider: string;
  region: string;
  accountId: string;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  lastSync: Date;
  resources: number;
  monthlySpend: number;
}

interface CloudProviderSettingsProps {
  onSave?: (settings: any) => void;
}

export default function CloudProviderSettings({ onSave }: CloudProviderSettingsProps) {
  const [accounts, setAccounts] = useState<CloudAccount[]>([
    {
      id: 'aws-prod',
      name: 'Production AWS Account',
      provider: 'aws',
      region: 'us-east-1',
      accountId: '123456789012',
      status: 'connected',
      lastSync: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      resources: 45,
      monthlySpend: 2450.75
    },
    {
      id: 'gcp-dev',
      name: 'Development GCP Project',
      provider: 'gcp',
      region: 'us-central1',
      accountId: 'dev-project-123',
      status: 'connected',
      lastSync: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
      resources: 23,
      monthlySpend: 890.25
    },
    {
      id: 'azure-staging',
      name: 'Staging Azure Subscription',
      provider: 'azure',
      region: 'East US',
      accountId: 'subscription-456',
      status: 'error',
      lastSync: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      resources: 12,
      monthlySpend: 456.80
    }
  ]);

  const [showApiKeys, setShowApiKeys] = useState<Record<string, boolean>>({});

  const getStatusIcon = (status: CloudAccount['status']) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'disconnected':
        return <XCircle className="h-4 w-4 text-gray-400" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'syncing':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: CloudAccount['status']) => {
    const variants = {
      connected: { variant: 'default' as const, label: 'Connected', color: 'bg-green-100 text-green-800' },
      disconnected: { variant: 'secondary' as const, label: 'Disconnected', color: 'bg-gray-100 text-gray-800' },
      error: { variant: 'destructive' as const, label: 'Error', color: 'bg-red-100 text-red-800' },
      syncing: { variant: 'outline' as const, label: 'Syncing', color: 'bg-blue-100 text-blue-800' }
    };

    const config = variants[status];
    return (
      <Badge variant={config.variant} className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const getProviderConfig = (providerId: string) => {
    return cloudProviders.find(p => p.id === providerId);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  const toggleApiKeyVisibility = (accountId: string) => {
    setShowApiKeys(prev => ({
      ...prev,
      [accountId]: !prev[accountId]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Connected Accounts Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Connected Cloud Accounts
            <Badge variant="outline" className="ml-auto">
              {accounts.filter(a => a.status === 'connected').length} Active
            </Badge>
          </CardTitle>
          <CardDescription>
            Manage your cloud provider connections and authentication settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {accounts.map((account) => {
            const provider = getProviderConfig(account.provider);
            if (!provider) return null;

            return (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="p-2 rounded-lg" 
                    style={{ backgroundColor: `${provider.color}15` }}
                  >
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: provider.color }}
                    >
                      {provider.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{account.name}</h3>
                      {getStatusIcon(account.status)}
                      {getStatusBadge(account.status)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span className="mr-4">{provider.displayName}</span>
                      <span className="mr-4">Region: {account.region}</span>
                      <span className="mr-4">Resources: {account.resources}</span>
                      <span>Last sync: {formatTimeAgo(account.lastSync)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right mr-4">
                    <div className="text-sm font-medium">
                      ${account.monthlySpend.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Monthly spend
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="gap-1">
                    <Settings className="h-4 w-4" />
                    Configure
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <RefreshCw className="h-4 w-4" />
                    Sync
                  </Button>
                </div>
              </div>
            );
          })}

          <Separator />

          <Button className="w-full flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add New Cloud Account
          </Button>
        </CardContent>
      </Card>

      {/* Authentication Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Authentication & API Keys
          </CardTitle>
          <CardDescription>
            Manage API keys, service accounts, and authentication methods
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {cloudProviders.map((provider) => {
            const account = accounts.find(a => a.provider === provider.id);
            return (
              <div key={provider.id} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded flex items-center justify-center text-sm font-bold text-white"
                    style={{ backgroundColor: provider.color }}
                  >
                    {provider.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-medium">{provider.displayName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {provider.description}
                    </p>
                  </div>
                  {account && (
                    <div className="ml-auto">
                      {getStatusBadge(account.status)}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-11">
                  <div className="space-y-2">
                    <Label htmlFor={`${provider.id}-key`}>API Key / Access Key ID</Label>
                    <div className="relative">
                      <Input
                        id={`${provider.id}-key`}
                        type={showApiKeys[provider.id] ? 'text' : 'password'}
                        placeholder="Enter API key..."
                        value="••••••••••••••••"
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2"
                        onClick={() => toggleApiKeyVisibility(provider.id)}
                      >
                        {showApiKeys[provider.id] ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`${provider.id}-secret`}>Secret Key / Access Token</Label>
                    <div className="relative">
                      <Input
                        id={`${provider.id}-secret`}
                        type="password"
                        placeholder="Enter secret key..."
                        value="••••••••••••••••••••••••••••••••"
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {provider.id === 'aws' && (
                    <div className="space-y-2">
                      <Label htmlFor="aws-session">Session Token (Optional)</Label>
                      <Input
                        id="aws-session"
                        type="password"
                        placeholder="Enter session token..."
                      />
                    </div>
                  )}

                  {provider.id === 'gcp' && (
                    <div className="space-y-2">
                      <Label htmlFor="gcp-project">Project ID</Label>
                      <Input
                        id="gcp-project"
                        placeholder="Enter GCP project ID..."
                        value="dev-project-123"
                      />
                    </div>
                  )}

                  {provider.id === 'azure' && (
                    <div className="space-y-2">
                      <Label htmlFor="azure-tenant">Tenant ID</Label>
                      <Input
                        id="azure-tenant"
                        placeholder="Enter Azure tenant ID..."
                        value="tenant-123-456"
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pl-11">
                  <Button size="sm" variant="outline">
                    Test Connection
                  </Button>
                  <Button size="sm">
                    Save Credentials
                  </Button>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Info className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80" align="start">
                      <div className="space-y-2">
                        <h4 className="font-medium">{provider.displayName} Authentication</h4>
                        <p className="text-sm text-muted-foreground">
                          {provider.id === 'aws' && 'Configure AWS credentials using Access Key ID and Secret Access Key. Session tokens are optional for temporary credentials.'}
                          {provider.id === 'gcp' && 'Use service account JSON key or OAuth 2.0 credentials. Project ID is required for resource management.'}
                          {provider.id === 'azure' && 'Configure using Application (client) ID, Directory (tenant) ID, and client secret from Azure AD.'}
                        </p>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>

                {provider.id !== cloudProviders[cloudProviders.length - 1].id && (
                  <Separator className="mt-6" />
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Permissions & Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Permissions & Security
          </CardTitle>
          <CardDescription>
            Configure access permissions and security settings for cloud accounts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Read Permissions</h4>
              <div className="space-y-2">
                {[
                  'View resources and configuration',
                  'Read billing and cost data',
                  'Access monitoring metrics',
                  'View security compliance status'
                ].map((permission, index) => (
                  <label key={index} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded border-input text-primary focus:ring-ring"
                    />
                    <span className="text-sm">{permission}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Write Permissions</h4>
              <div className="space-y-2">
                {[
                  'Modify resource configurations',
                  'Create and delete resources',
                  'Manage IAM policies',
                  'Execute automation workflows'
                ].map((permission, index) => (
                  <label key={index} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={index === 0}
                      className="rounded border-input text-primary focus:ring-ring"
                    />
                    <span className="text-sm">{permission}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium">Security Options</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium">Rotate API keys automatically</span>
                  <p className="text-xs text-muted-foreground">
                    Rotate credentials every 90 days
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium">Enable MFA verification</span>
                  <p className="text-xs text-muted-foreground">
                    Require MFA for sensitive operations
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium">Audit API calls</span>
                  <p className="text-xs text-muted-foreground">
                    Log all API interactions
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded border-input text-primary focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium">IP restrictions</span>
                  <p className="text-xs text-muted-foreground">
                    Limit access to specific IP ranges
                  </p>
                </div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
