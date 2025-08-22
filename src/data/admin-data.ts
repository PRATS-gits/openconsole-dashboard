/**
 * Admin Mock Data
 * OpenConsole Dashboard - Admin Development Data
 */

import type { 
  User, 
  Role, 
  Permission, 
  AdminDashboardMetrics, 
  AuditLog, 
  SecurityEvent,
  SystemConfiguration,
  AdminNotification,
  SessionInfo
} from '../types/admin';

// Mock Permissions
export const mockPermissions: Permission[] = [
  // System permissions
  { id: 'sys_admin', name: 'system_admin', displayName: 'System Administration', description: 'Full system administration access', category: 'system', action: 'admin', resource: 'system' },
  { id: 'sys_config', name: 'system_config', displayName: 'System Configuration', description: 'Configure system settings', category: 'system', action: 'update', resource: 'configuration' },
  { id: 'sys_backup', name: 'system_backup', displayName: 'Backup Management', description: 'Manage system backups', category: 'system', action: 'execute', resource: 'backup' },
  
  // User permissions
  { id: 'user_create', name: 'user_create', displayName: 'Create Users', description: 'Create new user accounts', category: 'users', action: 'create', resource: 'user' },
  { id: 'user_read', name: 'user_read', displayName: 'View Users', description: 'View user information', category: 'users', action: 'read', resource: 'user' },
  { id: 'user_update', name: 'user_update', displayName: 'Update Users', description: 'Modify user accounts', category: 'users', action: 'update', resource: 'user' },
  { id: 'user_delete', name: 'user_delete', displayName: 'Delete Users', description: 'Delete user accounts', category: 'users', action: 'delete', resource: 'user' },
  
  // Cloud permissions
  { id: 'cloud_view', name: 'cloud_view', displayName: 'View Cloud Resources', description: 'View cloud provider resources', category: 'cloud', action: 'read', resource: 'cloud_resource' },
  { id: 'cloud_manage', name: 'cloud_manage', displayName: 'Manage Cloud Resources', description: 'Create and modify cloud resources', category: 'cloud', action: 'update', resource: 'cloud_resource' },
  { id: 'cloud_deploy', name: 'cloud_deploy', displayName: 'Deploy Resources', description: 'Deploy and manage infrastructure', category: 'cloud', action: 'execute', resource: 'deployment' },
  
  // Monitoring permissions
  { id: 'monitor_view', name: 'monitor_view', displayName: 'View Monitoring', description: 'View monitoring data and alerts', category: 'monitoring', action: 'read', resource: 'monitoring' },
  { id: 'monitor_config', name: 'monitor_config', displayName: 'Configure Monitoring', description: 'Configure monitoring and alerting', category: 'monitoring', action: 'update', resource: 'monitoring_config' },
  
  // Billing permissions
  { id: 'billing_view', name: 'billing_view', displayName: 'View Billing', description: 'View billing and cost information', category: 'billing', action: 'read', resource: 'billing' },
  { id: 'billing_manage', name: 'billing_manage', displayName: 'Manage Billing', description: 'Manage billing and subscriptions', category: 'billing', action: 'update', resource: 'billing' },
  
  // Security permissions
  { id: 'security_audit', name: 'security_audit', displayName: 'Security Audit', description: 'View security logs and audit trails', category: 'security', action: 'read', resource: 'audit_log' },
  { id: 'security_config', name: 'security_config', displayName: 'Security Configuration', description: 'Configure security policies', category: 'security', action: 'update', resource: 'security_policy' }
];

