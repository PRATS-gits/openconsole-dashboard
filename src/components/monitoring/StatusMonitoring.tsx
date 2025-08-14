/**
 * Status Monitoring System Component
 * OpenConsole Dashboard - Real-time Service Health & Performance Metrics
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Status, 
  StatusIndicator, 
  StatusLabel 
} from '../ui/kibo-ui/status';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  TrendingDown,
  Zap,
  Monitor,
  Server,
  Database,
  Globe,
  RefreshCw
} from 'lucide-react';
import type { CloudProviderType, ServiceStatus } from '@/types/providers';
import { getProviderColor, getProviderGradient } from '@/data/cloud-providers';
import { cn } from '@/lib/utils';

export interface ServiceHealth {
  id: string;
  name: string;
  provider: CloudProviderType;
  category: 'compute' | 'storage' | 'database' | 'network' | 'monitoring';
  status: ServiceStatus;
  uptime: number;
  responseTime: number;
  lastChecked: Date;
  incidents: number;
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    network: number;
  };
}

export interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
  target?: number;
}

export interface StatusMonitoringProps {
  services?: ServiceHealth[];
  provider?: CloudProviderType;
  className?: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
  onRefresh?: () => void;
  onServiceClick?: (service: ServiceHealth) => void;
}

// Mock data for development
const mockServices: ServiceHealth[] = [
  {
    id: 'aws-ec2-prod',
    name: 'EC2 Production Cluster',
    provider: 'aws',
    category: 'compute',
    status: 'online',
    uptime: 99.9,
    responseTime: 145,
    lastChecked: new Date(),
    incidents: 0,
    metrics: { cpu: 65, memory: 78, disk: 45, network: 32 }
  },
  {
    id: 'gcp-storage-main',
    name: 'Cloud Storage Main Bucket',
    provider: 'gcp',
    category: 'storage',
    status: 'online',
    uptime: 99.99,
    responseTime: 89,
    lastChecked: new Date(),
    incidents: 0,
    metrics: { cpu: 0, memory: 0, disk: 67, network: 23 }
  },
  {
    id: 'azure-sql-primary',
    name: 'Azure SQL Database',
    provider: 'azure',
    category: 'database',
    status: 'degraded',
    uptime: 99.5,
    responseTime: 234,
    lastChecked: new Date(),
    incidents: 1,
    metrics: { cpu: 89, memory: 92, disk: 56, network: 45 }
  },
  {
    id: 'aws-rds-backup',
    name: 'RDS Backup Instance',
    provider: 'aws',
    category: 'database',
    status: 'maintenance',
    uptime: 95.2,
    responseTime: 0,
    lastChecked: new Date(),
    incidents: 0,
    metrics: { cpu: 0, memory: 0, disk: 0, network: 0 }
  }
];

const mockMetrics: PerformanceMetric[] = [
  { name: 'Total Uptime', value: 99.7, unit: '%', trend: 'stable', change: 0.1, target: 99.9 },
  { name: 'Avg Response Time', value: 167, unit: 'ms', trend: 'down', change: -12, target: 150 },
  { name: 'Active Services', value: 47, unit: '', trend: 'up', change: 3 },
  { name: 'Total Incidents', value: 2, unit: '', trend: 'down', change: -1 }
];

// Helper functions
const getStatusIcon = (status: ServiceStatus) => {
  switch (status) {
    case 'online':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'offline':
      return <AlertTriangle className="h-4 w-4 text-red-500" />;
    case 'maintenance':
      return <Clock className="h-4 w-4 text-blue-500" />;
    case 'degraded':
      return <Activity className="h-4 w-4 text-yellow-500" />;
    default:
      return <Monitor className="h-4 w-4 text-gray-500" />;
  }
};

const getCategoryIcon = (category: ServiceHealth['category']) => {
  switch (category) {
    case 'compute':
      return <Server className="h-4 w-4" />;
    case 'storage':
      return <Database className="h-4 w-4" />;
    case 'database':
      return <Database className="h-4 w-4" />;
    case 'network':
      return <Globe className="h-4 w-4" />;
    case 'monitoring':
      return <Monitor className="h-4 w-4" />;
    default:
      return <Server className="h-4 w-4" />;
  }
};

const getMetricTrendIcon = (trend: PerformanceMetric['trend']) => {
  switch (trend) {
    case 'up':
      return <TrendingUp className="h-3 w-3 text-green-500" />;
    case 'down':
      return <TrendingDown className="h-3 w-3 text-red-500" />;
    default:
      return <Activity className="h-3 w-3 text-gray-500" />;
  }
};

const formatUptime = (uptime: number): string => {
  return `${uptime.toFixed(2)}%`;
};

const formatResponseTime = (time: number): string => {
  return time > 0 ? `${time}ms` : 'N/A';
};

const formatLastChecked = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  
  if (diffSeconds < 60) return `${diffSeconds}s ago`;
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`;
  return `${Math.floor(diffSeconds / 3600)}h ago`;
};

// Service Health Card Component
const ServiceHealthCard: React.FC<{
  service: ServiceHealth;
  onClick?: (service: ServiceHealth) => void;
}> = ({ service, onClick }) => {
  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        onClick && 'hover:bg-muted/50'
      )}
      onClick={() => onClick?.(service)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center',
                `bg-gradient-to-r ${getProviderGradient(service.provider)}`
              )}
            >
              {getCategoryIcon(service.category)}
            </div>
            <div>
              <CardTitle className="text-sm font-medium">{service.name}</CardTitle>
              <p className="text-xs text-muted-foreground capitalize">
                {service.provider} • {service.category}
              </p>
            </div>
          </div>
          <Status status={service.status}>
            <StatusIndicator />
            <StatusLabel />
          </Status>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Activity className="h-3 w-3" />
              <span>Uptime</span>
            </div>
            <div className="font-medium">{formatUptime(service.uptime)}</div>
          </div>
          <div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Zap className="h-3 w-3" />
              <span>Response</span>
            </div>
            <div className="font-medium">{formatResponseTime(service.responseTime)}</div>
          </div>
        </div>
        
        {/* Resource Metrics */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">CPU</span>
            <span className="font-medium">{service.metrics.cpu}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-1.5">
            <div 
              className="bg-blue-500 h-1.5 rounded-full transition-all"
              style={{ width: `${service.metrics.cpu}%` }}
            />
          </div>
        </div>

        <div className="mt-2 text-xs text-muted-foreground">
          Last checked: {formatLastChecked(service.lastChecked)}
        </div>
      </CardContent>
    </Card>
  );
};

