/**
 * Cloud Provider Data and Configuration
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 */

import type { CloudProvider, CloudProviderType, ServiceStatus, DashboardStats } from '../types/providers';

// Cloud Provider Configurations
export const cloudProviders: CloudProvider[] = [
  {
    id: 'aws',
    name: 'aws',
    displayName: 'Amazon Web Services',
    icon: 'aws',
    color: '#FF9900',
    gradient: 'from-orange-500 to-yellow-500',
    description: 'Amazon Web Services - Cloud computing platform',
    status: 'online',
    region: 'us-east-1',
    lastSync: new Date(),
    isConnected: true,
  },
  {
    id: 'gcp',
    name: 'gcp',
    displayName: 'Google Cloud Platform',
    icon: 'gcp',
    color: '#4285F4',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Google Cloud Platform - Google cloud services',
    status: 'online',
    region: 'us-central1',
    lastSync: new Date(),
    isConnected: true,
  },
  {
    id: 'azure',
    name: 'azure',
    displayName: 'Microsoft Azure',
    icon: 'azure',
    color: '#0078D4',
    gradient: 'from-blue-600 to-blue-400',
    description: 'Microsoft Azure - Microsoft cloud platform',
    status: 'online',
    region: 'East US',
    lastSync: new Date(),
    isConnected: true,
  },
];

// Service Categories for Each Provider
export const serviceCategories = {
  aws: [
    {
      id: 'compute',
      name: 'Compute',
      icon: 'server',
      services: ['EC2', 'Lambda', 'ECS', 'EKS', 'Batch'],
    },
    {
      id: 'storage',
      name: 'Storage',
      icon: 'database',
      services: ['S3', 'EBS', 'EFS', 'FSx'],
    },
    {
      id: 'database',
      name: 'Database',
      icon: 'cylinder',
      services: ['RDS', 'DynamoDB', 'ElastiCache', 'Redshift'],
    },
    {
      id: 'network',
      name: 'Network',
      icon: 'network',
      services: ['VPC', 'CloudFront', 'Route 53', 'API Gateway'],
    },
    {
      id: 'security',
      name: 'Security',
      icon: 'shield',
      services: ['IAM', 'KMS', 'Secrets Manager', 'Certificate Manager'],
    },
    {
      id: 'analytics',
      name: 'Analytics',
      icon: 'bar-chart-3',
      services: ['CloudWatch', 'X-Ray', 'CloudTrail', 'Config'],
    },
  ],
  gcp: [
    {
      id: 'compute',
      name: 'Compute',
      icon: 'server',
      services: ['Compute Engine', 'Cloud Functions', 'GKE', 'App Engine'],
    },
    {
      id: 'storage',
      name: 'Storage',
      icon: 'database',
      services: ['Cloud Storage', 'Persistent Disk', 'Filestore'],
    },
    {
      id: 'database',
      name: 'Database',
      icon: 'cylinder',
      services: ['Cloud SQL', 'Firestore', 'Bigtable', 'Spanner'],
    },
    {
      id: 'network',
      name: 'Network',
      icon: 'network',
      services: ['VPC', 'Cloud CDN', 'Cloud DNS', 'Cloud Load Balancing'],
    },
    {
      id: 'security',
      name: 'Security',
      icon: 'shield',
      services: ['IAM', 'KMS', 'Secret Manager', 'Security Command Center'],
    },
    {
      id: 'analytics',
      name: 'Analytics',
      icon: 'bar-chart-3',
      services: ['Cloud Monitoring', 'Cloud Logging', 'Cloud Trace'],
    },
  ],
  azure: [
    {
      id: 'compute',
      name: 'Compute',
      icon: 'server',
      services: ['Virtual Machines', 'Azure Functions', 'AKS', 'App Service'],
    },
    {
      id: 'storage',
      name: 'Storage',
      icon: 'database',
      services: ['Blob Storage', 'Disk Storage', 'File Storage'],
    },
    {
      id: 'database',
      name: 'Database',
      icon: 'cylinder',
      services: ['SQL Database', 'Cosmos DB', 'Redis Cache'],
    },
    {
      id: 'network',
      name: 'Network',
      icon: 'network',
      services: ['Virtual Network', 'CDN', 'DNS', 'Load Balancer'],
    },
    {
      id: 'security',
      name: 'Security',
      icon: 'shield',
      services: ['Azure AD', 'Key Vault', 'Security Center'],
    },
    {
      id: 'analytics',
      name: 'Analytics',
      icon: 'bar-chart-3',
      services: ['Monitor', 'Log Analytics', 'Application Insights'],
    },
  ],
};

