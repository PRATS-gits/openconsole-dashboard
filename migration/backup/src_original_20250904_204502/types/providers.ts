/**
 * Cloud Provider Type Definitions
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 */

// Base Cloud Provider Types
export type CloudProviderType = 'aws' | 'gcp' | 'azure';

export type ServiceStatus = 'online' | 'offline' | 'maintenance' | 'degraded';

export type ResourceType = 'compute' | 'storage' | 'database' | 'network' | 'security' | 'analytics';

// Instance-specific status types
export type EC2InstanceState = 'pending' | 'running' | 'stopping' | 'stopped' | 'terminated';
export type GCEInstanceState = 'provisioning' | 'staging' | 'running' | 'stopping' | 'stopped' | 'terminated';
export type VMPowerState = 'starting' | 'running' | 'stopping' | 'stopped' | 'deallocated';

// Cloud Provider Configuration
export interface CloudProvider {
  id: CloudProviderType;
  name: string;
  displayName: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  status: ServiceStatus;
  region: string;
  lastSync: Date;
  isConnected: boolean;
}

// Resource Base Interface
export interface CloudResource {
  id: string;
  name: string;
  type: ResourceType;
  provider: CloudProviderType;
  region: string;
  status: ServiceStatus;
  created: Date;
  lastModified: Date;
  tags: Record<string, string>;
  cost: {
    monthly: number;
    currency: string;
  };
}

// AWS Specific Types
export interface AWSResource extends CloudResource {
  provider: 'aws';
  arn: string;
  accountId: string;
  availabilityZone: string;
}

export interface EC2Instance extends AWSResource {
  type: 'compute';
  instanceType: string;
  instanceState: EC2InstanceState;
  publicIp?: string;
  privateIp: string;
  keyPair: string;
  securityGroups: string[];
}

export interface S3Bucket extends AWSResource {
  type: 'storage';
  versioning: boolean;
  encryption: boolean;
  size: number; // in bytes
  objectCount: number;
  publicAccess: boolean;
}

export interface RDSInstance extends AWSResource {
  type: 'database';
  engine: string;
  version: string;
  instanceClass: string;
  allocatedStorage: number;
  multiAZ: boolean;
  backupRetention: number;
}

// GCP Specific Types  
export interface GCPResource extends CloudResource {
  provider: 'gcp';
  projectId: string;
  zone: string;
}

export interface ComputeEngineInstance extends GCPResource {
  type: 'compute';
  machineType: string;
  instanceState: GCEInstanceState;
  externalIp?: string;
  internalIp: string;
  disks: Array<{
    name: string;
    size: number;
    type: string;
  }>;
}

export interface CloudStorageBucket extends GCPResource {
  type: 'storage';
  storageClass: string;
  location: string;
  size: number;
  objectCount: number;
  versioning: boolean;
}

export interface CloudSQLInstance extends GCPResource {
  type: 'database';
  databaseVersion: string;
  tier: string;
  region: string;
  backupEnabled: boolean;
  highAvailability: boolean;
}

// Azure Specific Types
export interface AzureResource extends CloudResource {
  provider: 'azure';
  subscriptionId: string;
  resourceGroup: string;
  location: string;
}

export interface VirtualMachine extends AzureResource {
  type: 'compute';
  vmSize: string;
  powerState: VMPowerState;
  publicIp?: string;
  privateIp: string;
  osDisk: {
    name: string;
    size: number;
    type: string;
  };
}

export interface BlobStorage extends AzureResource {
  type: 'storage';
  accountType: string;
  tier: string;
  replication: string;
  size: number;
  containerCount: number;
  httpsOnly: boolean;
}

export interface SQLDatabase extends AzureResource {
  type: 'database';
  edition: string;
  serviceTier: string;
  maxSize: number;
  collation: string;
  elasticPool?: string;
}

// Union Types for All Resources
export type AllCloudResources = 
  | EC2Instance 
  | S3Bucket 
  | RDSInstance
  | ComputeEngineInstance 
  | CloudStorageBucket 
  | CloudSQLInstance
  | VirtualMachine 
  | BlobStorage 
  | SQLDatabase;

// Service Health Monitoring
export interface ServiceHealth {
  provider: CloudProviderType;
  service: string;
  status: ServiceStatus;
  region: string;
  lastChecked: Date;
  uptime: number; // percentage
  responseTime: number; // milliseconds
  incidents: Array<{
    id: string;
    title: string;
    status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
    severity: 'low' | 'medium' | 'high' | 'critical';
    startTime: Date;
    endTime?: Date;
  }>;
}

// Cost and Billing
export interface CostAnalysis {
  provider: CloudProviderType;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  total: number;
  currency: string;
  breakdown: Array<{
    service: string;
    cost: number;
    percentage: number;
  }>;
  trend: 'increasing' | 'decreasing' | 'stable';
  recommendations: Array<{
    type: 'optimization' | 'savings' | 'scaling';
    description: string;
    potentialSavings: number;
  }>;
}

// Navigation and UI Types
export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
  children?: NavigationItem[];
}

export interface DashboardStats {
  provider: CloudProviderType;
  totalResources: number;
  activeResources: number;
  monthlyCost: number;
  alerts: number;
  lastUpdate: Date;
}