// Mock Roles
export const mockRoles: Role[] = [
  {
    id: 'super_admin',
    name: 'super_admin',
    displayName: 'Super Administrator',
    description: 'Full system access with all permissions',
    level: 100,
    permissions: mockPermissions,
    isSystem: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    userCount: 2
  },
  {
    id: 'admin',
    name: 'admin',
    displayName: 'Administrator',
    description: 'Administrative access with most permissions',
    level: 80,
    permissions: mockPermissions.filter(p => !['sys_admin', 'sys_config'].includes(p.id)),
    isSystem: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    userCount: 5
  },
  {
    id: 'editor',
    name: 'editor',
    displayName: 'Editor',
    description: 'Can manage resources and view data',
    level: 60,
    permissions: mockPermissions.filter(p => ['user_read', 'cloud_view', 'cloud_manage', 'monitor_view', 'billing_view'].includes(p.id)),
    isSystem: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    userCount: 12
  },
  {
    id: 'viewer',
    name: 'viewer',
    displayName: 'Viewer',
    description: 'Read-only access to resources',
    level: 40,
    permissions: mockPermissions.filter(p => p.action === 'read'),
    isSystem: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    userCount: 8
  }
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    role: 'super_admin',
    status: 'active',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
    metadata: {
      department: 'Engineering',
      title: 'CTO',
      location: 'San Francisco, CA',
      phone: '+1 (555) 123-4567',
      timezone: 'America/Los_Angeles',
      preferredLanguage: 'en'
    },
    permissions: mockPermissions,
    groups: [],
    mfaEnabled: true,
    loginAttempts: 0,
    lastPasswordChange: new Date('2024-11-01')
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=32&h=32&fit=crop&crop=face',
    role: 'admin',
    status: 'active',
    lastLogin: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-12-01'),
    metadata: {
      department: 'DevOps',
      title: 'DevOps Manager',
      location: 'New York, NY',
      phone: '+1 (555) 234-5678',
      timezone: 'America/New_York',
      preferredLanguage: 'en'
    },
    permissions: mockPermissions.filter(p => !['sys_admin', 'sys_config'].includes(p.id)),
    groups: [],
    mfaEnabled: true,
    loginAttempts: 0,
    lastPasswordChange: new Date('2024-10-15')
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob.johnson@company.com',
    role: 'editor',
    status: 'active',
    lastLogin: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-11-28'),
    metadata: {
      department: 'Engineering',
      title: 'Senior Developer',
      location: 'Austin, TX',
      timezone: 'America/Chicago',
      preferredLanguage: 'en'
    },
    permissions: mockPermissions.filter(p => ['user_read', 'cloud_view', 'cloud_manage', 'monitor_view', 'billing_view'].includes(p.id)),
    groups: [],
    mfaEnabled: false,
    loginAttempts: 0,
    lastPasswordChange: new Date('2024-09-01')
  },
  {
    id: '4',
    name: 'Alice Wilson',
    email: 'alice.wilson@company.com',
    role: 'viewer',
    status: 'inactive',
    lastLogin: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    createdAt: new Date('2024-04-20'),
    updatedAt: new Date('2024-11-20'),
    metadata: {
      department: 'Finance',
      title: 'Financial Analyst',
      location: 'Seattle, WA',
      timezone: 'America/Los_Angeles',
      preferredLanguage: 'en'
    },
    permissions: mockPermissions.filter(p => p.action === 'read'),
    groups: [],
    mfaEnabled: false,
    loginAttempts: 0,
    lastPasswordChange: new Date('2024-08-15')
  },
  {
    id: '5',
    name: 'Charlie Brown',
    email: 'charlie.brown@company.com',
    role: 'editor',
    status: 'suspended',
    lastLogin: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    createdAt: new Date('2024-05-05'),
    updatedAt: new Date('2024-11-15'),
    metadata: {
      department: 'Security',
      title: 'Security Analyst',
      location: 'Boston, MA',
      timezone: 'America/New_York',
      preferredLanguage: 'en'
    },
    permissions: [],
    groups: [],
    mfaEnabled: true,
    loginAttempts: 5,
    lastPasswordChange: new Date('2024-07-01')
  },
  {
    id: '6',
    name: 'Diana Prince',
    email: 'diana.prince@company.com',
    role: 'admin',
    status: 'pending_activation',
    lastLogin: null,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    metadata: {
      department: 'Operations',
      title: 'Operations Manager',
      location: 'Denver, CO',
      timezone: 'America/Denver',
      preferredLanguage: 'en'
    },
    permissions: [],
    groups: [],
    mfaEnabled: false,
    loginAttempts: 0,
    lastPasswordChange: new Date(Date.now() - 24 * 60 * 60 * 1000)
  }
];

