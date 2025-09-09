/**
 * Advanced Monitoring Dashboard Component
 * OpenConsole Dashboard - Real-time Metrics & Analytics
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Server,
  Database,
  Globe,
  DollarSign,
  Users,
  BarChart3,
  PieChart,
  LineChart,
  Filter,
  Calendar,
  Download,
  Settings,
  RefreshCw
} from 'lucide-react';
import type { CloudProviderType, ServiceStatus } from '@/types/providers';
import { getProviderColor, getProviderGradient } from '@/data/cloud-providers';
import { cn } from '@/lib/utils';

export interface MetricData {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'stable';
  target?: number;
  category: 'performance' | 'cost' | 'usage' | 'availability';
  provider?: CloudProviderType;
  timestamp: Date;
}

export interface AlertData {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info';
  provider: CloudProviderType;
  service: string;
  timestamp: Date;
  status: 'active' | 'resolved' | 'acknowledged';
}

export interface ChartDataPoint {
  timestamp: Date;
  value: number;
  label?: string;
}

export interface MonitoringDashboardProps {
  metrics?: MetricData[];
  alerts?: AlertData[];
  provider?: CloudProviderType;
  timeRange?: '1h' | '24h' | '7d' | '30d';
  className?: string;
  onMetricClick?: (metric: MetricData) => void;
  onAlertAction?: (action: string, alert: AlertData) => void;
  onRefresh?: () => void;
}

// Mock data for development
const mockMetrics: MetricData[] = [
  {
    id: 'cpu-usage',
    name: 'CPU Usage',
    value: 67.5,
    unit: '%',
    change: -2.3,
    changeType: 'decrease',
    target: 70,
    category: 'performance',
    provider: 'aws',
    timestamp: new Date()
  },
  {
    id: 'memory-usage',
    name: 'Memory Usage',
    value: 78.2,
    unit: '%',
    change: 1.5,
    changeType: 'increase',
    target: 80,
    category: 'performance',
    provider: 'aws',
    timestamp: new Date()
  },
  {
    id: 'monthly-cost',
    name: 'Monthly Cost',
    value: 2847.50,
    unit: '$',
    change: 156.30,
    changeType: 'increase',
    target: 3000,
    category: 'cost',
    provider: 'gcp',
    timestamp: new Date()
  },
  {
    id: 'active-instances',
    name: 'Active Instances',
    value: 24,
    unit: '',
    change: 2,
    changeType: 'increase',
    category: 'usage',
    provider: 'azure',
    timestamp: new Date()
  },
  {
    id: 'uptime',
    name: 'Uptime',
    value: 99.97,
    unit: '%',
    change: 0.02,
    changeType: 'increase',
    target: 99.9,
    category: 'availability',
    timestamp: new Date()
  },
  {
    id: 'response-time',
    name: 'Avg Response Time',
    value: 234,
    unit: 'ms',
    change: -12,
    changeType: 'decrease',
    target: 250,
    category: 'performance',
    provider: 'aws',
    timestamp: new Date()
  }
];

const mockAlerts: AlertData[] = [
  {
    id: 'alert-1',
    title: 'High CPU Usage on EC2 Instance',
    description: 'Instance i-0123456789abcdef0 has been running at >90% CPU for 15 minutes',
    severity: 'critical',
    provider: 'aws',
    service: 'EC2',
    timestamp: new Date(Date.now() - 900000),
    status: 'active'
  },
  {
    id: 'alert-2',
    title: 'Database Connection Pool Warning',
    description: 'Azure SQL Database approaching connection limit (85% utilized)',
    severity: 'warning',
    provider: 'azure',
    service: 'SQL Database',
    timestamp: new Date(Date.now() - 1800000),
    status: 'acknowledged'
  },
  {
    id: 'alert-3',
    title: 'Storage Bucket Access Spike',
    description: 'Unusual number of requests to gs://production-media-bucket',
    severity: 'info',
    provider: 'gcp',
    service: 'Cloud Storage',
    timestamp: new Date(Date.now() - 3600000),
    status: 'resolved'
  }
];

// Generate mock chart data
const generateMockChartData = (hours: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const baseValue = 65;
    const variation = Math.sin(i / 4) * 10 + Math.random() * 5;
    data.push({
      timestamp,
      value: Math.max(0, Math.min(100, baseValue + variation))
    });
  }
  
  return data;
};

// Helper functions
const getMetricIcon = (category: MetricData['category']) => {
  switch (category) {
    case 'performance':
      return <Activity className="h-4 w-4" />;
    case 'cost':
      return <DollarSign className="h-4 w-4" />;
    case 'usage':
      return <Users className="h-4 w-4" />;
    case 'availability':
      return <CheckCircle className="h-4 w-4" />;
    default:
      return <BarChart3 className="h-4 w-4" />;
  }
};

const getChangeIcon = (changeType: MetricData['changeType']) => {
  switch (changeType) {
    case 'increase':
      return <TrendingUp className="h-3 w-3 text-red-500" />;
    case 'decrease':
      return <TrendingDown className="h-3 w-3 text-green-500" />;
    default:
      return <Activity className="h-3 w-3 text-gray-500" />;
  }
};

const getAlertIcon = (severity: AlertData['severity']) => {
  switch (severity) {
    case 'critical':
      return <AlertTriangle className="h-4 w-4 text-red-500" />;
    case 'warning':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    case 'info':
      return <CheckCircle className="h-4 w-4 text-blue-500" />;
    default:
      return <AlertTriangle className="h-4 w-4 text-gray-500" />;
  }
};

const getAlertBadgeVariant = (status: AlertData['status']) => {
  switch (status) {
    case 'active':
      return 'destructive';
    case 'acknowledged':
      return 'secondary';
    case 'resolved':
      return 'outline';
    default:
      return 'secondary';
  }
};

const formatChange = (change: number, unit: string): string => {
  const sign = change > 0 ? '+' : '';
  return `${sign}${change.toFixed(1)}${unit}`;
};

const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  
  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

// Simple chart component (for demonstration)
const SimpleLineChart: React.FC<{
  data: ChartDataPoint[];
  className?: string;
}> = ({ data, className }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((maxValue - point.value) / range) * 100;
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <div className={cn('w-full h-24 relative', className)}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          points={points}
          className="text-blue-500"
        />
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          fill="url(#chartGradient)"
          points={`0,100 ${points} 100,100`}
          className="text-blue-500"
        />
      </svg>
    </div>
  );
};

// Metric Card Component
const MetricCard: React.FC<{
  metric: MetricData;
  onClick?: (metric: MetricData) => void;
}> = ({ metric, onClick }) => {
  const chartData = generateMockChartData(24);
  
  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        onClick && 'hover:bg-muted/50'
      )}
      onClick={() => onClick?.(metric)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getMetricIcon(metric.category)}
            <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
          </div>
          {metric.provider && (
            <div
              className={cn(
                'w-4 h-4 rounded flex items-center justify-center',
                `bg-gradient-to-r ${getProviderGradient(metric.provider)}`
              )}
            >
              <span className="text-white text-xs font-bold uppercase">
                {metric.provider === 'gcp' ? 'G' : metric.provider.slice(0, 1)}
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">
              {metric.value.toLocaleString()}
              <span className="text-sm font-normal">{metric.unit}</span>
            </span>
            <div className="flex items-center gap-1">
              {getChangeIcon(metric.changeType)}
              <span className="text-xs text-muted-foreground">
                {formatChange(metric.change, metric.unit)} from last hour
              </span>
            </div>
          </div>
          
          <SimpleLineChart data={chartData} />
          
          {metric.target && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Target: {metric.target}{metric.unit}</span>
                <span>{Math.round((metric.value / metric.target) * 100)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    metric.value >= metric.target ? 'bg-red-500' : 'bg-green-500'
                  )}
                  style={{ 
                    width: `${Math.min((metric.value / metric.target) * 100, 100)}%` 
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Alert Card Component
const AlertCard: React.FC<{
  alert: AlertData;
  onAction?: (action: string, alert: AlertData) => void;
}> = ({ alert, onAction }) => {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {getAlertIcon(alert.severity)}
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium text-sm">{alert.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {alert.description}
                </p>
              </div>
              <Badge variant={getAlertBadgeVariant(alert.status)}>
                {alert.status}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div
                    className={cn(
                      'w-3 h-3 rounded flex items-center justify-center',
                      `bg-gradient-to-r ${getProviderGradient(alert.provider)}`
                    )}
                  >
                    <span className="text-white text-xs font-bold uppercase">
                      {alert.provider === 'gcp' ? 'G' : alert.provider.slice(0, 1)}
                    </span>
                  </div>
                  <span>{alert.service}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatTimeAgo(alert.timestamp)}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                {alert.status === 'active' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onAction?.('acknowledge', alert)}
                  >
                    Acknowledge
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onAction?.('resolve', alert)}
                >
                  Resolve
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const MonitoringDashboard: React.FC<MonitoringDashboardProps> = ({
  metrics = mockMetrics,
  alerts = mockAlerts,
  provider,
  timeRange = '24h',
  className,
  onMetricClick,
  onAlertAction,
  onRefresh,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Filter data by provider if specified
  const filteredMetrics = provider 
    ? metrics.filter(metric => metric.provider === provider)
    : metrics;
    
  const filteredAlerts = provider 
    ? alerts.filter(alert => alert.provider === provider)
    : alerts;

  // Filter by category
  const categoryFilteredMetrics = selectedCategory === 'all'
    ? filteredMetrics
    : filteredMetrics.filter(metric => metric.category === selectedCategory);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastRefresh(new Date());
    onRefresh?.();
    setIsRefreshing(false);
  };

  const categories = [
    { id: 'all', label: 'All Metrics', icon: BarChart3 },
    { id: 'performance', label: 'Performance', icon: Activity },
    { id: 'cost', label: 'Cost', icon: DollarSign },
    { id: 'usage', label: 'Usage', icon: Users },
    { id: 'availability', label: 'Availability', icon: CheckCircle }
  ];

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Monitoring Dashboard</h2>
          <p className="text-muted-foreground">
            Real-time metrics and performance analytics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-muted-foreground">
            Last updated: {formatTimeAgo(lastRefresh)}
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
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="shrink-0"
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {category.label}
                </Button>
              );
            })}
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryFilteredMetrics.map((metric) => (
              <MetricCard
                key={metric.id}
                metric={metric}
                onClick={onMetricClick}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* CPU Usage Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  CPU Usage Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SimpleLineChart data={generateMockChartData(24)} />
              </CardContent>
            </Card>

            {/* Memory Usage Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-4 w-4" />
                  Memory Usage Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SimpleLineChart data={generateMockChartData(24)} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Active Alerts</h3>
            <Badge variant="secondary">{filteredAlerts.length} total</Badge>
          </div>
          
          <div className="space-y-3">
            {filteredAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAction={onAlertAction}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cost Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Cost Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">$2,847.50</div>
                    <div className="text-sm text-muted-foreground">This month</div>
                  </div>
                  <SimpleLineChart data={generateMockChartData(30)} />
                </div>
              </CardContent>
            </Card>

            {/* Resource Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-4 w-4" />
                  Resource Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Compute', 'Storage', 'Network', 'Database'].map((resource, index) => {
                    const percentage = [45, 25, 20, 10][index];
                    return (
                      <div key={resource} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{resource}</span>
                          <span>{percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MonitoringDashboard;
