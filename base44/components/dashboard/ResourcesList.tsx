import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
} from "@/components/ui/dropdown-menu";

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

const providerColors = {
  aws: 'text-orange-600',
  gcp: 'text-blue-600', 
  azure: 'text-cyan-600'
};

export default function ResourcesList({ resources, activeProvider, onResourceAction }) {
  const filteredResources = resources.filter(r => r.provider === activeProvider).slice(0, 10);

  const handleAction = (resource, action) => {
    onResourceAction && onResourceAction(resource, action);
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
                const IconComponent = typeIcons[resource.type];
                return (
                  <TableRow key={resource.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={`absolute -top-1 -right-1 w-3 h-3 ${healthColors[resource.health]} rounded-full`} />
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <IconComponent className="w-4 h-4 text-gray-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium">{resource.name}</p>
                          <p className="text-xs text-gray-500">{resource.instance_type}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {resource.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[resource.status]}>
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
                      <span className="font-mono text-sm">${resource.cost_per_month}</span>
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