import React, { useState, useEffect } from "react";
import { CloudResource, MonitoringMetric, Alert, AuditLog } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { 
  ArrowLeft, 
  Server, 
  Database, 
  HardDrive, 
  Network,
  Play,
  Square,
  RefreshCw,
  Settings,
  Activity,
  DollarSign,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle,
  History
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";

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
  healthy: 'text-green-600',
  warning: 'text-yellow-600',
  critical: 'text-red-600'
};

// Mock metrics data
const generateMetrics = () => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: i,
    cpu: Math.random() * 80 + 10,
    memory: Math.random() * 70 + 20,
    network: Math.random() * 100 + 50,
    disk: Math.random() * 60 + 15
  }));
};

// Mock cost data
const generateCostData = () => {
  return Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    cost: Math.random() * 10 + 5
  }));
};

export default function Resource() {
  const [resource, setResource] = useState(null);
  const [metrics, setMetrics] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [costData, setCostData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const resourceId = urlParams.get('id');
    if (resourceId) {
      loadResourceData(resourceId);
    }
  }, []);

  const loadResourceData = async (resourceId) => {
    setLoading(true);
    try {
      const [resourceData, alertsData, auditData] = await Promise.all([
        CloudResource.list().then(resources => resources.find(r => r.id === resourceId)),
        Alert.filter({ resource_id: resourceId }, '-created_date'),
        AuditLog.filter({ resource_id: resourceId }, '-created_date', 20)
      ]);
      
      setResource(resourceData);
      setAlerts(alertsData);
      setAuditLogs(auditData);
      setMetrics(generateMetrics());
      setCostData(generateCostData());
    } catch (error) {
      console.error('Error loading resource data:', error);
    }
    setLoading(false);
  };

  const handleResourceAction = (action) => {
    console.log(`${action} action triggered for ${resource?.name}`);
    // Here you would implement actual cloud provider actions
  };

  if (loading || !resource) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="h-64 bg-gray-200 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  const IconComponent = typeIcons[resource.type];
  const currentMetrics = metrics[metrics.length - 1] || {};

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Resources')}>
              <Button variant="outline" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <IconComponent className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{resource.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={statusColors[resource.status]}>
                    {resource.status}
                  </Badge>
                  <span className={`text-sm ${healthColors[resource.health]}`}>
                    {resource.health}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{resource.provider.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleResourceAction('start')}>
              <Play className="w-4 h-4 mr-2" />
              Start
            </Button>
            <Button variant="outline" onClick={() => handleResourceAction('stop')}>
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
            <Button variant="outline" onClick={() => handleResourceAction('restart')}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Restart
            </Button>
            <Button variant="outline" onClick={() => handleResourceAction('configure')}>
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>

        {/* Resource Details Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="configuration">Configuration</TabsTrigger>
            <TabsTrigger value="costs">Costs</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Resource Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <Activity className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Current CPU Usage</p>
                      <p className="text-2xl font-bold">{Math.round(currentMetrics.cpu || 0)}%</p>
                      <Progress value={currentMetrics.cpu || 0} className="mt-2 h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <DollarSign className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Monthly Cost</p>
                      <p className="text-2xl font-bold">${resource.cost_per_month}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        ${(resource.cost_per_month / 30).toFixed(2)}/day
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-xl">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Uptime</p>
                      <p className="text-2xl font-bold">99.9%</p>
                      <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Resource Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Resource Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Instance Type</p>
                      <p className="font-medium">{resource.instance_type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Region</p>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <p className="font-medium">{resource.region}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Created</p>
                      <p className="font-medium">
                        {format(new Date(resource.created_date), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Provider</p>
                      <p className="font-medium uppercase">{resource.provider}</p>
                    </div>
                  </div>
                  
                  {resource.specs && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-500 mb-2">Specifications</p>
                      <div className="bg-gray-50 p-3 rounded-lg space-y-1">
                        {resource.specs.cpu && <p className="text-sm">CPU: {resource.specs.cpu}</p>}
                        {resource.specs.memory && <p className="text-sm">Memory: {resource.specs.memory}</p>}
                        {resource.specs.storage && <p className="text-sm">Storage: {resource.specs.storage}</p>}
                        {resource.specs.network && <p className="text-sm">Network: {resource.specs.network}</p>}
                      </div>
                    </div>
                  )}
                  
                  {resource.tags && resource.tags.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-500 mb-2">Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {resource.tags.map((tag, index) => (
                          <Badge key={index} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.filter(a => !a.resolved_at).slice(0, 5).map((alert) => (
                      <div key={alert.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{alert.message}</span>
                          <Badge className={
                            alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                            alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                            alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }>
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-500">
                          {format(new Date(alert.created_date), 'MMM d, yyyy HH:mm')}
                        </p>
                      </div>
                    ))}
                    {alerts.filter(a => !a.resolved_at).length === 0 && (
                      <div className="text-center py-4 text-gray-500">
                        <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                        <p className="text-sm">No active alerts</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>CPU & Memory Usage (24h)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={metrics}>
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
                  <CardTitle>Network & Disk I/O (24h)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={metrics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Line 
                          type="monotone" 
                          dataKey="network" 
                          stroke="#f59e0b" 
                          strokeWidth={2}
                          name="Network MB/s"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="disk" 
                          stroke="#8b5cf6" 
                          strokeWidth={2}
                          name="Disk %"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="configuration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuration Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Configuration management is coming soon. You'll be able to modify resource settings,
                    environment variables, and scaling parameters directly from this interface.
                  </p>
                  <Button variant="outline" disabled>
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Configuration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="costs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Cost Analysis (30 days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Bar dataKey="cost" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Total (30 days)</p>
                    <p className="text-lg font-bold">${(costData.reduce((sum, day) => sum + day.cost, 0)).toFixed(2)}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Average/day</p>
                    <p className="text-lg font-bold">${(costData.reduce((sum, day) => sum + day.cost, 0) / 30).toFixed(2)}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Projected monthly</p>
                    <p className="text-lg font-bold">${resource.cost_per_month}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Audit Log
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          log.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                        <div>
                          <p className="font-medium text-sm capitalize">{log.action}</p>
                          <p className="text-xs text-gray-500">
                            {format(new Date(log.created_date), 'MMM d, yyyy HH:mm')}
                          </p>
                        </div>
                      </div>
                      <Badge className={log.status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {log.status}
                      </Badge>
                    </div>
                  ))}
                  {auditLogs.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <History className="w-12 h-12 mx-auto mb-4 opacity-30" />
                      <p>No audit logs found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}