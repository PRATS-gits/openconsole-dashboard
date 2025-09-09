import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle 
} from "lucide-react";

const resourceTypes = [
  { 
    type: 'compute', 
    title: 'Compute Instances', 
    icon: Server, 
    color: 'bg-blue-500',
    description: 'Virtual machines and containers'
  },
  { 
    type: 'storage', 
    title: 'Storage Buckets', 
    icon: HardDrive, 
    color: 'bg-green-500',
    description: 'Object storage and file systems'
  },
  { 
    type: 'database', 
    title: 'Databases', 
    icon: Database, 
    color: 'bg-purple-500',
    description: 'SQL and NoSQL databases'
  },
  { 
    type: 'network', 
    title: 'Network Resources', 
    icon: Network, 
    color: 'bg-orange-500',
    description: 'Load balancers and VPCs'
  }
];

export default function OverviewCards({ resources, activeProvider }) {
  const getResourcesByType = (type) => {
    return resources.filter(r => r.type === type && r.provider === activeProvider);
  };

  const getHealthStats = (typeResources) => {
    const healthy = typeResources.filter(r => r.health === 'healthy').length;
    const warning = typeResources.filter(r => r.health === 'warning').length;
    const critical = typeResources.filter(r => r.health === 'critical').length;
    const total = typeResources.length;
    
    return { healthy, warning, critical, total, healthPercentage: total ? (healthy / total) * 100 : 0 };
  };

  const getStatusIcon = (healthPercentage) => {
    if (healthPercentage >= 80) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (healthPercentage >= 50) return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
    return <XCircle className="w-4 h-4 text-red-500" />;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {resourceTypes.map(({ type, title, icon: Icon, color, description }) => {
        const typeResources = getResourcesByType(type);
        const { healthy, warning, critical, total, healthPercentage } = getHealthStats(typeResources);
        
        return (
          <Card key={type} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
            <div className={`absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 ${color} rounded-full opacity-5 group-hover:opacity-10 transition-opacity`} />
            <CardHeader className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-sm font-medium text-gray-600 mb-2">{title}</CardTitle>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-3xl font-bold">{total}</span>
                    {getStatusIcon(healthPercentage)}
                  </div>
                  <p className="text-xs text-gray-500">{description}</p>
                </div>
                <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
                  <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
                </div>
              </div>
              
              {total > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Health Status</span>
                    <span className="font-medium">{Math.round(healthPercentage)}%</span>
                  </div>
                  <Progress value={healthPercentage} className="h-2" />
                  
                  <div className="flex gap-4 text-xs mt-3">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600">{healthy} Healthy</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      <span className="text-gray-600">{warning} Warning</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-gray-600">{critical} Critical</span>
                    </div>
                  </div>
                </div>
              )}
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}