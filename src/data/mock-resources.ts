/**
 * Mock Resource Data for Development
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 */

import type { 
  EC2Instance, 
  S3Bucket, 
  RDSInstance,
  ComputeEngineInstance,
  CloudStorageBucket,
  CloudSQLInstance,
  VirtualMachine,
  BlobStorage,
  SQLDatabase,
  AllCloudResources 
} from '@/types/providers';

// AWS Mock Resources
const mockAWSResources: (EC2Instance | S3Bucket | RDSInstance)[] = [
  {
    id: 'i-0123456789abcdef0',
    name: 'web-server-01',
    type: 'compute',
    provider: 'aws',
    region: 'us-east-1',
    status: 'online',
    created: new Date('2024-01-15T10:30:00Z'),
    lastModified: new Date('2024-08-10T14:20:00Z'),
    tags: { Environment: 'production', Team: 'frontend' },
    cost: { monthly: 89.50, currency: '$' },
    arn: 'arn:aws:ec2:us-east-1:123456789012:instance/i-0123456789abcdef0',
    accountId: '123456789012',
    availabilityZone: 'us-east-1a',
    instanceType: 't3.medium',
    instanceState: 'running',
    publicIp: '54.123.45.67',
    privateIp: '10.0.1.10',
    keyPair: 'web-server-key',
    securityGroups: ['sg-12345678', 'sg-87654321'],
  } as EC2Instance,
  {
    id: 's3-bucket-assets-prod',
    name: 'assets-production-bucket',
    type: 'storage',
    provider: 'aws',
    region: 'us-east-1',
    status: 'online',
    created: new Date('2024-02-01T09:15:00Z'),
    lastModified: new Date('2024-08-12T11:45:00Z'),
    tags: { Environment: 'production', Purpose: 'static-assets' },
    cost: { monthly: 23.75, currency: '$' },
    arn: 'arn:aws:s3:::assets-production-bucket',
    accountId: '123456789012',
    availabilityZone: 'us-east-1',
    versioning: true,
    encryption: true,
    size: 125000000000, // 125GB
    objectCount: 15847,
    publicAccess: false,
  } as S3Bucket,
  {
    id: 'rds-main-db-prod',
    name: 'main-database-prod',
    type: 'database',
    provider: 'aws',
    region: 'us-east-1',
    status: 'online',
    created: new Date('2024-01-20T16:00:00Z'),
    lastModified: new Date('2024-08-11T08:30:00Z'),
    tags: { Environment: 'production', Database: 'postgresql' },
    cost: { monthly: 156.30, currency: '$' },
    arn: 'arn:aws:rds:us-east-1:123456789012:db:main-database-prod',
    accountId: '123456789012',
    availabilityZone: 'us-east-1b',
    engine: 'postgres',
    version: '14.9',
    instanceClass: 'db.t3.medium',
    allocatedStorage: 100,
    multiAZ: true,
    backupRetention: 7,
  } as RDSInstance,
];

// GCP Mock Resources
const mockGCPResources: (ComputeEngineInstance | CloudStorageBucket | CloudSQLInstance)[] = [
  {
    id: 'gce-api-server-01',
    name: 'api-server-instance',
    type: 'compute',
    provider: 'gcp',
    region: 'us-central1',
    status: 'online',
    created: new Date('2024-03-10T12:45:00Z'),
    lastModified: new Date('2024-08-13T10:15:00Z'),
    tags: { environment: 'production', service: 'api' },
    cost: { monthly: 76.80, currency: '$' },
    projectId: 'openconsole-prod-123',
    zone: 'us-central1-a',
    machineType: 'e2-standard-2',
    instanceState: 'running',
    externalIp: '35.123.45.67',
    internalIp: '10.128.0.2',
    disks: [
      { name: 'boot-disk', size: 50, type: 'pd-standard' },
      { name: 'data-disk', size: 100, type: 'pd-ssd' },
    ],
  } as ComputeEngineInstance,
  {
    id: 'gcs-backup-bucket',
    name: 'backup-storage-bucket',
    type: 'storage',
    provider: 'gcp',
    region: 'us-central1',
    status: 'online',
    created: new Date('2024-02-15T14:20:00Z'),
    lastModified: new Date('2024-08-14T07:30:00Z'),
    tags: { purpose: 'backup', retention: 'long-term' },
    cost: { monthly: 18.40, currency: '$' },
    projectId: 'openconsole-prod-123',
    zone: 'us-central1',
    storageClass: 'STANDARD',
    location: 'US-CENTRAL1',
    size: 89000000000, // 89GB
    objectCount: 3245,
    versioning: true,
  } as CloudStorageBucket,
  {
    id: 'cloudsql-analytics-db',
    name: 'analytics-database',
    type: 'database',
    provider: 'gcp',
    region: 'us-central1',
    status: 'maintenance',
    created: new Date('2024-04-05T11:30:00Z'),
    lastModified: new Date('2024-08-13T16:45:00Z'),
    tags: { environment: 'production', purpose: 'analytics' },
    cost: { monthly: 134.50, currency: '$' },
    projectId: 'openconsole-prod-123',
    zone: 'us-central1-b',
    databaseVersion: 'MYSQL_8_0',
    tier: 'db-n1-standard-2',
    backupEnabled: true,
    highAvailability: true,
  } as CloudSQLInstance,
];

