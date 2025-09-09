import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Filter, 
  X, 
  Search, 
  Calendar as CalendarIcon,
  DollarSign
} from "lucide-react";
import { format } from "date-fns";

export default function AdvancedFilters({ 
  filters, 
  onFiltersChange, 
  onReset,
  resources 
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const regions = [...new Set(resources.map(r => r.region))];
  const providers = [...new Set(resources.map(r => r.provider))];
  
  const updateFilter = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleMultiSelect = (key, value) => {
    const current = filters[key] || [];
    const updated = current.includes(value) 
      ? current.filter(v => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  const activeFilterCount = Object.values(filters).filter(v => 
    v && (Array.isArray(v) ? v.length > 0 : v !== 'all')
  ).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Advanced Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary">{activeFilterCount} active</Badge>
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
            <Button variant="outline" size="sm" onClick={onReset}>
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Basic Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search resources..."
                value={filters.search || ''}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Provider</Label>
            <Select value={filters.provider || 'all'} onValueChange={(v) => updateFilter('provider', v)}>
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

          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={filters.type || 'all'} onValueChange={(v) => updateFilter('type', v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="compute">Compute</SelectItem>
                <SelectItem value="storage">Storage</SelectItem>
                <SelectItem value="database">Database</SelectItem>
                <SelectItem value="network">Network</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={filters.status || 'all'} onValueChange={(v) => updateFilter('status', v)}>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Cost Range */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Monthly Cost Range
                </Label>
                <div className="flex gap-2 items-center">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.minCost || ''}
                    onChange={(e) => updateFilter('minCost', e.target.value)}
                  />
                  <span>-</span>
                  <Input
                    type="number" 
                    placeholder="Max"
                    value={filters.maxCost || ''}
                    onChange={(e) => updateFilter('maxCost', e.target.value)}
                  />
                </div>
              </div>

              {/* Date Range */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  Created Date
                </Label>
                <div className="flex gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        {filters.startDate ? format(new Date(filters.startDate), 'MMM d') : 'From'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.startDate ? new Date(filters.startDate) : undefined}
                        onSelect={(date) => updateFilter('startDate', date?.toISOString())}
                      />
                    </PopoverContent>
                  </Popover>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        {filters.endDate ? format(new Date(filters.endDate), 'MMM d') : 'To'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.endDate ? new Date(filters.endDate) : undefined}
                        onSelect={(date) => updateFilter('endDate', date?.toISOString())}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Health Status */}
              <div className="space-y-3">
                <Label>Health Status</Label>
                <div className="space-y-2">
                  {['healthy', 'warning', 'critical'].map(health => (
                    <div key={health} className="flex items-center space-x-2">
                      <Checkbox
                        checked={filters.health?.includes(health) || false}
                        onCheckedChange={() => toggleMultiSelect('health', health)}
                      />
                      <label className="text-sm capitalize">{health}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Regions */}
            <div className="space-y-3">
              <Label>Regions</Label>
              <div className="flex flex-wrap gap-2">
                {regions.slice(0, 10).map(region => (
                  <Button
                    key={region}
                    variant={filters.regions?.includes(region) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleMultiSelect('regions', region)}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}