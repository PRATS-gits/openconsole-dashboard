/**
 * Real-time Analytics Component
 * OpenConsole Dashboard - Live Data Visualizations
 */

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown,
  Zap,
  Server,
  Database,
  Globe,
  DollarSign,
  Users,
  Monitor,
  Wifi,
  HardDrive,
  Cpu,
  MemoryStick,
  Play,
  Pause,
  Square,
  RotateCcw
} from 'lucide-react';
import type { CloudProviderType } from '@/types/providers';
import { getProviderColor, getProviderGradient } from '@/data/cloud-providers';
import { cn } from '@/lib/utils';

export interface RealTimeMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
  provider?: CloudProviderType;
  category: 'cpu' | 'memory' | 'network' | 'storage' | 'cost' | 'requests';
  threshold?: {
    warning: number;
    critical: number;
  };
}

export interface TimeSeriesData {
  timestamp: Date;
  values: Record<string, number>;
}

export interface RealtimeAnalyticsProps {
  provider?: CloudProviderType;
  updateInterval?: number; // in seconds
  maxDataPoints?: number;
  className?: string;
  onMetricAlert?: (metric: RealTimeMetric) => void;
}

// Real-time data generator
const generateRealtimeData = (baseValue: number, variance: number = 10): number => {
  const trend = Math.sin(Date.now() / 60000) * 5; // 1-minute cycle
  const noise = (Math.random() - 0.5) * variance;
  const spike = Math.random() < 0.05 ? Math.random() * 20 : 0; // 5% chance of spike
  
  return Math.max(0, Math.min(100, baseValue + trend + noise + spike));
};

// Initial metric definitions
const metricDefinitions: Omit<RealTimeMetric, 'value' | 'timestamp'>[] = [
  {
    id: 'cpu-usage',
    name: 'CPU Usage',
    unit: '%',
    category: 'cpu',
    provider: 'aws',
    threshold: { warning: 70, critical: 90 }
  },
  {
    id: 'memory-usage',
    name: 'Memory Usage',
    unit: '%',
    category: 'memory',
    provider: 'aws',
    threshold: { warning: 80, critical: 95 }
  },
  {
    id: 'network-io',
    name: 'Network I/O',
    unit: 'MB/s',
    category: 'network',
    provider: 'gcp',
    threshold: { warning: 100, critical: 150 }
  },
  {
    id: 'disk-usage',
    name: 'Disk Usage',
    unit: '%',
    category: 'storage',
    provider: 'azure',
    threshold: { warning: 85, critical: 95 }
  },
  {
    id: 'requests-per-sec',
    name: 'Requests/sec',
    unit: 'req/s',
    category: 'requests',
    provider: 'aws',
    threshold: { warning: 1000, critical: 1500 }
  },
  {
    id: 'cost-per-hour',
    name: 'Cost/Hour',
    unit: '$/hr',
    category: 'cost',
    threshold: { warning: 50, critical: 100 }
  }
];

// Helper functions
const getMetricIcon = (category: RealTimeMetric['category']) => {
  switch (category) {
    case 'cpu':
      return <Cpu className="h-4 w-4" />;
    case 'memory':
      return <MemoryStick className="h-4 w-4" />;
    case 'network':
      return <Wifi className="h-4 w-4" />;
    case 'storage':
      return <HardDrive className="h-4 w-4" />;
    case 'requests':
      return <Globe className="h-4 w-4" />;
    case 'cost':
      return <DollarSign className="h-4 w-4" />;
    default:
      return <Activity className="h-4 w-4" />;
  }
};

const getThresholdColor = (value: number, threshold?: RealTimeMetric['threshold']) => {
  if (!threshold) return 'text-blue-500';
  
  if (value >= threshold.critical) return 'text-red-500';
  if (value >= threshold.warning) return 'text-yellow-500';
  return 'text-green-500';
};

const getThresholdBadge = (value: number, threshold?: RealTimeMetric['threshold']) => {
  if (!threshold) return null;
  
  if (value >= threshold.critical) {
    return <Badge variant="destructive" className="h-5">Critical</Badge>;
  }
  if (value >= threshold.warning) {
    return <Badge variant="secondary" className="h-5 bg-yellow-100 text-yellow-800">Warning</Badge>;
  }
  return <Badge variant="outline" className="h-5 border-green-200 text-green-700">Normal</Badge>;
};