// Mock Dashboard Metrics
export const mockAdminMetrics: AdminDashboardMetrics = {
  users: {
    total: mockUsers.length,
    active: mockUsers.filter(u => u.status === 'active').length,
    inactive: mockUsers.filter(u => u.status === 'inactive').length,
    pending: mockUsers.filter(u => u.status === 'pending_activation').length,
    newThisWeek: 2,
    newThisMonth: 4
  },
  activity: {
    logins24h: 47,
    failedLogins24h: 3,
    apiCalls24h: 2847,
    resourcesCreated24h: 12
  },
  security: {
    suspiciousActivities: 2,
    mfaEnabled: mockUsers.filter(u => u.mfaEnabled).length,
    passwordExpiring: 3,
    vulnerabilities: [
      {
        id: 'vuln1',
        severity: 'medium',
        type: 'Weak Password Policy',
        description: 'Some users have passwords that don\'t meet current security standards',
        affectedUsers: 2,
        detectedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        resolved: false
      }
    ]
  },
  system: {
    uptime: 99.97,
    responseTime: 145,
    storageUsed: 756,
    storageTotal: 1024,
    cpuUsage: 23,
    memoryUsage: 67
  },
  billing: {
    monthlySpend: 3847.56,
    budgetUsed: 76.2,
    resourceCosts: [
      { provider: 'aws', service: 'EC2', cost: 1245.30, change: 5.2 },
      { provider: 'gcp', service: 'Compute Engine', cost: 892.45, change: -2.1 },
      { provider: 'azure', service: 'Virtual Machines', cost: 1709.81, change: 12.4 }
    ],
    alerts: [
      {
        id: 'alert1',
        type: 'budget_exceeded',
        message: 'AWS budget threshold exceeded by 12%',
        severity: 'warning',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      }
    ]
  }
};

// Mock Audit Logs
export const mockAuditLogs: AuditLog[] = [
  {
    id: 'audit1',
    userId: '1',
    userEmail: 'john.doe@company.com',
    action: 'user_created',
    resource: 'user',
    resourceId: '6',
    details: { name: 'Diana Prince', email: 'diana.prince@company.com', role: 'admin' },
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    success: true
  },
  {
    id: 'audit2',
    userId: '2',
    userEmail: 'jane.smith@company.com',
    action: 'user_suspended',
    resource: 'user',
    resourceId: '5',
    details: { reason: 'Multiple failed login attempts', previousStatus: 'active' },
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    success: true
  },
  {
    id: 'audit3',
    userId: '1',
    userEmail: 'john.doe@company.com',
    action: 'system_config_updated',
    resource: 'configuration',
    details: { setting: 'password_policy', changes: { minLength: 12 } },
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    success: true
  }
];

// Mock Security Events
export const mockSecurityEvents: SecurityEvent[] = [
  {
    id: 'sec1',
    type: 'login_attempt',
    severity: 'warning',
    userId: '5',
    ipAddress: '192.168.1.200',
    description: 'Multiple failed login attempts from unusual location',
    metadata: { attempts: 5, location: 'Unknown', userAgent: 'Mozilla/5.0' },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    investigated: false,
    resolved: false
  },
  {
    id: 'sec2',
    type: 'suspicious_activity',
    severity: 'critical',
    ipAddress: '203.0.113.45',
    description: 'Unusual API access pattern detected',
    metadata: { requests: 1000, timespan: '5 minutes', endpoint: '/api/users' },
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    investigated: true,
    resolved: false
  }
];

// Mock Active Sessions
export const mockActiveSessions: SessionInfo[] = [
  {
    id: 'sess1',
    userId: '1',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    lastActivity: new Date(Date.now() - 5 * 60 * 1000),
    isActive: true,
    location: { country: 'United States', region: 'California', city: 'San Francisco' }
  },
  {
    id: 'sess2',
    userId: '2',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    startTime: new Date(Date.now() - 30 * 60 * 1000),
    lastActivity: new Date(Date.now() - 1 * 60 * 1000),
    isActive: true,
    location: { country: 'United States', region: 'New York', city: 'New York' }
  }
];