// Mock Dashboard Statistics (will be replaced with real API data)
export const mockDashboardStats: Record<CloudProviderType, DashboardStats> = {
  aws: {
    provider: 'aws',
    totalResources: 127,
    activeResources: 119,
    monthlyCost: 2847.50,
    alerts: 3,
    lastUpdate: new Date(),
  },
  gcp: {
    provider: 'gcp',
    totalResources: 89,
    activeResources: 84,
    monthlyCost: 1923.75,
    alerts: 1,
    lastUpdate: new Date(),
  },
  azure: {
    provider: 'azure',
    totalResources: 64,
    activeResources: 61,
    monthlyCost: 1456.25,
    alerts: 2,
    lastUpdate: new Date(),
  },
};

// Navigation Menu Items
export const navigationItems = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'layout-dashboard',
    path: '/',
    badge: undefined,
  },
  {
    id: 'resources',
    label: 'Resources',
    icon: 'server',
    path: '/resources',
    badge: undefined,
    children: [
      { id: 'compute', label: 'Compute', icon: 'cpu', path: '/resources/compute' },
      { id: 'storage', label: 'Storage', icon: 'hard-drive', path: '/resources/storage' },
      { id: 'database', label: 'Databases', icon: 'database', path: '/resources/databases' },
      { id: 'network', label: 'Network', icon: 'network', path: '/resources/network' },
      { id: 'table', label: 'All Resources', icon: 'table', path: '/resources/table' },
    ],
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: 'activity',
    path: '/monitoring',
    badge: 6,
  },
  {
    id: 'workflows',
    label: 'Workflows',
    icon: 'git-branch',
    path: '/workflows',
    badge: 3,
  },
  {
    id: 'security',
    label: 'Security',
    icon: 'shield',
    path: '/security',
    badge: 2,
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: 'zap',
    path: '/automation',
    badge: undefined,
  },
  {
    id: 'costs',
    label: 'Cost Analysis',
    icon: 'dollar-sign',
    path: '/costs',
    badge: undefined,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    path: '/settings',
    badge: undefined,
  },
];

// Helper Functions
export const getProviderByType = (type: CloudProviderType): CloudProvider | undefined => {
  return cloudProviders.find(provider => provider.id === type);
};

export const getProviderIcon = (type: CloudProviderType): string => {
  const provider = getProviderByType(type);
  return provider?.icon || 'cloud';
};

export const getProviderColor = (type: CloudProviderType): string => {
  const provider = getProviderByType(type);
  return provider?.color || '#6B7280';
};

export const getProviderGradient = (type: CloudProviderType): string => {
  const provider = getProviderByType(type);
  return provider?.gradient || 'from-gray-500 to-gray-400';
};

// Status Helper Functions
export const getStatusColor = (status: ServiceStatus): string => {
  switch (status) {
    case 'online':
      return 'text-green-500';
    case 'offline':
      return 'text-red-500';
    case 'maintenance':
      return 'text-blue-500';
    case 'degraded':
      return 'text-yellow-500';
    default:
      return 'text-gray-500';
  }
};

export const getStatusBadgeVariant = (status: ServiceStatus): 'default' | 'secondary' | 'destructive' => {
  switch (status) {
    case 'online':
      return 'default';
    case 'offline':
      return 'destructive';
    case 'maintenance':
    case 'degraded':
      return 'secondary';
    default:
      return 'secondary';
  }
};

export default {
  cloudProviders,
  serviceCategories,
  mockDashboardStats,
  navigationItems,
  getProviderByType,
  getProviderIcon,
  getProviderColor,
  getProviderGradient,
  getStatusColor,
  getStatusBadgeVariant,
};
