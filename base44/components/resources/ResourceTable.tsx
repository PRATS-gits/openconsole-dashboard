import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  MapPin, 
  MoreHorizontal,
  Play,
  Square,
  RefreshCw,
  Eye,
  Settings,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight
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
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500'
};

export default function ResourceTable({ 
  resources,
  selectedResources,
  onSelectionChange,
  onResourceAction,
  sortConfig,
  onSort,
  currentPage,
  totalPages,
  onPageChange,
  pageSize
}) {
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    if (checked) {
      onSelectionChange(resources);
    } else {
      onSelectionChange([]);
    }
  };

  const handleRowSelect = (resource, checked) => {
    if (checked) {
      onSelectionChange([...selectedResources, resource]);
    } else {
      onSelectionChange(selectedResources.filter(r => r.id !== resource.id));
    }
  };

  const handleSort = (field) => {
    const direction = sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    onSort({ field, direction });
  };

  const getSortIcon = (field) => {
    if (sortConfig.field !== field) return <ArrowUpDown className="w-4 h-4 opacity-30" />;
    return <ArrowUpDown className={`w-4 h-4 ${sortConfig.direction === 'asc' ? 'rotate-180' : ''}`} />;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>
            Resources ({resources.length} total)
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => handleSort('name')} className="font-semibold p-0 h-auto">
                    Resource {getSortIcon('name')}
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => handleSort('type')} className="font-semibold p-0 h-auto">
                    Type {getSortIcon('type')}
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => handleSort('status')} className="font-semibold p-0 h-auto">
                    Status {getSortIcon('status')}
                  </Button>
                </TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => handleSort('cost_per_month')} className="font-semibold p-0 h-auto">
                    Cost/Month {getSortIcon('cost_per_month')}
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => handleSort('created_date')} className="font-semibold p-0 h-auto">
                    Created {getSortIcon('created_date')}
                  </Button>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => {
                const IconComponent = typeIcons[resource.type];
                const isSelected = selectedResources.some(r => r.id === resource.id);
                
                return (
                  <TableRow key={resource.id} className="hover:bg-gray-50">
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) => handleRowSelect(resource, checked)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={`absolute -top-1 -right-1 w-3 h-3 ${healthColors[resource.health]} rounded-full border-2 border-white`} />
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <IconComponent className="w-4 h-4 text-gray-600" />
                          </div>
                        </div>
                        <div>
                          <Link 
                            to={createPageUrl(`Resource?id=${resource.id}`)}
                            className="font-medium hover:text-blue-600"
                          >
                            {resource.name}
                          </Link>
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
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 ${healthColors[resource.health]} rounded-full`} />
                        <span className="text-sm capitalize">{resource.health}</span>
                      </div>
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
                      <span className="text-sm">
                        {format(new Date(resource.created_date), 'MMM d, yyyy')}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Link to={createPageUrl(`Resource?id=${resource.id}`)}>
                          <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onResourceAction(resource, 'start')}>
                              <Play className="w-4 h-4 mr-2" />
                              Start
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onResourceAction(resource, 'stop')}>
                              <Square className="w-4 h-4 mr-2" />
                              Stop
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onResourceAction(resource, 'restart')}>
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Restart
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onResourceAction(resource, 'configure')}>
                              <Settings className="w-4 h-4 mr-2" />
                              Configure
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {resources.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Server className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg mb-2">No resources found</p>
              <p className="text-sm">Try adjusting your filters or deploy your first resource</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}