/**
 * ResourceTable - Recreation of Base44 ResourceTable Component
 * Professional data table with sorting, pagination, row selection, and bulk operations
 * 
 * @description Advanced resource management table with comprehensive features:
 * - Multi-row selection with bulk operations
 * - Column sorting and pagination
 * - Health and status indicators
 * - Provider-specific theming
 * - Responsive design with proper accessibility
 */

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  Shield,
  MapPin, 
  MoreHorizontal,
  Play,
  Square,
  RefreshCw,
  Eye,
  Settings,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Trash2
} from 'lucide-react';

import { CloudResource } from '@/data/mockResources';

// TypeScript interfaces for component props
interface SortConfig {
  field: keyof CloudResource | null;
  direction: 'asc' | 'desc';
}

interface ResourceTableProps {
  resources: CloudResource[];
  selectedResources: CloudResource[];
  onSelectionChange: (selected: CloudResource[]) => void;
  onResourceAction: (action: string, resource: CloudResource) => void;
  sortConfig: SortConfig;
  onSort: (config: SortConfig) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  isLoading?: boolean;
}

// Resource type icons mapping
const typeIcons = {
  compute: Server,
  storage: HardDrive,
  database: Database,
  network: Network,
  security: Shield
};

// Status color mapping
const statusColors = {
  running: 'bg-green-100 text-green-800 border-green-200',
  stopped: 'bg-gray-100 text-gray-800 border-gray-200',
  error: 'bg-red-100 text-red-800 border-red-200',
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200'
};

// Health color mapping
const healthColors = {
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500'
};

// Provider color mapping
const providerColors = {
  aws: 'text-orange-600',
  gcp: 'text-blue-600',
  azure: 'text-cyan-600'
};

