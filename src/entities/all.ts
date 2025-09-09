/**
 * Entities Index - Base44 Compatible Entity System
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Provides centralized access to all entity classes and types
 * for compatibility with Base44 import patterns
 */

// Primary entities
export { User, type UserEntity, type UserRole, type UserPreferences } from './User';
import { User as UserClass } from './User';

// Re-export existing types for compatibility
export type { 
  CloudProvider, 
  CloudProviderType, 
  ServiceStatus,
  AllCloudResources,
  DashboardStats
} from '../types/providers';

// Import existing CloudResource type with alias to avoid conflicts
export type { 
  CloudResource as ExistingCloudResource,
  AWSResource,
  GCPResource,
  AzureResource
} from '../types/providers';

// Import Base44 entity schemas as types
export interface CloudResourceEntity {
  id: string;
  name: string;
  type: 'compute' | 'storage' | 'database' | 'network' | 'security';
  provider: 'aws' | 'gcp' | 'azure';
  status: 'running' | 'stopped' | 'error' | 'pending';
  health: 'healthy' | 'warning' | 'critical';
  region: string;
  cost: number;
  tags: Record<string, string>;
  created_at: Date;
  updated_at: Date;
}

export interface WorkflowEntity {
  id: string;
  name: string;
  description: string;
  trigger_type: 'scheduled' | 'threshold' | 'manual' | 'event';
  actions: Array<{
    type: string;
    parameters: Record<string, any>;
    order: number;
  }>;
  schedule?: string;
  enabled: boolean;
  last_execution?: Date;
  created_by: string;
  created_at: Date;
  updated_at: Date;
}

export interface AlertEntity {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  source: string;
  resource_id?: string;
  acknowledged: boolean;
  created_at: Date;
  acknowledged_at?: Date;
  acknowledged_by?: string;
}

export interface AuditLogEntity {
  id: string;
  user_id: string;
  action: string;
  resource_type: string;
  resource_id: string;
  details: Record<string, any>;
  ip_address: string;
  user_agent: string;
  created_at: Date;
}

export interface MonitoringMetricEntity {
  id: string;
  resource_id: string;
  metric_name: string;
  value: number;
  unit: string;
  timestamp: Date;
  tags: Record<string, string>;
}

// Mock CloudResource class for Base44 compatibility
export class CloudResource {
  /**
   * List cloud resources
   * Base44 API: CloudResource.list(sort)
   */
  static async list(sort: string = '-created_date'): Promise<CloudResourceEntity[]> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Return mock data - in production this would fetch from API
    const mockResources: CloudResourceEntity[] = [
      {
        id: 'res-1',
        name: 'web-server-01',
        type: 'compute',
        provider: 'aws',
        status: 'running',
        health: 'healthy',
        region: 'us-east-1',
        cost: 89.50,
        tags: { environment: 'production', team: 'frontend' },
        created_at: new Date('2024-01-15'),
        updated_at: new Date('2025-09-04')
      },
      {
        id: 'res-2',
        name: 'api-server-instance',
        type: 'compute',
        provider: 'gcp',
        status: 'running',
        health: 'healthy',
        region: 'us-central1',
        cost: 76.80,
        tags: { environment: 'production', service: 'api' },
        created_at: new Date('2024-03-10'),
        updated_at: new Date('2025-09-04')
      },
      {
        id: 'res-3',
        name: 'worker-node-vm',
        type: 'compute',
        provider: 'azure',
        status: 'running',
        health: 'warning',
        region: 'East US',
        cost: 92.25,
        tags: { environment: 'production', role: 'worker' },
        created_at: new Date('2024-05-20'),
        updated_at: new Date('2025-09-04')
      }
    ];
    
    // Apply sorting
    if (sort === '-created_date') {
      mockResources.sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
    }
    
    return mockResources;
  }

  /**
   * Get resource by ID
   */
  static async get(id: string): Promise<CloudResourceEntity | null> {
    const resources = await CloudResource.list();
    return resources.find(r => r.id === id) || null;
  }

  /**
   * Filter resources by provider
   */
  static async getByProvider(provider: 'aws' | 'gcp' | 'azure'): Promise<CloudResourceEntity[]> {
    const resources = await CloudResource.list();
    return resources.filter(r => r.provider === provider);
  }

  /**
   * Filter resources by type
   */
  static async getByType(type: CloudResourceEntity['type']): Promise<CloudResourceEntity[]> {
    const resources = await CloudResource.list();
    return resources.filter(r => r.type === type);
  }
}

// Export all entities for Base44 compatibility
export const all = {
  User: UserClass,
  CloudResource: CloudResource
};

export default all;