// Azure Mock Resources  
const mockAzureResources: (VirtualMachine | BlobStorage | SQLDatabase)[] = [
  {
    id: 'vm-worker-node-01',
    name: 'worker-node-vm',
    type: 'compute',
    provider: 'azure',
    region: 'East US',
    status: 'online',
    created: new Date('2024-05-20T09:15:00Z'),
    lastModified: new Date('2024-08-12T13:20:00Z'),
    tags: { environment: 'production', role: 'worker' },
    cost: { monthly: 92.25, currency: '$' },
    subscriptionId: 'sub-12345678-1234-1234-1234-123456789012',
    resourceGroup: 'openconsole-prod-rg',
    location: 'eastus',
    vmSize: 'Standard_D2s_v3',
    powerState: 'running',
    publicIp: '20.123.45.67',
    privateIp: '10.0.0.4',
    osDisk: {
      name: 'worker-node-vm-os-disk',
      size: 128,
      type: 'Premium_LRS',
    },
  } as VirtualMachine,
  {
    id: 'blob-storage-logs',
    name: 'logs-storage-account',
    type: 'storage',
    provider: 'azure',
    region: 'East US',
    status: 'online',
    created: new Date('2024-03-25T15:45:00Z'),
    lastModified: new Date('2024-08-11T12:10:00Z'),
    tags: { purpose: 'logging', retention: '90-days' },
    cost: { monthly: 31.60, currency: '$' },
    subscriptionId: 'sub-12345678-1234-1234-1234-123456789012',
    resourceGroup: 'openconsole-prod-rg',
    location: 'eastus',
    accountType: 'StorageV2',
    tier: 'Standard',
    replication: 'LRS',
    size: 67000000000, // 67GB
    containerCount: 12,
    httpsOnly: true,
  } as BlobStorage,
  {
    id: 'sql-user-db',
    name: 'user-database',
    type: 'database',
    provider: 'azure',
    region: 'East US',
    status: 'degraded',
    created: new Date('2024-02-28T13:30:00Z'),
    lastModified: new Date('2024-08-10T17:20:00Z'),
    tags: { environment: 'production', type: 'relational' },
    cost: { monthly: 168.75, currency: '$' },
    subscriptionId: 'sub-12345678-1234-1234-1234-123456789012',
    resourceGroup: 'openconsole-prod-rg',
    location: 'eastus',
    edition: 'Standard',
    serviceTier: 'S2',
    maxSize: 250,
    collation: 'SQL_Latin1_General_CP1_CI_AS',
    elasticPool: undefined,
  } as SQLDatabase,
];

// Combined mock resources
export const mockResources: AllCloudResources[] = [
  ...mockAWSResources,
  ...mockGCPResources,
  ...mockAzureResources,
];

// Helper functions to get resources by provider
export const getAWSResources = (): AllCloudResources[] => 
  mockResources.filter(resource => resource.provider === 'aws');

export const getGCPResources = (): AllCloudResources[] => 
  mockResources.filter(resource => resource.provider === 'gcp');

export const getAzureResources = (): AllCloudResources[] => 
  mockResources.filter(resource => resource.provider === 'azure');

// Helper function to get resources by type
export const getResourcesByType = (type: string): AllCloudResources[] =>
  mockResources.filter(resource => resource.type === type);

// Helper function to get resources by status
export const getResourcesByStatus = (status: string): AllCloudResources[] =>
  mockResources.filter(resource => resource.status === status);

export default mockResources;
