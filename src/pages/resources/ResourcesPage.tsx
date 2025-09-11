/**
 * ResourcesPage - Complete Phase 3 Resource Management Implementation
 * Integration of all resource components: AdvancedFilters, ResourceTable, BulkOperations, ExportDialog
 * 
 * @description Professional resource management interface with:
 * - Advanced multi-criteria filtering with real-time application
 * - Professional data table with sorting, pagination, and selection
 * - Bulk operations with contextual actions and confirmation dialogs
 * - Data export functionality with multiple formats and customization
 */

import { useState, useMemo } from 'react';
import { ResourceTable } from '@/components/resources/ResourceTable';
import { AdvancedFilters, FilterState } from '@/components/resources/AdvancedFilters';
import { BulkOperations } from '@/components/resources/BulkOperations';
import { ExportDialog } from '@/components/resources/ExportDialog';
import { mockResources, CloudResource } from '@/data/mockResources';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Server, 
  Download, 
  Filter,
  BarChart3,
  DollarSign,
  Activity,
  AlertTriangle
} from 'lucide-react';

export function ResourcesPage() {
  // State management
  const [selectedResources, setSelectedResources] = useState<CloudResource[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    field: keyof CloudResource | null;
    direction: 'asc' | 'desc';
  }>({ field: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    provider: '',
    type: '',
    status: '',
    health: [],
    regions: [],
    costMin: 0,
    costMax: 1000,
    dateFrom: undefined,
    dateTo: undefined,
    tags: []
  });

  // Pagination configuration
  const itemsPerPage = 10;

  // Apply filters to resources
  const filteredResources = useMemo(() => {
    let filtered = [...mockResources];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(resource =>
        resource.name.toLowerCase().includes(searchLower) ||
        resource.id.toLowerCase().includes(searchLower) ||
        resource.type.toLowerCase().includes(searchLower) ||
        resource.provider.toLowerCase().includes(searchLower)
      );
    }

    // Provider filter
    if (filters.provider) {
      filtered = filtered.filter(resource =>
        resource.provider === filters.provider
      );
    }

    // Resource type filter
    if (filters.type) {
      filtered = filtered.filter(resource =>
        resource.type === filters.type
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(resource =>
        resource.status === filters.status
      );
    }

    // Cost range filter
    if (filters.costMin !== undefined && filters.costMax !== undefined) {
      filtered = filtered.filter(resource =>
        resource.cost_per_month >= filters.costMin! && 
        resource.cost_per_month <= filters.costMax!
      );
    }

    // Health status filter
    if (filters.health && filters.health.length > 0) {
      filtered = filtered.filter(resource =>
        filters.health!.includes(resource.health)
      );
    }

    // Region filter
    if (filters.regions && filters.regions.length > 0) {
      filtered = filtered.filter(resource =>
        filters.regions!.includes(resource.region)
      );
    }

    // Tag filter
    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter(resource =>
        filters.tags!.some(tag => resource.tags?.includes(tag))
      );
    }

    return filtered;
  }, [filters]);

  // Apply sorting to filtered resources
  const sortedResources = useMemo(() => {
    if (!sortConfig.field) return filteredResources;
    
    return [...filteredResources].sort((a, b) => {
      const aValue = a[sortConfig.field!];
      const bValue = b[sortConfig.field!];

      if (aValue === undefined || bValue === undefined) {
        return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredResources, sortConfig]);

  // Apply pagination
  const paginatedResources = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedResources.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedResources, currentPage]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = filteredResources.length;
    const running = filteredResources.filter(r => r.status === 'running').length;
    const healthy = filteredResources.filter(r => r.health === 'healthy').length;
    const totalCost = filteredResources.reduce((sum, r) => sum + r.cost_per_month, 0);
    const errors = filteredResources.filter(r => r.status === 'error').length;

    return { total, running, healthy, totalCost, errors };
  }, [filteredResources]);

  // Event handlers
  const handleSort = (config: { field: keyof CloudResource | null; direction: 'asc' | 'desc' }) => {
    setSortConfig(config);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSelectedResources([]); // Clear selection when changing pages
  };

  const handleResourceSelection = (resources: CloudResource[]) => {
    setSelectedResources(resources);
  };

  const handleBulkAction = async (action: string, resources: CloudResource[], params?: any) => {
    console.log(`Executing bulk action: ${action}`, { resources, params });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update resource states based on action
    switch (action) {
      case 'start':
        // Simulate starting resources
        console.log(`Started ${resources.length} resources`);
        break;
      case 'stop':
        // Simulate stopping resources
        console.log(`Stopped ${resources.length} resources`);
        break;
      case 'restart':
        // Simulate restarting resources
        console.log(`Restarted ${resources.length} resources`);
        break;
      case 'delete':
        // Simulate deleting resources
        console.log(`Deleted ${resources.length} resources`);
        setSelectedResources([]);
        break;
      default:
        console.log(`Unknown action: ${action}`);
    }
  };

  const handleExport = async (config: any) => {
    console.log('Exporting resources with config:', config);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real implementation, this would trigger a file download
    console.log('Export completed');
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
    setSelectedResources([]); // Clear selection when filters change
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      provider: '',
      type: '',
      status: '',
      health: [],
      regions: [],
      costMin: 0,
      costMax: 1000,
      dateFrom: undefined,
      dateTo: undefined,
      tags: []
    });
    setCurrentPage(1);
    setSelectedResources([]);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Resources</h1>
          <p className="text-muted-foreground">
            Manage and monitor your cloud infrastructure resources across all providers.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <ExportDialog
            resources={filteredResources}
            selectedResources={selectedResources}
            onExport={handleExport}
            trigger={
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            }
          />
          <Button>
            <Server className="w-4 h-4 mr-2" />
            Add Resource
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {filteredResources.length !== mockResources.length && (
                <span>Filtered from {mockResources.length}</span>
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Running</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.running}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.running / stats.total) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Healthy</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.healthy}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.healthy / stats.total) * 100) : 0}% health rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalCost.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              ${(stats.totalCost / Math.max(stats.total, 1)).toFixed(2)} avg per resource
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.errors}</div>
            <p className="text-xs text-muted-foreground">
              {stats.errors > 0 ? 'Needs attention' : 'All healthy'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="w-5 h-5" />
            Filters
            {Object.values(filters).some(value => 
              value && (Array.isArray(value) ? value.length > 0 : true)
            ) && (
              <Badge variant="secondary" className="ml-2">
                Active
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AdvancedFilters
            filters={filters}
            onFiltersChange={handleFilterChange}
            onReset={handleResetFilters}
            resources={mockResources}
          />
        </CardContent>
      </Card>

      {/* Bulk Operations */}
      <BulkOperations
        selectedResources={selectedResources}
        onBulkAction={handleBulkAction}
        onClearSelection={() => setSelectedResources([])}
        onExport={() => handleExport({ format: 'csv', fields: ['name', 'id', 'provider'], filters: {}, options: {} })}
      />

      {/* Resource Table */}
      <Card>
        <CardContent className="p-0">
          <ResourceTable
            resources={paginatedResources}
            onSort={handleSort}
            sortConfig={sortConfig}
            onSelectionChange={handleResourceSelection}
            selectedResources={selectedResources}
            onResourceAction={(action, resource) => console.log('Resource action:', action, resource)}
            currentPage={currentPage}
            totalPages={Math.ceil(sortedResources.length / itemsPerPage)}
            onPageChange={handlePageChange}
            pageSize={itemsPerPage}
          />
        </CardContent>
      </Card>

      {/* Results Summary */}
      {filteredResources.length !== mockResources.length && (
        <div className="text-center text-sm text-muted-foreground">
          Showing {filteredResources.length} of {mockResources.length} total resources
        </div>
      )}
    </div>
  );
}

export default ResourcesPage;