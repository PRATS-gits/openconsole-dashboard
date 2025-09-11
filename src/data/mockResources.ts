/**
 * Mock Data for Resource Management Components
 * Based on Base44 CloudResource.json schema with realistic cloud infrastructure data
 * 
 * @description Comprehensive mock dataset for testing resource management functionality
 * including various providers, resource types, health states, and realistic specifications
 */

// TypeScript interfaces based on Base44 CloudResource schema
export interface CloudResourceSpecs {
  cpu: string;
  memory: string;
  storage: string;
  network: string;
}

export interface CloudResource {
  id: string;
  name: string;
  type: 'compute' | 'storage' | 'database' | 'network' | 'security';
  provider: 'aws' | 'gcp' | 'azure';
  status: 'running' | 'stopped' | 'error' | 'pending';
  health: 'healthy' | 'warning' | 'critical';
  region: string;
  cost_per_month: number;
  instance_type: string;
  specs: CloudResourceSpecs;
  tags: string[];
  created_date: string;
  last_updated: string;
  description?: string;
}

// Generate realistic mock data
export const mockResources: CloudResource[] = [
  // AWS Resources
  {
    id: 'aws-ec2-001',
    name: 'web-server-prod-01',
    type: 'compute',
    provider: 'aws',
    status: 'running',
    health: 'healthy',
    region: 'us-east-1',
    cost_per_month: 89.50,
    instance_type: 't3.medium',
    specs: {
      cpu: '2 vCPUs',
      memory: '4 GB',
      storage: '20 GB SSD',
      network: 'Up to 5 Gbps'
    },
    tags: ['production', 'web-tier', 'critical'],
    created_date: '2025-08-15T10:30:00Z',
    last_updated: '2025-09-10T14:22:00Z',
    description: 'Production web server handling frontend traffic'
  },
  {
    id: 'aws-rds-001',
    name: 'user-database-main',
    type: 'database',
    provider: 'aws',
    status: 'running',
    health: 'healthy',
    region: 'us-east-1',
    cost_per_month: 156.80,
    instance_type: 'db.t3.small',
    specs: {
      cpu: '2 vCPUs',
      memory: '2 GB',
      storage: '100 GB SSD',
      network: 'Up to 2 Gbps'
    },
    tags: ['production', 'database', 'mysql', 'critical'],
    created_date: '2025-07-20T09:15:00Z',
    last_updated: '2025-09-09T08:45:00Z',
    description: 'Primary user data and session storage'
  },
  {
    id: 'aws-s3-001',
    name: 'media-storage-bucket',
    type: 'storage',
    provider: 'aws',
    status: 'running',
    health: 'healthy',
    region: 'us-west-2',
    cost_per_month: 23.40,
    instance_type: 'S3 Standard',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: '500 GB',
      network: 'Unlimited'
    },
    tags: ['production', 'media', 'cdn'],
    created_date: '2025-06-10T16:20:00Z',
    last_updated: '2025-09-08T12:30:00Z',
    description: 'Media files and static asset storage'
  },
  {
    id: 'aws-elb-001',
    name: 'load-balancer-prod',
    type: 'network',
    provider: 'aws',
    status: 'running',
    health: 'warning',
    region: 'us-east-1',
    cost_per_month: 45.20,
    instance_type: 'Application Load Balancer',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: 'N/A',
      network: 'Up to 25 Gbps'
    },
    tags: ['production', 'load-balancer', 'high-availability'],
    created_date: '2025-08-01T11:00:00Z',
    last_updated: '2025-09-11T07:15:00Z',
    description: 'Production traffic distribution and health checks'
  },
  {
    id: 'aws-ec2-002',
    name: 'analytics-worker-01',
    type: 'compute',
    provider: 'aws',
    status: 'stopped',
    health: 'healthy',
    region: 'us-west-1',
    cost_per_month: 134.70,
    instance_type: 'c5.large',
    specs: {
      cpu: '2 vCPUs',
      memory: '4 GB',
      storage: '40 GB SSD',
      network: 'Up to 10 Gbps'
    },
    tags: ['analytics', 'batch-processing', 'development'],
    created_date: '2025-08-25T14:45:00Z',
    last_updated: '2025-09-10T18:20:00Z',
    description: 'Data processing and analytics workloads'
  },

  // GCP Resources
  {
    id: 'gcp-compute-001',
    name: 'api-server-staging',
    type: 'compute',
    provider: 'gcp',
    status: 'running',
    health: 'healthy',
    region: 'us-central1',
    cost_per_month: 67.30,
    instance_type: 'n1-standard-1',
    specs: {
      cpu: '1 vCPU',
      memory: '3.75 GB',
      storage: '20 GB SSD',
      network: 'Up to 2 Gbps'
    },
    tags: ['staging', 'api', 'microservices'],
    created_date: '2025-08-18T13:10:00Z',
    last_updated: '2025-09-09T16:40:00Z',
    description: 'Staging environment for API services'
  },
  {
    id: 'gcp-sql-001',
    name: 'analytics-database',
    type: 'database',
    provider: 'gcp',
    status: 'running',
    health: 'warning',
    region: 'us-central1',
    cost_per_month: 98.60,
    instance_type: 'db-n1-standard-1',
    specs: {
      cpu: '1 vCPU',
      memory: '3.75 GB',
      storage: '50 GB SSD',
      network: 'Up to 1 Gbps'
    },
    tags: ['analytics', 'postgresql', 'reporting'],
    created_date: '2025-07-30T10:25:00Z',
    last_updated: '2025-09-11T09:30:00Z',
    description: 'Analytics and reporting data warehouse'
  },
  {
    id: 'gcp-storage-001',
    name: 'backup-storage-bucket',
    type: 'storage',
    provider: 'gcp',
    status: 'running',
    health: 'healthy',
    region: 'us-west1',
    cost_per_month: 15.80,
    instance_type: 'Standard Storage',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: '200 GB',
      network: 'Unlimited'
    },
    tags: ['backup', 'disaster-recovery', 'compliance'],
    created_date: '2025-07-05T08:15:00Z',
    last_updated: '2025-09-08T20:10:00Z',
    description: 'Automated backup and disaster recovery storage'
  },
  {
    id: 'gcp-compute-002',
    name: 'ml-training-cluster',
    type: 'compute',
    provider: 'gcp',
    status: 'pending',
    health: 'healthy',
    region: 'us-central1',
    cost_per_month: 245.90,
    instance_type: 'n1-highmem-4',
    specs: {
      cpu: '4 vCPUs',
      memory: '26 GB',
      storage: '100 GB SSD',
      network: 'Up to 10 Gbps'
    },
    tags: ['machine-learning', 'training', 'gpu', 'experimental'],
    created_date: '2025-09-11T06:00:00Z',
    last_updated: '2025-09-11T06:00:00Z',
    description: 'Machine learning model training infrastructure'
  },

  // Azure Resources
  {
    id: 'azure-vm-001',
    name: 'backup-processor',
    type: 'compute',
    provider: 'azure',
    status: 'stopped',
    health: 'healthy',
    region: 'eastus',
    cost_per_month: 78.40,
    instance_type: 'Standard_B2s',
    specs: {
      cpu: '2 vCPUs',
      memory: '4 GB',
      storage: '30 GB SSD',
      network: 'Up to 1 Gbps'
    },
    tags: ['backup', 'batch-processing', 'scheduled'],
    created_date: '2025-08-05T12:30:00Z',
    last_updated: '2025-09-10T22:15:00Z',
    description: 'Automated backup processing and archival'
  },
  {
    id: 'azure-sql-001',
    name: 'crm-database',
    type: 'database',
    provider: 'azure',
    status: 'running',
    health: 'critical',
    region: 'eastus',
    cost_per_month: 187.50,
    instance_type: 'Standard S2',
    specs: {
      cpu: '50 DTUs',
      memory: 'Variable',
      storage: '250 GB',
      network: 'Up to 1 Gbps'
    },
    tags: ['production', 'crm', 'sql-server', 'critical'],
    created_date: '2025-06-15T15:45:00Z',
    last_updated: '2025-09-11T04:20:00Z',
    description: 'Customer relationship management database - URGENT: High CPU usage'
  },
  {
    id: 'azure-storage-001',
    name: 'document-archive',
    type: 'storage',
    provider: 'azure',
    status: 'running',
    health: 'healthy',
    region: 'westus2',
    cost_per_month: 32.10,
    instance_type: 'Standard LRS',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: '1 TB',
      network: 'Unlimited'
    },
    tags: ['archive', 'documents', 'compliance', 'long-term'],
    created_date: '2025-05-20T09:30:00Z',
    last_updated: '2025-09-07T14:55:00Z',
    description: 'Long-term document storage and compliance archive'
  },
  {
    id: 'azure-vm-002',
    name: 'dev-environment-01',
    type: 'compute',
    provider: 'azure',
    status: 'running',
    health: 'healthy',
    region: 'westus',
    cost_per_month: 112.30,
    instance_type: 'Standard_D2s_v3',
    specs: {
      cpu: '2 vCPUs',
      memory: '8 GB',
      storage: '50 GB SSD',
      network: 'Up to 3 Gbps'
    },
    tags: ['development', 'testing', 'temporary'],
    created_date: '2025-09-01T10:15:00Z',
    last_updated: '2025-09-11T08:45:00Z',
    description: 'Development and testing environment'
  },
  {
    id: 'azure-network-001',
    name: 'vpn-gateway',
    type: 'network',
    provider: 'azure',
    status: 'running',
    health: 'healthy',
    region: 'eastus',
    cost_per_month: 89.70,
    instance_type: 'VpnGw1',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: 'N/A',
      network: 'Up to 650 Mbps'
    },
    tags: ['network', 'vpn', 'security', 'connectivity'],
    created_date: '2025-07-12T14:20:00Z',
    last_updated: '2025-09-09T11:30:00Z',
    description: 'Secure VPN connectivity for remote access'
  },

  // Additional resources for testing various states
  {
    id: 'aws-security-001',
    name: 'waf-protection',
    type: 'security',
    provider: 'aws',
    status: 'running',
    health: 'healthy',
    region: 'global',
    cost_per_month: 25.60,
    instance_type: 'AWS WAF',
    specs: {
      cpu: 'N/A',
      memory: 'N/A',
      storage: 'N/A',
      network: 'Unlimited'
    },
    tags: ['security', 'waf', 'ddos-protection'],
    created_date: '2025-08-10T11:45:00Z',
    last_updated: '2025-09-10T15:20:00Z',
    description: 'Web application firewall and DDoS protection'
  },
  {
    id: 'gcp-compute-003',
    name: 'cache-server-cluster',
    type: 'compute',
    provider: 'gcp',
    status: 'error',
    health: 'critical',
    region: 'europe-west1',
    cost_per_month: 156.40,
    instance_type: 'n1-standard-2',
    specs: {
      cpu: '2 vCPUs',
      memory: '7.5 GB',
      storage: '20 GB SSD',
      network: 'Up to 10 Gbps'
    },
    tags: ['cache', 'redis', 'performance', 'error-state'],
    created_date: '2025-08-20T16:10:00Z',
    last_updated: '2025-09-11T02:30:00Z',
    description: 'Redis caching cluster - ERROR: Connection timeout'
  }
];

