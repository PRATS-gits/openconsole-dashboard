/**
 * AdvancedFilters - Recreation of Base44 AdvancedFilters Component
 * Multi-criteria filtering system with sophisticated search and filter capabilities
 * 
 * @description Advanced filtering interface with:
 * - Basic filters (search, provider, type, status)
 * - Advanced filters (cost range, date filters, health status, tags)
 * - Filter persistence and saved searches
 * - Real-time filter application with visual feedback
 */

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover';
import { 
  Filter, 
  X, 
  Search, 
  Calendar as CalendarIcon,
  DollarSign,
  Tag
} from 'lucide-react';
import { format } from 'date-fns';
import { CloudResource } from '@/data/mockResources';

// TypeScript interfaces for filter configuration
export interface FilterState {
  search?: string;
  provider?: string;
  type?: string;
  status?: string;
  health?: string[];
  regions?: string[];
  costMin?: number;
  costMax?: number;
  dateFrom?: Date;
  dateTo?: Date;
  tags?: string[];
}

interface AdvancedFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onReset: () => void;
  resources: CloudResource[];
  className?: string;
}

export function AdvancedFilters({ 
  filters, 
  onFiltersChange, 
  onReset,
  resources,
  className = ""
}: AdvancedFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Extract unique values from resources for filter options
  const uniqueRegions = [...new Set(resources.map(r => r.region))].sort();
  const uniqueTags = [...new Set(resources.flatMap(r => r.tags))].sort();
  
  // Update filter helper
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  // Toggle multi-select filter values
  const toggleMultiSelect = (key: keyof FilterState, value: string) => {
    const current = (filters[key] as string[]) || [];
    const updated = current.includes(value) 
      ? current.filter(v => v !== value)
      : [...current, value];
    updateFilter(key, updated.length > 0 ? updated : undefined);
  };

  // Count active filters
  const activeFilterCount = Object.entries(filters).filter(([, value]) => {
    if (!value) return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'string') return value !== 'all' && value.trim() !== '';
    if (typeof value === 'number') return value > 0;
    return true;
  }).length;

  // Format date for display
  const formatDateDisplay = (date: Date | undefined): string => {
    return date ? format(date, 'MMM dd, yyyy') : 'Select date';
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Advanced Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="text-xs">
                {activeFilterCount} active
              </Badge>
            )}
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              {showAdvanced ? 'Simple' : 'Advanced'}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onReset}
              disabled={activeFilterCount === 0}
            >
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Basic Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label>Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
                value={filters.search || ''}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          {/* Provider */}
          <div className="space-y-2">
            <Label>Provider</Label>
            <Select 
              value={filters.provider || 'all'} 
              onValueChange={(v) => updateFilter('provider', v === 'all' ? undefined : v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Providers</SelectItem>
                <SelectItem value="aws">AWS</SelectItem>
                <SelectItem value="gcp">Google Cloud</SelectItem>
                <SelectItem value="azure">Microsoft Azure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Resource Type */}
          <div className="space-y-2">
            <Label>Type</Label>
            <Select 
              value={filters.type || 'all'} 
              onValueChange={(v) => updateFilter('type', v === 'all' ? undefined : v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="compute">Compute</SelectItem>
                <SelectItem value="storage">Storage</SelectItem>
                <SelectItem value="database">Database</SelectItem>
                <SelectItem value="network">Network</SelectItem>
                <SelectItem value="security">Security</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <Select 
              value={filters.status || 'all'} 
              onValueChange={(v) => updateFilter('status', v === 'all' ? undefined : v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="running">Running</SelectItem>
                <SelectItem value="stopped">Stopped</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="pt-4 border-t space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Cost Range */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Monthly Cost Range
                </Label>
                <div className="flex gap-2 items-center">
                  <Input
                    type="number"
                    placeholder="Min $"
                    value={filters.costMin || ''}
                    onChange={(e) => updateFilter('costMin', e.target.value ? Number(e.target.value) : undefined)}
                    className="text-sm"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="number"
                    placeholder="Max $"
                    value={filters.costMax || ''}
                    onChange={(e) => updateFilter('costMax', e.target.value ? Number(e.target.value) : undefined)}
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Date Range */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  Created Date Range
                </Label>
                <div className="flex gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm" className="justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formatDateDisplay(filters.dateFrom)}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={filters.dateFrom}
                        onSelect={(date) => updateFilter('dateFrom', date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm" className="justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formatDateDisplay(filters.dateTo)}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={filters.dateTo}
                        onSelect={(date) => updateFilter('dateTo', date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Health Status Multi-Select */}
              <div className="space-y-3">
                <Label>Health Status</Label>
                <div className="space-y-2">
                  {['healthy', 'warning', 'critical'].map((health) => (
                    <div key={health} className="flex items-center space-x-2">
                      <Checkbox
                        id={`health-${health}`}
                        checked={(filters.health || []).includes(health)}
                        onCheckedChange={() => toggleMultiSelect('health', health)}
                      />
                      <Label 
                        htmlFor={`health-${health}`} 
                        className="text-sm font-normal capitalize cursor-pointer"
                      >
                        {health}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Regions Multi-Select */}
            <div className="space-y-3">
              <Label>Regions</Label>
              <div className="flex flex-wrap gap-2">
                {uniqueRegions.map((region) => {
                  const isSelected = (filters.regions || []).includes(region);
                  return (
                    <Button
                      key={region}
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleMultiSelect('regions', region)}
                      className="text-xs"
                    >
                      {region}
                      {isSelected && <X className="w-3 h-3 ml-1" />}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Tags Multi-Select */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tags
              </Label>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {uniqueTags.map((tag) => {
                  const isSelected = (filters.tags || []).includes(tag);
                  return (
                    <Button
                      key={tag}
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleMultiSelect('tags', tag)}
                      className="text-xs"
                    >
                      {tag}
                      {isSelected && <X className="w-3 h-3 ml-1" />}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Filter Summary */}
        {activeFilterCount > 0 && (
          <div className="pt-4 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Active filters:</span>
              {filters.search && (
                <Badge variant="outline" className="text-xs">
                  Search: "{filters.search}"
                </Badge>
              )}
              {filters.provider && (
                <Badge variant="outline" className="text-xs">
                  Provider: {filters.provider.toUpperCase()}
                </Badge>
              )}
              {filters.type && (
                <Badge variant="outline" className="text-xs">
                  Type: {filters.type}
                </Badge>
              )}
              {filters.status && (
                <Badge variant="outline" className="text-xs">
                  Status: {filters.status}
                </Badge>
              )}
              {(filters.costMin || filters.costMax) && (
                <Badge variant="outline" className="text-xs">
                  Cost: ${filters.costMin || 0} - ${filters.costMax || '∞'}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default AdvancedFilters;