// Real-time chart component
const RealtimeChart: React.FC<{
  data: TimeSeriesData[];
  metricId: string;
  color?: string;
  threshold?: RealTimeMetric['threshold'];
  className?: string;
}> = ({ data, metricId, color = 'rgb(59 130 246)', threshold, className }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  
  if (data.length === 0) return null;
  
  const values = data.map(d => d.values[metricId] || 0);
  const maxValue = Math.max(...values, threshold?.critical || 100);
  const minValue = Math.min(...values, 0);
  const range = maxValue - minValue || 1;
  
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 100;
    const y = ((maxValue - value) / range) * 80 + 10; // 10% padding
    return `${x},${y}`;
  }).join(' ');
  
  const warningY = threshold?.warning 
    ? ((maxValue - threshold.warning) / range) * 80 + 10
    : null;
    
  const criticalY = threshold?.critical 
    ? ((maxValue - threshold.critical) / range) * 80 + 10
    : null;
  
  return (
    <div className={cn('w-full h-32 relative', className)}>
      <svg 
        ref={svgRef}
        className="w-full h-full" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        {/* Threshold lines */}
        {warningY && (
          <line
            x1="0"
            y1={warningY}
            x2="100"
            y2={warningY}
            stroke="rgb(234 179 8)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            opacity="0.7"
          />
        )}
        {criticalY && (
          <line
            x1="0"
            y1={criticalY}
            x2="100"
            y2={criticalY}
            stroke="rgb(239 68 68)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            opacity="0.7"
          />
        )}
        
        {/* Data line */}
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          points={points}
          className="drop-shadow-sm"
        />
        
        {/* Fill area */}
        <defs>
          <linearGradient id={`gradient-${metricId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          fill={`url(#gradient-${metricId})`}
          points={`0,90 ${points} 100,90`}
        />
        
        {/* Current value indicator */}
        {values.length > 0 && (
          <circle
            cx="100"
            cy={((maxValue - values[values.length - 1]) / range) * 80 + 10}
            r="1.5"
            fill={color}
            className="drop-shadow-sm"
          />
        )}
      </svg>
      
      {/* Value labels */}
      <div className="absolute top-1 right-1 text-xs font-mono bg-background/90 px-1 rounded">
        {values[values.length - 1]?.toFixed(1)}
      </div>
      
      {/* Threshold labels */}
      {threshold && (
        <div className="absolute right-1 text-xs space-y-0.5" style={{ top: '50%', transform: 'translateY(-50%)' }}>
          {threshold.critical && (
            <div className="text-red-500 font-mono bg-background/90 px-1 rounded">
              C: {threshold.critical}
            </div>
          )}
          {threshold.warning && (
            <div className="text-yellow-500 font-mono bg-background/90 px-1 rounded">
              W: {threshold.warning}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Metric card for real-time display
const RealtimeMetricCard: React.FC<{
  metric: RealTimeMetric;
  data: TimeSeriesData[];
  isLive: boolean;
}> = ({ metric, data, isLive }) => {
  const trend = data.length >= 2 
    ? data[data.length - 1].values[metric.id] - data[data.length - 2].values[metric.id]
    : 0;
    
  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getMetricIcon(metric.category)}
            <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {isLive && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-muted-foreground">LIVE</span>
              </div>
            )}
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
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className={cn(
                'text-2xl font-bold',
                getThresholdColor(metric.value, metric.threshold)
              )}>
                {metric.value.toFixed(1)}
                <span className="text-sm font-normal">{metric.unit}</span>
              </span>
              <div className="flex items-center gap-1">
                {trend > 0 ? (
                  <TrendingUp className="h-3 w-3 text-red-500" />
                ) : trend < 0 ? (
                  <TrendingDown className="h-3 w-3 text-green-500" />
                ) : (
                  <Activity className="h-3 w-3 text-gray-500" />
                )}
                <span className="text-xs text-muted-foreground">
                  {trend > 0 ? '+' : ''}{trend.toFixed(1)}{metric.unit}
                </span>
              </div>
            </div>
            {getThresholdBadge(metric.value, metric.threshold)}
          </div>
          
          <RealtimeChart
            data={data}
            metricId={metric.id}
            color={getProviderColor(metric.provider || 'aws')}
            threshold={metric.threshold}
          />
          
          <div className="text-xs text-muted-foreground">
            Updated: {metric.timestamp.toLocaleTimeString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const RealtimeAnalytics: React.FC<RealtimeAnalyticsProps> = ({
  provider,
  updateInterval = 5,
  maxDataPoints = 50,
  className,
  onMetricAlert,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [metrics, setMetrics] = useState<RealTimeMetric[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('5m');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize metrics
  useEffect(() => {
    const initialMetrics = metricDefinitions.map(def => ({
      ...def,
      value: generateRealtimeData(50, 10),
      timestamp: new Date()
    }));
    
    setMetrics(initialMetrics);
    
    const initialData: TimeSeriesData = {
      timestamp: new Date(),
      values: Object.fromEntries(
        initialMetrics.map(metric => [metric.id, metric.value])
      )
    };
    
    setTimeSeriesData([initialData]);
  }, []);

  // Update metrics in real-time
  const updateMetrics = () => {
    const now = new Date();
    
    setMetrics(prevMetrics => 
      prevMetrics.map(metric => {
        const baseValue = metric.category === 'cost' ? 25 : 50;
        const variance = metric.category === 'cost' ? 5 : 15;
        const newValue = generateRealtimeData(baseValue, variance);
        
        // Check for alerts
        if (metric.threshold && newValue >= metric.threshold.critical) {
          onMetricAlert?.({ ...metric, value: newValue, timestamp: now });
        }
        
        return {
          ...metric,
          value: newValue,
          timestamp: now
        };
      })
    );
    
    setTimeSeriesData(prevData => {
      const newDataPoint: TimeSeriesData = {
        timestamp: now,
        values: Object.fromEntries(
          metrics.map(metric => [
            metric.id, 
            metric.category === 'cost' 
              ? generateRealtimeData(25, 5)
              : generateRealtimeData(50, 15)
          ])
        )
      };
      
      const updatedData = [...prevData, newDataPoint];
      
      // Keep only the latest data points
      if (updatedData.length > maxDataPoints) {
        return updatedData.slice(-maxDataPoints);
      }
      
      return updatedData;
    });
  };

  // Start/stop real-time updates
  const toggleMonitoring = () => {
    if (isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setIsRunning(false);
    } else {
      intervalRef.current = setInterval(updateMetrics, updateInterval * 1000);
      setIsRunning(true);
    }
  };

  const resetData = () => {
    setTimeSeriesData(timeSeriesData.slice(-1)); // Keep only latest point
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Filter metrics by provider
  const filteredMetrics = provider 
    ? metrics.filter(metric => metric.provider === provider)
    : metrics;

  const timeRangeOptions = [
    { value: '1m', label: '1 Minute' },
    { value: '5m', label: '5 Minutes' },
    { value: '15m', label: '15 Minutes' },
    { value: '1h', label: '1 Hour' }
  ];

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Real-time Analytics</h2>
          <p className="text-muted-foreground">
            Live monitoring with {updateInterval}s updates
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {timeRangeOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={resetData}
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          
          <Button 
            variant={isRunning ? "secondary" : "default"} 
            size="sm"
            onClick={toggleMonitoring}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-3 h-3 rounded-full',
            isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
          )} />
          <span className="text-sm font-medium">
            {isRunning ? 'Monitoring Active' : 'Monitoring Paused'}
          </span>
        </div>
        <div className="text-sm text-muted-foreground">
          {timeSeriesData.length} data points collected
        </div>
        <div className="text-sm text-muted-foreground">
          Update interval: {updateInterval}s
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMetrics.map((metric) => (
          <RealtimeMetricCard
            key={metric.id}
            metric={metric}
            data={timeSeriesData}
            isLive={isRunning}
          />
        ))}
      </div>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-4 w-4" />
            System Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Normal', 'Warning', 'Critical', 'Offline'].map((status, index) => {
              const count = [
                filteredMetrics.filter(m => !m.threshold || m.value < m.threshold.warning).length,
                filteredMetrics.filter(m => m.threshold && m.value >= m.threshold.warning && m.value < m.threshold.critical).length,
                filteredMetrics.filter(m => m.threshold && m.value >= m.threshold.critical).length,
                0
              ][index];
              
              const colors = ['text-green-600', 'text-yellow-600', 'text-red-600', 'text-gray-600'];
              
              return (
                <div key={status} className="text-center">
                  <div className={cn('text-2xl font-bold', colors[index])}>
                    {count}
                  </div>
                  <div className="text-sm text-muted-foreground">{status}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealtimeAnalytics;