// Helper functions for data manipulation
export const getResourcesByProvider = (provider: string): CloudResource[] => {
  return mockResources.filter(resource => resource.provider === provider);
};

export const getResourcesByType = (type: string): CloudResource[] => {
  return mockResources.filter(resource => resource.type === type);
};

export const getResourcesByStatus = (status: string): CloudResource[] => {
  return mockResources.filter(resource => resource.status === status);
};

export const getResourcesByHealth = (health: string): CloudResource[] => {
  return mockResources.filter(resource => resource.health === health);
};

export const getResourceStats = () => {
  const total = mockResources.length;
  const byProvider = {
    aws: getResourcesByProvider('aws').length,
    gcp: getResourcesByProvider('gcp').length,
    azure: getResourcesByProvider('azure').length
  };
  const byStatus = {
    running: getResourcesByStatus('running').length,
    stopped: getResourcesByStatus('stopped').length,
    error: getResourcesByStatus('error').length,
    pending: getResourcesByStatus('pending').length
  };
  const byHealth = {
    healthy: getResourcesByHealth('healthy').length,
    warning: getResourcesByHealth('warning').length,
    critical: getResourcesByHealth('critical').length
  };
  const totalCost = mockResources.reduce((sum, resource) => sum + resource.cost_per_month, 0);

  return {
    total,
    byProvider,
    byStatus,
    byHealth,
    totalCost
  };
};

export default mockResources;