// Mock System Configuration
export const mockSystemConfig: SystemConfiguration = {
  security: {
    passwordPolicy: {
      minLength: 12,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      expireDays: 90,
      preventReuse: 5
    },
    sessionTimeout: 8 * 60 * 60, // 8 hours
    maxLoginAttempts: 5,
    lockoutDuration: 30 * 60, // 30 minutes
    mfaRequired: false,
    allowedIPRanges: ['192.168.1.0/24', '10.0.0.0/8'],
    suspiciousActivityThreshold: 10
  },
  backup: {
    enabled: true,
    frequency: 'daily',
    retentionDays: 30,
    lastBackup: new Date(Date.now() - 6 * 60 * 60 * 1000),
    nextBackup: new Date(Date.now() + 18 * 60 * 60 * 1000)
  },
  integration: {
    ssoEnabled: false,
    ldapEnabled: false,
    webhooks: [
      {
        id: 'webhook1',
        name: 'User Events',
        url: 'https://company.com/webhooks/users',
        events: ['user_created', 'user_updated', 'user_deleted'],
        secret: 'webhook_secret_123',
        enabled: true,
        lastTriggered: new Date(Date.now() - 24 * 60 * 60 * 1000),
        successRate: 98.5
      }
    ]
  }
};

// Mock Admin Notifications
export const mockAdminNotifications: AdminNotification[] = [
  {
    id: 'notif1',
    type: 'security_alert',
    title: 'Suspicious Login Activity',
    message: 'Multiple failed login attempts detected for user charlie.brown@company.com',
    severity: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    actionRequired: true,
    actionUrl: '/admin/security'
  },
  {
    id: 'notif2',
    type: 'user_created',
    title: 'New User Account',
    message: 'Diana Prince has been added to the system and requires activation',
    severity: 'info',
    read: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    actionRequired: true,
    actionUrl: '/admin/accounts'
  },
  {
    id: 'notif3',
    type: 'billing_alert',
    title: 'Budget Threshold Exceeded',
    message: 'AWS spending has exceeded the monthly budget by 12%',
    severity: 'warning',
    read: true,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    actionRequired: false
  }
];

// Composite dashboard data structure for the AdminDashboard component
export const dashboardData = {
  metrics: {
    keyMetrics: [
      { label: 'Total Users', value: '156', change: '+12', icon: 'Users' },
      { label: 'Active Sessions', value: '89', change: '+8', icon: 'Activity' },
      { label: 'Security Incidents', value: '3', change: '-2', icon: 'Shield' },
      { label: 'System Health', value: '98.7%', change: '+0.3%', icon: 'CheckCircle' }
    ],
    security: {
      failedLogins: 3,
      activeSessions: 89,
      suspiciousActivity: 2,
      lastScan: '2 hours ago'
    }
  },
  recentActivity: mockAuditLogs.slice(0, 10).map(log => ({
    id: log.id,
    action: log.action,
    user: log.userEmail,
    timestamp: new Date(log.timestamp).toLocaleString(),
    icon: 'Activity'
  })),
  systemHealth: {
    overallHealth: 98,
    components: [
      { name: 'API Server', health: 99, icon: 'Server' },
      { name: 'Database', health: 97, icon: 'Database' },
      { name: 'Cache Layer', health: 100, icon: 'Zap' },
      { name: 'File Storage', health: 98, icon: 'HardDrive' },
      { name: 'Network', health: 96, icon: 'Network' }
    ]
  },
  userActivity: {
    activeUsers: 89,
    avgSessionTime: '28m',
    peakHours: '2:00 PM - 4:00 PM',
    regions: [
      { name: 'US', count: 45 },
      { name: 'EU', count: 32 },
      { name: 'APAC', count: 12 }
    ]
  }
};

// Export all data
export {
  mockUsers as users,
  mockRoles as roles,
  mockPermissions as permissions,
  dashboardData as adminDashboardData,
  mockAuditLogs as auditLogs,
  mockSecurityEvents as securityEvents,
  mockAdminNotifications as adminNotifications,
  mockActiveSessions as activeSessions,
  mockSystemConfig as systemConfig
};