// Performance Metrics Overview Component
const PerformanceOverview: React.FC<{
  metrics: PerformanceMetric[];
}> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{metric.name}</p>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold">
                    {metric.value}
                    <span className="text-sm font-normal">{metric.unit}</span>
                  </span>
                  {getMetricTrendIcon(metric.trend)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {metric.change > 0 ? '+' : ''}{metric.change}{metric.unit} from last hour
                </p>
              </div>
            </div>
            {metric.target && (
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1">
                  <span>Target: {metric.target}{metric.unit}</span>
                  <span>{Math.round((metric.value / metric.target) * 100)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1">
                  <div 
                    className={cn(
                      'h-1 rounded-full transition-all',
                      metric.value >= metric.target ? 'bg-green-500' : 'bg-yellow-500'
                    )}
                    style={{ 
                      width: `${Math.min((metric.value / metric.target) * 100, 100)}%` 
                    }}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export const StatusMonitoring: React.FC<StatusMonitoringProps> = ({
  services = mockServices,
  provider,
  className,
  autoRefresh = true,
  refreshInterval = 30000,
  onRefresh,
  onServiceClick,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Filter services by provider if specified
  const filteredServices = provider 
    ? services.filter(service => service.provider === provider)
    : services;

  // Auto-refresh functionality
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      handleRefresh();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setLastRefresh(new Date());
    onRefresh?.();
    setIsRefreshing(false);
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header with refresh controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Status Monitoring</h2>
          <p className="text-muted-foreground">
            Real-time service health and performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-muted-foreground">
            Last updated: {formatLastChecked(lastRefresh)}
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={cn('h-4 w-4 mr-2', isRefreshing && 'animate-spin')} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Performance Metrics Overview */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
        <PerformanceOverview metrics={mockMetrics} />
      </div>

      {/* Service Health Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Service Health</h3>
          <Badge variant="secondary">
            {filteredServices.length} services
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service) => (
            <ServiceHealthCard
              key={service.id}
              service={service}
              onClick={onServiceClick}
            />
          ))}
        </div>
      </div>

      {/* Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Status Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['online', 'offline', 'maintenance', 'degraded'].map((status) => {
              const count = filteredServices.filter(s => s.status === status).length;
              return (
                <div key={status} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Status status={status as ServiceStatus}>
                      <StatusIndicator />
                      <StatusLabel />
                    </Status>
                  </div>
                  <div className="text-2xl font-bold">{count}</div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {status} services
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatusMonitoring;
