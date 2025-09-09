import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Download, FileText, Database } from "lucide-react";
import { format } from "date-fns";

export default function ExportDialog({ 
  open, 
  onClose, 
  resources, 
  selectedResources,
  onExport 
}) {
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportScope, setExportScope] = useState('all');
  const [includeFields, setIncludeFields] = useState({
    name: true,
    type: true,
    provider: true,
    status: true,
    region: true,
    cost_per_month: true,
    created_date: true,
    specs: false,
    tags: false
  });
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const exportData = exportScope === 'selected' ? selectedResources : resources;
      const filteredData = exportData.map(resource => {
        const filtered = {};
        Object.keys(includeFields).forEach(field => {
          if (includeFields[field]) {
            if (field === 'created_date') {
              filtered[field] = format(new Date(resource[field]), 'yyyy-MM-dd HH:mm:ss');
            } else if (field === 'specs' && resource.specs) {
              filtered.cpu = resource.specs.cpu;
              filtered.memory = resource.specs.memory;
              filtered.storage = resource.specs.storage;
            } else if (field === 'tags' && resource.tags) {
              filtered.tags = resource.tags.join(', ');
            } else {
              filtered[field] = resource[field];
            }
          }
        });
        return filtered;
      });

      let content, filename, mimeType;
      
      if (exportFormat === 'csv') {
        const headers = Object.keys(filteredData[0] || {});
        const csvContent = [
          headers.join(','),
          ...filteredData.map(row => 
            headers.map(header => JSON.stringify(row[header] || '')).join(',')
          )
        ].join('\n');
        
        content = csvContent;
        filename = `resources-${format(new Date(), 'yyyy-MM-dd')}.csv`;
        mimeType = 'text/csv;charset=utf-8;';
      } else {
        content = JSON.stringify(filteredData, null, 2);
        filename = `resources-${format(new Date(), 'yyyy-MM-dd')}.json`;
        mimeType = 'application/json;charset=utf-8;';
      }

      // Create and download file
      const blob = new Blob([content], { type: mimeType });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      onExport && onExport({ format: exportFormat, count: filteredData.length });
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const toggleField = (field) => {
    setIncludeFields(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Resources
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Format Selection */}
          <div className="space-y-2">
            <Label>Export Format</Label>
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    CSV Format
                  </div>
                </SelectItem>
                <SelectItem value="json">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    JSON Format
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Scope Selection */}
          <div className="space-y-2">
            <Label>Export Scope</Label>
            <Select value={exportScope} onValueChange={setExportScope}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  All Resources ({resources.length})
                </SelectItem>
                <SelectItem value="selected" disabled={selectedResources.length === 0}>
                  Selected Resources ({selectedResources.length})
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Field Selection */}
          <div className="space-y-3">
            <Label>Include Fields</Label>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(includeFields).map(([field, checked]) => (
                <div key={field} className="flex items-center space-x-2">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleField(field)}
                  />
                  <label className="text-sm capitalize">
                    {field.replace('_', ' ')}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? (
              <div className="w-4 h-4 border-2 border-white border-r-transparent rounded-full animate-spin mr-2" />
            ) : (
              <Download className="w-4 h-4 mr-2" />
            )}
            Export
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}