import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  MapPin, 
  MoreHorizontal,
  Play,
  Square,
  RefreshCw
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface Resource {
  id: string;
  name: string;
  type: string;
  provider: string;
  region: string;
  status: string;
  cost?: { monthly: number; currency: string };
  instanceType?: string;
  machineType?: string;
  health?: string;
}

interface ResourcesListProps {
  resources: Resource[];
  activeProvider: string;
  onResourceAction?: (resource: Resource, action: string) => void;
}

const typeIcons = {
  compute: Server,
  storage: HardDrive,
  database: Database,
  network: Network
};

const statusColors = {
  online: 'bg-green-100 text-green-800',
  running: 'bg-green-100 text-green-800',
  offline: 'bg-gray-100 text-gray-800',
  stopped: 'bg-gray-100 text-gray-800', 
  error: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800'
};

const healthColors = {
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500'
};

const providerColors = {
  aws: 'text-orange-600',
  gcp: 'text-blue-600', 
  azure: 'text-cyan-600'
};

export default function ResourcesList({ 
  resources, 
  activeProvider, 
  onResourceAction 
}: ResourcesListProps) {
  const filteredResources = resources
    .filter(r => r.provider === activeProvider)
    .slice(0, 10);

  const handleAction = (resource: Resource, action: string) => {
    onResourceAction && onResourceAction(resource, action);
  };

  // Map status to health for compatibility
  const getHealthFromStatus = (status: string): string => {
    switch (status?.toLowerCase()) {
      case 'online':
      case 'running':
      case 'active':
        return 'healthy';
      case 'warning':
      case 'pending':
      case 'updating':
        return 'warning';
      case 'offline':
      case 'error':
      case 'failed':
      case 'critical':
        return 'critical';
      default:
        return 'healthy';
    }
  };

  // Get instance type from different provider formats
  const getInstanceType = (resource: Resource): string => {
    return resource.instanceType || resource.machineType || 'Standard';
  };

  // Format cost properly
  const formatCost = (resource: Resource): string => {
    if (resource.cost) {
      return `${resource.cost.currency}${resource.cost.monthly.toFixed(2)}`;
    }
    return 'N/A';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold">Recent Resources</CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Cost/Month</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResources.map((resource) => {
                const IconComponent = typeIcons[resource.type as keyof typeof typeIcons] || Server;
                const health = resource.health || getHealthFromStatus(resource.status);
                const instanceType = getInstanceType(resource);
                
                return (
                  <TableRow key={resource.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={`absolute -top-1 -right-1 w-3 h-3 ${healthColors[health as keyof typeof healthColors]} rounded-full`} />
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <IconComponent className="w-4 h-4 text-gray-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium">{resource.name}</p>
                          <p className="text-xs text-gray-500">{instanceType}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {resource.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[resource.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'}>
                        {resource.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-sm">{resource.region}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{formatCost(resource)}</span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction(resource, 'start')}>
                            <Play className="w-4 h-4 mr-2" />
                            Start
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction(resource, 'stop')}>
                            <Square className="w-4 h-4 mr-2" />
                            Stop
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction(resource, 'restart')}>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Restart
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredResources.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Server className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No resources found for {activeProvider.toUpperCase()}</p>
              <p className="text-sm">Deploy your first resource to get started</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