export function ResourceTable({
  resources,
  selectedResources,
  onSelectionChange,
  onResourceAction,
  sortConfig,
  onSort,
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  isLoading = false
}: ResourceTableProps) {
  const [selectAll, setSelectAll] = useState(false);

  // Handle select all checkbox
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      onSelectionChange(resources);
    } else {
      onSelectionChange([]);
    }
  };

  // Handle individual row selection
  const handleRowSelect = (resource: CloudResource, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedResources, resource]);
    } else {
      onSelectionChange(selectedResources.filter(r => r.id !== resource.id));
    }
  };

  // Handle column sorting
  const handleSort = (field: keyof CloudResource) => {
    const direction = sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    onSort({ field, direction });
  };

  // Get sort icon for column headers
  const getSortIcon = (field: keyof CloudResource) => {
    if (sortConfig.field !== field) {
      return <ArrowUpDown className="w-4 h-4 opacity-30" />;
    }
    return (
      <ArrowUpDown 
        className={`w-4 h-4 ${sortConfig.direction === 'asc' ? 'rotate-180' : ''} transition-transform`} 
      />
    );
  };

  // Check if resource is selected
  const isResourceSelected = (resource: CloudResource): boolean => {
    return selectedResources.some(r => r.id === resource.id);
  };

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Generate pagination info
  const startRecord = (currentPage - 1) * pageSize + 1;
  const endRecord = Math.min(currentPage * pageSize, resources.length);
  const totalRecords = resources.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold">
            Resources ({totalRecords} total)
          </CardTitle>
          
          {selectedResources.length > 0 && (
            <Badge variant="secondary" className="text-sm">
              {selectedResources.length} selected
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading resources...</p>
            </div>
          </div>
        ) : resources.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No resources found</p>
          </div>
        ) : (
          <>
            {/* Main Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    {/* Select All Checkbox */}
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectAll}
                        onCheckedChange={handleSelectAll}
                        aria-label="Select all resources"
                      />
                    </TableHead>
                    
                    {/* Resource Name */}
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('name')}
                      >
                        Resource
                        {getSortIcon('name')}
                      </Button>
                    </TableHead>
                    
                    {/* Type */}
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('type')}
                      >
                        Type
                        {getSortIcon('type')}
                      </Button>
                    </TableHead>
                    
                    {/* Provider */}
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('provider')}
                      >
                        Provider
                        {getSortIcon('provider')}
                      </Button>
                    </TableHead>
                    
                    {/* Status */}
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('status')}
                      >
                        Status
                        {getSortIcon('status')}
                      </Button>
                    </TableHead>
                    
                    {/* Health */}
                    <TableHead>Health</TableHead>
                    
                    {/* Region */}
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('region')}
                      >
                        Region
                        {getSortIcon('region')}
                      </Button>
                    </TableHead>
                    
                    {/* Cost */}
                    <TableHead className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                        onClick={() => handleSort('cost_per_month')}
                      >
                        Monthly Cost
                        {getSortIcon('cost_per_month')}
                      </Button>
                    </TableHead>
                    
                    {/* Actions */}
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                
                <TableBody>
                  {resources.map((resource) => {
                    const Icon = typeIcons[resource.type];
                    const isSelected = isResourceSelected(resource);
                    
                    return (
                      <TableRow 
                        key={resource.id}
                        className={`hover:bg-muted/50 ${isSelected ? 'bg-muted/30' : ''}`}
                      >
                        {/* Selection Checkbox */}
                        <TableCell>
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={(checked) => handleRowSelect(resource, checked as boolean)}
                            aria-label={`Select ${resource.name}`}
                          />
                        </TableCell>
                        
                        {/* Resource Name & Type Icon */}
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0 p-2 rounded-lg bg-muted">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium truncate">{resource.name}</div>
                              <div className="text-sm text-muted-foreground truncate">
                                {resource.instance_type}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        {/* Type */}
                        <TableCell>
                          <span className="capitalize text-sm">{resource.type}</span>
                        </TableCell>
                        
                        {/* Provider */}
                        <TableCell>
                          <span className={`font-medium uppercase text-sm ${providerColors[resource.provider]}`}>
                            {resource.provider}
                          </span>
                        </TableCell>
                        
                        {/* Status */}
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${statusColors[resource.status]}`}
                          >
                            {resource.status}
                          </Badge>
                        </TableCell>
                        
                        {/* Health */}
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${healthColors[resource.health]}`} />
                            <span className="capitalize text-sm">{resource.health}</span>
                          </div>
                        </TableCell>
                        
                        {/* Region */}
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            {resource.region}
                          </div>
                        </TableCell>
                        
                        {/* Cost */}
                        <TableCell className="text-right font-mono text-sm">
                          {formatCurrency(resource.cost_per_month)}
                        </TableCell>
                        
                        {/* Actions Menu */}
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                                <span className="sr-only">Open menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => onResourceAction('view', resource)}
                                className="cursor-pointer"
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              
                              {resource.status === 'stopped' && (
                                <DropdownMenuItem 
                                  onClick={() => onResourceAction('start', resource)}
                                  className="cursor-pointer"
                                >
                                  <Play className="w-4 h-4 mr-2" />
                                  Start
                                </DropdownMenuItem>
                              )}
                              
                              {resource.status === 'running' && (
                                <>
                                  <DropdownMenuItem 
                                    onClick={() => onResourceAction('stop', resource)}
                                    className="cursor-pointer"
                                  >
                                    <Square className="w-4 h-4 mr-2" />
                                    Stop
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => onResourceAction('restart', resource)}
                                    className="cursor-pointer"
                                  >
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Restart
                                  </DropdownMenuItem>
                                </>
                              )}
                              
                              <DropdownMenuItem 
                                onClick={() => onResourceAction('configure', resource)}
                                className="cursor-pointer"
                              >
                                <Settings className="w-4 h-4 mr-2" />
                                Configure
                              </DropdownMenuItem>
                              
                              <DropdownMenuSeparator />
                              
                              <DropdownMenuItem 
                                onClick={() => onResourceAction('delete', resource)}
                                className="cursor-pointer text-destructive focus:text-destructive"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">
                  Showing {startRecord}-{endRecord} of {totalRecords} resources
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    <span className="text-sm">Page</span>
                    <Badge variant="outline" className="px-2 py-1">
                      {currentPage} of {totalPages}
                    </Badge>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(totalPages)}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default ResourceTable;