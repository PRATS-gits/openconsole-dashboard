import React, { useState, useEffect, useCallback } from "react";
import { CloudResource, AuditLog, User } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Plus, Download, Filter } from "lucide-react";
import AdvancedFilters from "../components/resources/AdvancedFilters";
import BulkOperations from "../components/resources/BulkOperations";
import ResourceTable from "../components/resources/ResourceTable";
import ExportDialog from "../components/resources/ExportDialog";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [selectedResources, setSelectedResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [user, setUser] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({});
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(25);
  
  // Sorting states
  const [sortConfig, setSortConfig] = useState({ field: 'created_date', direction: 'desc' });

  useEffect(() => {
    loadResources();
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      console.error("Error loading user");
    }
  };

  const loadResources = async () => {
    setLoading(true);
    const data = await CloudResource.list('-created_date');
    setResources(data);
    setLoading(false);
  };

  const filterAndSortResources = useCallback(() => {
    let filtered = [...resources];
    
    // Apply filters
    if (filters.search) {
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        r.region.toLowerCase().includes(filters.search.toLowerCase()) ||
        r.instance_type?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    if (filters.provider && filters.provider !== 'all') {
      filtered = filtered.filter(r => r.provider === filters.provider);
    }
    
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(r => r.type === filters.type);
    }
    
    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(r => r.status === filters.status);
    }
    
    if (filters.health && filters.health.length > 0) {
      filtered = filtered.filter(r => filters.health.includes(r.health));
    }
    
    if (filters.regions && filters.regions.length > 0) {
      filtered = filtered.filter(r => filters.regions.includes(r.region));
    }
    
    if (filters.minCost) {
      filtered = filtered.filter(r => (r.cost_per_month || 0) >= parseFloat(filters.minCost));
    }
    
    if (filters.maxCost) {
      filtered = filtered.filter(r => (r.cost_per_month || 0) <= parseFloat(filters.maxCost));
    }
    
    if (filters.startDate) {
      filtered = filtered.filter(r => new Date(r.created_date) >= new Date(filters.startDate));
    }
    
    if (filters.endDate) {
      filtered = filtered.filter(r => new Date(r.created_date) <= new Date(filters.endDate));
    }
    
    // Apply sorting
    if (sortConfig.field) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.field];
        let bValue = b[sortConfig.field];
        
        if (sortConfig.field === 'created_date') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }
        
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    setFilteredResources(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [resources, filters, sortConfig]);

  useEffect(() => {
    filterAndSortResources();
  }, [filterAndSortResources]);

  // Pagination
  const totalPages = Math.ceil(filteredResources.length / pageSize);
  const paginatedResources = filteredResources.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleResourceAction = async (resource, action) => {
    try {
      // Log the action
      if (user) {
        await AuditLog.create({
          user_id: user.id,
          action: action,
          resource_id: resource.id,
          resource_type: resource.type,
          status: 'success',
          details: { resource_name: resource.name },
          ip_address: 'unknown'
        });
      }
      
      console.log(`${action} action triggered for ${resource.name}`);
      // Here you would implement actual cloud provider actions
      
      // Reload resources to reflect changes
      loadResources();
    } catch (error) {
      console.error(`Error performing ${action}:`, error);
    }
  };

  const handleBulkAction = async (action, resources, params = {}) => {
    try {
      for (const resource of resources) {
        if (user) {
          await AuditLog.create({
            user_id: user.id,
            action: action,
            resource_id: resource.id,
            resource_type: resource.type,
            status: 'success',
            details: { resource_name: resource.name, bulk_action: true },
            ip_address: 'unknown'
          });
        }
      }
      
      console.log(`Bulk ${action} triggered for ${resources.length} resources`);
      setSelectedResources([]);
      loadResources();
    } catch (error) {
      console.error(`Error performing bulk ${action}:`, error);
    }
  };

  const resetFilters = () => {
    setFilters({});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="h-32 bg-gray-200 rounded-lg" />
            <div className="h-64 bg-gray-200 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Resources</h1>
            <p className="text-gray-600">Manage and monitor your cloud resources</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline"
              onClick={() => setShowExportDialog(true)}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Deploy Resource
            </Button>
          </div>
        </div>

        {/* Advanced Filters */}
        <AdvancedFilters
          filters={filters}
          onFiltersChange={setFilters}
          onReset={resetFilters}
          resources={resources}
        />

        {/* Bulk Operations */}
        <BulkOperations
          selectedResources={selectedResources}
          onBulkAction={handleBulkAction}
          onClearSelection={() => setSelectedResources([])}
        />

        {/* Resource Table */}
        <ResourceTable
          resources={paginatedResources}
          selectedResources={selectedResources}
          onSelectionChange={setSelectedResources}
          onResourceAction={handleResourceAction}
          sortConfig={sortConfig}
          onSort={setSortConfig}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
        />

        {/* Export Dialog */}
        <ExportDialog
          open={showExportDialog}
          onClose={() => setShowExportDialog(false)}
          resources={filteredResources}
          selectedResources={selectedResources}
          onExport={(info) => console.log('Exported:', info)}
        />
      </div>
    </div>
  );
}