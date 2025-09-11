/**
 * ExportDialog - Recreation of Base44 ExportDialog Component
 * Data export functionality with multiple formats and customization options
 * 
 * @description Professional export interface with:
 * - Multiple export formats (CSV, JSON, Excel)
 * - Customizable field selection and data filtering
 * - Export progress tracking and download management
 * - Format-specific options and preview capabilities
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Download, 
  FileText, 
  Table, 
  File,
  Settings,
  CheckSquare,
  Filter,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { CloudResource } from '@/data/mockResources';

// TypeScript interfaces
interface ExportDialogProps {
  resources: CloudResource[];
  selectedResources?: CloudResource[];
  onExport: (config: ExportConfig) => Promise<void>;
  trigger?: React.ReactNode;
}

interface ExportConfig {
  format: 'csv' | 'json' | 'excel';
  fields: string[];
  filters: ExportFilters;
  options: ExportOptions;
  filename?: string;
}

interface ExportFilters {
  providers: string[];
  statuses: string[];
  resourceTypes: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

interface ExportOptions {
  includeHeaders: boolean;
  flattenJson: boolean;
  groupByProvider: boolean;
  includeMetadata: boolean;
}

// Available export fields
const EXPORT_FIELDS = [
  { id: 'name', label: 'Resource Name', category: 'basic' },
  { id: 'id', label: 'Resource ID', category: 'basic' },
  { id: 'provider', label: 'Provider', category: 'basic' },
  { id: 'type', label: 'Resource Type', category: 'basic' },
  { id: 'status', label: 'Status', category: 'basic' },
  { id: 'region', label: 'Region', category: 'location' },
  { id: 'availabilityZone', label: 'Availability Zone', category: 'location' },
  { id: 'cost', label: 'Monthly Cost', category: 'billing' },
  { id: 'tags', label: 'Tags', category: 'metadata' },
  { id: 'createdAt', label: 'Created Date', category: 'metadata' },
  { id: 'lastModified', label: 'Last Modified', category: 'metadata' },
  { id: 'health', label: 'Health Status', category: 'monitoring' },
  { id: 'uptime', label: 'Uptime %', category: 'monitoring' },
  { id: 'cpu', label: 'CPU Usage', category: 'monitoring' },
  { id: 'memory', label: 'Memory Usage', category: 'monitoring' },
  { id: 'storage', label: 'Storage Usage', category: 'monitoring' },
];

// Field categories
const FIELD_CATEGORIES = [
  { id: 'basic', label: 'Basic Information', icon: FileText },
  { id: 'location', label: 'Location', icon: Settings },
  { id: 'billing', label: 'Billing', icon: Settings },
  { id: 'metadata', label: 'Metadata', icon: Settings },
  { id: 'monitoring', label: 'Monitoring', icon: Settings },
];

export function ExportDialog({ 
  resources, 
  selectedResources = [], 
  onExport,
  trigger
}: ExportDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [format, setFormat] = useState<'csv' | 'json' | 'excel'>('csv');
  const [selectedFields, setSelectedFields] = useState<string[]>([
    'name', 'id', 'provider', 'type', 'status', 'region', 'cost'
  ]);
  const [filename, setFilename] = useState('');
  const [filters, setFilters] = useState<ExportFilters>({
    providers: [],
    statuses: [],
    resourceTypes: []
  });
  const [options, setOptions] = useState<ExportOptions>({
    includeHeaders: true,
    flattenJson: false,
    groupByProvider: false,
    includeMetadata: true
  });

  // Data to export (selected resources or all resources)
  const exportData = selectedResources.length > 0 ? selectedResources : resources;
  
  // Get unique values for filter options
  const uniqueProviders = [...new Set(resources.map(r => r.provider))];
  const uniqueStatuses = [...new Set(resources.map(r => r.status))];
  const uniqueTypes = [...new Set(resources.map(r => r.type))];

  // Generate default filename
  const generateFilename = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    const scope = selectedResources.length > 0 ? 'selected' : 'all';
    return `resources-${scope}-${timestamp}`;
  };

  // Handle field selection
  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields(prev => 
      prev.includes(fieldId) 
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  // Handle category selection
  const handleCategoryToggle = (category: string) => {
    const categoryFields = EXPORT_FIELDS
      .filter(field => field.category === category)
      .map(field => field.id);
    
    const allSelected = categoryFields.every(field => selectedFields.includes(field));
    
    if (allSelected) {
      setSelectedFields(prev => prev.filter(field => !categoryFields.includes(field)));
    } else {
      setSelectedFields(prev => [...new Set([...prev, ...categoryFields])]);
    }
  };

  // Handle export
  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      const exportConfig: ExportConfig = {
        format,
        fields: selectedFields,
        filters,
        options,
        filename: filename || generateFilename()
      };
      
      await onExport(exportConfig);
      setIsOpen(false);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  // Reset form when dialog opens
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setFilename(generateFilename());
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Resources
          </DialogTitle>
          <DialogDescription>
            Export {exportData.length} resource{exportData.length !== 1 ? 's' : ''} in your preferred format.
            Customize fields, apply filters, and configure export options.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          
          {/* Export Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <CheckSquare className="w-4 h-4" />
                Export Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">
                  {exportData.length} total resources
                </Badge>
                {selectedResources.length > 0 && (
                  <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">
                    Selected resources only
                  </Badge>
                )}
                <Badge variant="outline">
                  {selectedFields.length} fields
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="format" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="format">Format</TabsTrigger>
              <TabsTrigger value="fields">Fields</TabsTrigger>
              <TabsTrigger value="filters">Filters</TabsTrigger>
              <TabsTrigger value="options">Options</TabsTrigger>
            </TabsList>

            {/* Format Selection */}
            <TabsContent value="format" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card 
                  className={`cursor-pointer transition-colors ${
                    format === 'csv' ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : ''
                  }`}
                  onClick={() => setFormat('csv')}
                >
                  <CardContent className="p-4 text-center">
                    <Table className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <h3 className="font-medium">CSV</h3>
                    <p className="text-sm text-muted-foreground">
                      Comma-separated values for spreadsheet applications
                    </p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-colors ${
                    format === 'json' ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : ''
                  }`}
                  onClick={() => setFormat('json')}
                >
                  <CardContent className="p-4 text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <h3 className="font-medium">JSON</h3>
                    <p className="text-sm text-muted-foreground">
                      Structured data format for APIs and applications
                    </p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-colors ${
                    format === 'excel' ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : ''
                  }`}
                  onClick={() => setFormat('excel')}
                >
                  <CardContent className="p-4 text-center">
                    <File className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                    <h3 className="font-medium">Excel</h3>
                    <p className="text-sm text-muted-foreground">
                      Microsoft Excel workbook with formatting
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-2">
                <Label htmlFor="filename">Filename</Label>
                <Input
                  id="filename"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  placeholder={generateFilename()}
                />
                <p className="text-sm text-muted-foreground">
                  File extension will be added automatically
                </p>
              </div>
            </TabsContent>

            {/* Field Selection */}
            <TabsContent value="fields" className="space-y-4">
              <div className="space-y-4">
                {FIELD_CATEGORIES.map(category => {
                  const categoryFields = EXPORT_FIELDS.filter(field => field.category === category.id);
                  const selectedCategoryFields = categoryFields.filter(field => selectedFields.includes(field.id));
                  const isAllSelected = categoryFields.length === selectedCategoryFields.length;

                  return (
                    <Card key={category.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={() => handleCategoryToggle(category.id)}
                          />
                          <category.icon className="w-4 h-4" />
                          <CardTitle className="text-base">{category.label}</CardTitle>
                          <Badge variant="outline" className="ml-auto">
                            {selectedCategoryFields.length}/{categoryFields.length}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {categoryFields.map(field => (
                            <div key={field.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={field.id}
                                checked={selectedFields.includes(field.id)}
                                onCheckedChange={() => handleFieldToggle(field.id)}
                              />
                              <Label htmlFor={field.id} className="text-sm">
                                {field.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* Filters */}
            <TabsContent value="filters" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Data Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Provider Filter */}
                    <div className="space-y-2">
                      <Label>Providers</Label>
                      <Select 
                        value={filters.providers.join(',')} 
                        onValueChange={(value) => setFilters(prev => ({
                          ...prev,
                          providers: value ? value.split(',') : []
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All providers" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All providers</SelectItem>
                          {uniqueProviders.map(provider => (
                            <SelectItem key={provider} value={provider}>
                              {provider.toUpperCase()}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Status Filter */}
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select 
                        value={filters.statuses.join(',')} 
                        onValueChange={(value) => setFilters(prev => ({
                          ...prev,
                          statuses: value ? value.split(',') : []
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All statuses</SelectItem>
                          {uniqueStatuses.map(status => (
                            <SelectItem key={status} value={status}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Resource Type Filter */}
                    <div className="space-y-2">
                      <Label>Resource Type</Label>
                      <Select 
                        value={filters.resourceTypes.join(',')} 
                        onValueChange={(value) => setFilters(prev => ({
                          ...prev,
                          resourceTypes: value ? value.split(',') : []
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All types</SelectItem>
                          {uniqueTypes.map(type => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Active Filters Summary */}
                  {(filters.providers.length > 0 || filters.statuses.length > 0 || filters.resourceTypes.length > 0) && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
                        Active Filters:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {filters.providers.map(provider => (
                          <Badge key={provider} variant="outline" className="text-xs">
                            Provider: {provider.toUpperCase()}
                          </Badge>
                        ))}
                        {filters.statuses.map(status => (
                          <Badge key={status} variant="outline" className="text-xs">
                            Status: {status}
                          </Badge>
                        ))}
                        {filters.resourceTypes.map(type => (
                          <Badge key={type} variant="outline" className="text-xs">
                            Type: {type}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Options */}
            <TabsContent value="options" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Export Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* General Options */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="includeHeaders"
                        checked={options.includeHeaders}
                        onCheckedChange={(checked) => setOptions(prev => ({
                          ...prev,
                          includeHeaders: !!checked
                        }))}
                      />
                      <Label htmlFor="includeHeaders">Include column headers</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="includeMetadata"
                        checked={options.includeMetadata}
                        onCheckedChange={(checked) => setOptions(prev => ({
                          ...prev,
                          includeMetadata: !!checked
                        }))}
                      />
                      <Label htmlFor="includeMetadata">Include metadata and timestamps</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="groupByProvider"
                        checked={options.groupByProvider}
                        onCheckedChange={(checked) => setOptions(prev => ({
                          ...prev,
                          groupByProvider: !!checked
                        }))}
                      />
                      <Label htmlFor="groupByProvider">Group resources by provider</Label>
                    </div>
                  </div>

                  {/* JSON-specific Options */}
                  {format === 'json' && (
                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-3">JSON Options</h4>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="flattenJson"
                          checked={options.flattenJson}
                          onCheckedChange={(checked) => setOptions(prev => ({
                            ...prev,
                            flattenJson: !!checked
                          }))}
                        />
                        <Label htmlFor="flattenJson">Flatten nested objects</Label>
                      </div>
                    </div>
                  )}

                  {/* Format-specific info */}
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
                      <div className="text-sm text-amber-800 dark:text-amber-200">
                        {format === 'csv' && (
                          <p>CSV exports will flatten complex objects and arrays for compatibility with spreadsheet applications.</p>
                        )}
                        {format === 'json' && (
                          <p>JSON exports preserve the full data structure with all nested objects and metadata.</p>
                        )}
                        {format === 'excel' && (
                          <p>Excel exports include formatted columns, data validation, and multiple worksheets if grouping is enabled.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleExport} 
            disabled={isExporting || selectedFields.length === 0}
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export {format.toUpperCase()}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ExportDialog;