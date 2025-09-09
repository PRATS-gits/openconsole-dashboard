/**
 * Admin Type Definitions
 * OpenConsole Dashboard - Admin Account Management Types
 */

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer' | 'guest';
  status: 'active' | 'inactive' | 'suspended' | 'pending_activation';
  lastLogin: Date | null;
  createdAt: Date;
  updatedAt: Date;
  metadata: {
    department?: string;
    title?: string;
    location?: string;
    phone?: string;
    timezone?: string;
    preferredLanguage?: string;
  };
  permissions: Permission[];
  groups: UserGroup[];
  mfaEnabled: boolean;
  loginAttempts: number;
  lastPasswordChange: Date;
}

export interface Role {
  id: string;
  name: string;
  displayName: string;
  description: string;
  level: number; // 0 = lowest, 100 = highest
  permissions: Permission[];
  isSystem: boolean; // true for built-in roles
  isDefault?: boolean; // true for default role assignment
  isActive?: boolean; // true if role is active
  createdAt: Date;
  updatedAt: Date;
  userCount: number;
}

export interface Permission {
  id: string;
  name: string;
  displayName: string;
  description: string;
  category: 'system' | 'users' | 'cloud' | 'monitoring' | 'billing' | 'security';
  action: 'create' | 'read' | 'update' | 'delete' | 'execute' | 'admin';
  resource: string;
  conditions?: PermissionCondition[];
}

export interface PermissionCondition {
  field: string;
  operator: 'equals' | 'contains' | 'starts_with' | 'in' | 'not_in';
  value: any;
}

export interface UserGroup {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  members: User[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminDashboardMetrics {
  users: {
    total: number;
    active: number;
    inactive: number;
    pending: number;
    newThisWeek: number;
    newThisMonth: number;
  };
  activity: {
    logins24h: number;
    failedLogins24h: number;
    apiCalls24h: number;
    resourcesCreated24h: number;
  };
  security: {
    suspiciousActivities: number;
    mfaEnabled: number;
    passwordExpiring: number;
    vulnerabilities: SecurityVulnerability[];
  };
  system: {
    uptime: number;
    responseTime: number;
    storageUsed: number;
    storageTotal: number;
    cpuUsage: number;
    memoryUsage: number;
  };
  billing: {
    monthlySpend: number;
    budgetUsed: number;
    resourceCosts: ResourceCost[];
    alerts: BillingAlert[];
  };
}

export interface SecurityVulnerability {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  description: string;
  affectedUsers: number;
  detectedAt: Date;
  resolved: boolean;
}

export interface ResourceCost {
  provider: 'aws' | 'gcp' | 'azure';
  service: string;
  cost: number;
  change: number; // percentage change from last period
}

export interface BillingAlert {
  id: string;
  type: 'budget_exceeded' | 'cost_spike' | 'unusual_usage';
  message: string;
  severity: 'info' | 'warning' | 'critical';
  createdAt: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId?: string;
  details: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  timestamp: Date;
  success: boolean;
  errorMessage?: string;
}

export interface SecurityEvent {
  id: string;
  type: 'login_attempt' | 'permission_escalation' | 'data_access' | 'configuration_change' | 'suspicious_activity';
  severity: 'info' | 'warning' | 'critical';
  userId?: string;
  ipAddress: string;
  description: string;
  metadata: Record<string, any>;
  timestamp: Date;
  investigated: boolean;
  resolved: boolean;
}

export interface SessionInfo {
  id: string;
  userId: string;
  ipAddress: string;
  userAgent: string;
  startTime: Date;
  lastActivity: Date;
  isActive: boolean;
  location?: {
    country: string;
    region: string;
    city: string;
  };
}

export interface SystemConfiguration {
  security: {
    passwordPolicy: {
      minLength: number;
      requireUppercase: boolean;
      requireLowercase: boolean;
      requireNumbers: boolean;
      requireSpecialChars: boolean;
      expireDays: number;
      preventReuse: number;
    };
    sessionTimeout: number;
    maxLoginAttempts: number;
    lockoutDuration: number;
    mfaRequired: boolean;
    allowedIPRanges: string[];
    suspiciousActivityThreshold: number;
  };
  backup: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    retentionDays: number;
    lastBackup: Date;
    nextBackup: Date;
  };
  integration: {
    ssoEnabled: boolean;
    ssoProvider?: 'google' | 'microsoft' | 'okta' | 'custom';
    ldapEnabled: boolean;
    ldapConfig?: {
      server: string;
      port: number;
      baseDN: string;
      bindDN: string;
    };
    webhooks: WebhookConfig[];
  };
}

export interface WebhookConfig {
  id: string;
  name: string;
  url: string;
  events: string[];
  secret: string;
  enabled: boolean;
  lastTriggered?: Date;
  successRate: number;
}

export interface AdminNotification {
  id: string;
  type: 'user_created' | 'security_alert' | 'system_update' | 'billing_alert' | 'backup_status';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  read: boolean;
  createdAt: Date;
  actionRequired: boolean;
  actionUrl?: string;
}

// Bulk operation types
export interface BulkUserOperation {
  type: 'activate' | 'deactivate' | 'suspend' | 'delete' | 'change_role' | 'export';
  userIds: string[];
  parameters?: Record<string, any>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  startedAt: Date;
  completedAt?: Date;
  results?: BulkOperationResult[];
}

export interface BulkOperationResult {
  userId: string;
  success: boolean;
  error?: string;
}

// Filter and search types
export interface UserFilter {
  search?: string;
  role?: string[];
  status?: string[];
  department?: string[];
  lastLoginBefore?: Date;
  lastLoginAfter?: Date;
  createdBefore?: Date;
  createdAfter?: Date;
  mfaEnabled?: boolean;
  sortBy?: 'name' | 'email' | 'lastLogin' | 'createdAt' | 'role';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface AdminStats {
  overview: AdminDashboardMetrics;
  trends: {
    userGrowth: { date: Date; count: number }[];
    loginActivity: { date: Date; logins: number; unique: number }[];
    securityEvents: { date: Date; events: number; critical: number }[];
    resourceUsage: { date: Date; cpu: number; memory: number; storage: number }[];
  };
  alerts: AdminNotification[];
}
