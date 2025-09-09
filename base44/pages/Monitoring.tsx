
import React, { useState, useEffect, useCallback } from "react";
import { CloudResource, MonitoringMetric } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts";
import { 
  Activity, 
  Cpu, 
  HardDrive, 
  Wifi, 
  AlertTriangle,
  TrendingUp,
  Zap,
  Server,
  Database,
  Network
} from "lucide-react";
import ProviderSwitcher from "../components/dashboard/ProviderSwitcher";

const typeIcons = {
  compute: Server,
  storage: HardDrive,
  database: Database,
  network: Network
};

const statusColors = {
  running: 'bg-green-100 text-green-800',
  stopped: 'bg-gray-100 text-gray-800',
  error: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800'
};

const healthColors = {
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500'
};

// Mock real-time data
const generateMetricData = () => {
  const now = Date.now();
  return Array.from({ length: 24 }, (_, i) => ({
    time: new Date(now - (23 - i) * 3600000).getHours(),
    cpu: Math.random() * 80 + 10,
    memory: Math.random() * 70 + 20,
    disk: Math.random() * 60 + 15,
    network: Math.random() * 100 + 50
  }));
};

export default function Monitoring() {
  const [resources, setResources] = useState([]);
  const [activeProvider, setActiveProvider] = useState('aws');
  const [metricData, setMetricData] = useState(generateMetricData());

  const loadResources = useCallback(async () => {
    const data = await CloudResource.list('-created_date');
    setResources(data);
  }, []);

  useEffect(() => {
    loadResources();
    const interval = setInterval(() => {
      setMetricData(generateMetricData());
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [loadResources]);

  const getResourceCounts = () => {
    const counts = { aws: 0, gcp: 0, azure: 0 };
    resources.forEach(resource => {
      counts[resource.provider]++;
    });
    return counts;
  };

  const getAlerts = () => {
    return resources.filter(r => r.health === 'critical' || r.health === 'warning');
  };

  const getAverageMetric = (metricType) => {
    return metricData.reduce((sum, data) => sum + data[metricType], 0) / metricData.length;
  };

  const filteredResources = resources.filter(r => r.provider === activeProvider);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Monitoring</h1>
          <p className="text-gray-600">Real-time metrics and performance monitoring</p>
        </div>

        {/* Provider Switcher */}
        <ProviderSwitcher 
          activeProvider={activeProvider}
          onProviderChange={setActiveProvider}
          resourceCounts={getResourceCounts()}
        />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'CPU Usage', value: getAverageMetric('cpu'), icon: Cpu, color: 'text-blue-600' },
            { label: 'Memory Usage', value: getAverageMetric('memory'), icon: Zap, color: 'text-green-600' },
            { label: 'Disk Usage', value: getAverageMetric('disk'), icon: HardDrive, color: 'text-purple-600' },
            { label: 'Network I/O', value: getAverageMetric('network'), icon: Wifi, color: 'text-orange-600' }
          ].map((metric) => (
            <Card key={metric.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                    <p className="text-2xl font-bold mt-1">
                      {metric.label === 'Network I/O' ? 
                        `${Math.round(metric.value)} MB/s` : 
                        `${Math.round(metric.value)}%`
                      }
                    </p>
                  </div>
                  <metric.icon className={`w-8 h-8 ${metric.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                CPU & Memory Usage (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metricData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Line 
                      type="monotone" 
                      dataKey="cpu" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="CPU %"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="memory" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Memory %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wifi className="w-5 h-5" />
                Network Activity (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metricData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Area 
                      type="monotone" 
                      dataKey="network" 
                      stroke="#f59e0b" 
                      fill="#f59e0b" 
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts & Resource Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Resource Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Resource</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>CPU</TableHead>
                      <TableHead>Memory</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResources.slice(0, 8).map((resource) => {
                      const IconComponent = typeIcons[resource.type];
                      return (
                        <TableRow key={resource.id} className="hover:bg-gray-50">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-gray-50 rounded-lg">
                                {IconComponent && <IconComponent className="w-4 h-4 text-gray-600" />}
                              </div>
                              <span className="font-medium">{resource.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[resource.status]}>
                              {resource.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 ${healthColors[resource.health]} rounded-full`} />
                              <span className="text-sm capitalize">{resource.health}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{Math.round(Math.random() * 80 + 10)}%</span>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{Math.round(Math.random() * 70 + 20)}%</span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getAlerts().slice(0, 5).map((alert) => (
                  <div key={alert.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{alert.name}</span>
                      <Badge className={alert.health === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                        {alert.health}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      {alert.health === 'critical' ? 'Resource is experiencing critical issues' : 'Performance degradation detected'}
                    </p>
                  </div>
                ))}
                {getAlerts().length === 0 && (
                  <div className="text-center py-4 text-gray-500">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">All systems healthy!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
