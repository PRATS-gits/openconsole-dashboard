import React, { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { 
  Download, 
  FileText, 
  Table, 
  Code,
  X
} from "lucide-react";

interface Resource {
  id: string;
  name: string;
  type: string;
  provider: string;
  status: string;
  region: string;
}

interface ExportDialogProps {
  resources: Resource[];
  selectedResources: Resource[];
  onExport: (format: string, options: any) => Promise<void>;
  onClose: () => void;
  isOpen: boolean;
}

export default function ExportDialog({ 
  resources, 
  selectedResources,
  onExport, 
  onClose, 
  isOpen 
}: ExportDialogProps) {
  const [format, setFormat] = useState('csv');
  const [includeAll, setIncludeAll] = useState(false);
  const [selectedFields, setSelectedFields] = useState<string[]>([
    'name', 'type', 'provider', 'status', 'region'
  ]);
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    { value: 'csv', label: 'CSV', icon: Table, description: 'Comma-separated values' },
    { value: 'json', label: 'JSON', icon: Code, description: 'JavaScript Object Notation' },
    { value: 'xlsx', label: 'Excel', icon: FileText, description: 'Excel spreadsheet' }
  ];

  const availableFields = [
    { key: 'name', label: 'Resource Name' },
    { key: 'type', label: 'Type' },
    { key: 'provider', label: 'Provider' },
    { key: 'status', label: 'Status' },
    { key: 'region', label: 'Region' },
    { key: 'created', label: 'Created Date' },
    { key: 'cost', label: 'Monthly Cost' }
  ];

  const handleFieldToggle = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) 
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const exportData = includeAll ? resources : selectedResources;
      await onExport(format, {
        resources: exportData,
        fields: selectedFields,
        includeHeaders: true
      });
      onClose();
    } finally {
      setIsExporting(false);
    }
  };

  const exportCount = includeAll ? resources.length : selectedResources.length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl m-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export Resources
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Export Scope */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Export Scope</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="selected"
                  checked={!includeAll}
                  onCheckedChange={() => setIncludeAll(false)}
                />
                <Label htmlFor="selected">
                  Selected resources only ({selectedResources.length} resources)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="all"
                  checked={includeAll}
                  onCheckedChange={() => setIncludeAll(true)}
                />
                <Label htmlFor="all">
                  All resources ({resources.length} resources)
                </Label>
              </div>
            </div>
          </div>

          {/* Export Format */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Export Format</Label>
            <div className="grid grid-cols-3 gap-3">
              {exportFormats.map(({ value, label, icon: Icon, description }) => (
                <div
                  key={value}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    format === value 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setFormat(value)}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{label}</span>
                  </div>
                  <p className="text-xs text-gray-500">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Field Selection */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Include Fields</Label>
            <div className="grid grid-cols-2 gap-2">
              {availableFields.map(({ key, label }) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={key}
                    checked={selectedFields.includes(key)}
                    onCheckedChange={() => handleFieldToggle(key)}
                  />
                  <Label htmlFor={key}>{label}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Export Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Export Summary</span>
              <Badge variant="outline">
                {exportCount} resource{exportCount !== 1 ? 's' : ''}
              </Badge>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Format: {exportFormats.find(f => f.value === format)?.label}</p>
              <p>Fields: {selectedFields.length} selected</p>
              <p>Size: ~{Math.ceil(exportCount * selectedFields.length / 100)} KB</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleExport}
              disabled={isExporting || selectedFields.length === 0}
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin mr-2" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
