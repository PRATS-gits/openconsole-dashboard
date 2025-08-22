/**
 * Settings Type Definitions
 * OpenConsole Dashboard - Settings Configuration Types
 */

export interface GeneralSettings {
  theme: 'light' | 'dark' | 'system';
  defaultDashboard: string;
  timezone: string;
  autoRefresh: boolean;
  quickStats: boolean;
  costEstimates: boolean;
  keyboardShortcuts: boolean;
}

export interface CloudProviderAccount {
  id: string;
  name: string;
  provider: 'aws' | 'gcp' | 'azure';
  region: string;
  accountId: string;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  lastSync: Date;
  resources: number;
  monthlySpend: number;
  credentials: {
    accessKey?: string;
    secretKey?: string;
    sessionToken?: string;
    projectId?: string;
    tenantId?: string;
  };
}

export interface CloudProviderSettings {
  accounts: CloudProviderAccount[];
  permissions: {
    read: string[];
    write: string[];
  };
  security: {
    rotateKeys: boolean;
    enableMFA: boolean;
    auditCalls: boolean;
    ipRestrictions: boolean;
  };
}

export interface NotificationChannel {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'slack' | 'webhook' | 'push';
  enabled: boolean;
  config: Record<string, any>;
}

export interface AlertType {
  enabled: boolean;
  channels: string[];
  severity: 'high' | 'medium' | 'low';
  threshold?: number;
}

export interface NotificationSettings {
  channels: NotificationChannel[];
  alertTypes: {
    security: AlertType;
    budget: AlertType;
    resource: AlertType;
    performance: AlertType;
    compliance: AlertType;
    backup: AlertType;
  };
  globalSettings: {
    quietHours: {
      enabled: boolean;
      start: string;
      end: string;
    };
    digestMode: {
      enabled: boolean;
      frequency: 'daily' | 'weekly';
    };
    testMode: {
      enabled: boolean;
    };
  };
}

export interface SecuritySettings {
  authentication: {
    twoFactorEnabled: boolean;
    sessionTimeout: number;
    passwordPolicy: {
      minLength: number;
      requireSpecialChars: boolean;
      requireNumbers: boolean;
      requireUppercase: boolean;
    };
  };
  compliance: {
    gdprEnabled: boolean;
    auditLogging: boolean;
    dataRetention: number;
  };
  access: {
    ipWhitelist: string[];
    apiRateLimit: number;
    allowedDomains: string[];
  };
}

export interface TeamSettings {
  plan: {
    name: string;
    userLimit: number;
    currentUsers: number;
  };
  members: {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'viewer';
    status: 'active' | 'inactive' | 'pending';
    lastLogin: Date;
  }[];
  roles: {
    id: string;
    name: string;
    permissions: string[];
    description: string;
  }[];
}

export interface BillingSettings {
  plan: {
    id: string;
    name: string;
    price: number;
    features: string[];
  };
  paymentMethod: {
    type: 'card' | 'bank' | 'invoice';
    last4?: string;
    expiryDate?: string;
  };
  billing: {
    cycle: 'monthly' | 'yearly';
    nextBilling: Date;
    autoRenew: boolean;
  };
  usage: {
    current: number;
    limit: number;
    overage: number;
  };
}

export interface IntegrationSettings {
  connectedServices: {
    id: string;
    name: string;
    type: string;
    status: 'connected' | 'disconnected' | 'error';
    lastSync: Date;
    config: Record<string, any>;
  }[];
  webhooks: {
    id: string;
    url: string;
    events: string[];
    secret: string;
    enabled: boolean;
  }[];
  apiKeys: {
    id: string;
    name: string;
    key: string;
    permissions: string[];
    lastUsed: Date;
    expiresAt: Date;
  }[];
}

export interface OpenConsoleSettings {
  general: GeneralSettings;
  cloudProviders: CloudProviderSettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  team: TeamSettings;
  billing: BillingSettings;
  integrations: IntegrationSettings;
}

// Settings form validation schemas
export interface SettingsValidation {
  field: string;
  message: string;
  type: 'error' | 'warning' | 'info';
}

// Settings state management
export interface SettingsState {
  currentTab: string;
  searchQuery: string;
  isDirty: boolean;
  isLoading: boolean;
  validationErrors: SettingsValidation[];
  lastSaved: Date | null;
}
