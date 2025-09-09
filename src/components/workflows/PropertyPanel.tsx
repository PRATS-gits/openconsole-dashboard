import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  X, 
  Settings, 
  Code, 
  Clock, 
  Mail,
  Shield,
  Save
} from "lucide-react";
import type { WorkflowNode, NodeConfiguration } from "../../types/workflow";

const nodeConfigurations: Record<string, { fields: FieldConfig[] }> = {
  schedule: {
    fields: [
      { name: 'cron_expression', label: 'Cron Expression', type: 'text', placeholder: '0 0 * * *' },
      { name: 'timezone', label: 'Timezone', type: 'select', options: ['UTC', 'America/New_York', 'Europe/London'] },
      { name: 'enabled', label: 'Enabled', type: 'boolean' }
    ]
  },
  deploy: {
    fields: [
      { name: 'provider', label: 'Provider', type: 'select', options: ['aws', 'gcp', 'azure'] },
      { name: 'resource_type', label: 'Resource Type', type: 'select', options: ['compute', 'storage', 'database'] },
      { name: 'region', label: 'Region', type: 'text', placeholder: 'us-east-1' },
      { name: 'instance_type', label: 'Instance Type', type: 'text', placeholder: 't3.micro' }
    ]
  },
  backup: {
    fields: [
      { name: 'resource_filter', label: 'Resource Filter', type: 'text', placeholder: 'name:prod-*' },
      { name: 'retention_days', label: 'Retention (days)', type: 'number', placeholder: '30' },
      { name: 'compression', label: 'Enable Compression', type: 'boolean' }
    ]
  },
  condition: {
    fields: [
      { name: 'condition_type', label: 'Condition Type', type: 'select', options: ['metric_threshold', 'resource_status', 'cost_limit'] },
      { name: 'operator', label: 'Operator', type: 'select', options: ['>', '<', '>=', '<=', '==', '!='] },
      { name: 'value', label: 'Value', type: 'text', placeholder: 'Comparison value' }
    ]
  },
  notify: {
    fields: [
      { name: 'notification_type', label: 'Type', type: 'select', options: ['email', 'slack', 'webhook'] },
      { name: 'recipients', label: 'Recipients', type: 'text', placeholder: 'admin@company.com' },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Notification message' }
    ]
  }
};

interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'textarea';
  placeholder?: string;
  options?: string[];
}

interface PropertyPanelProps {
  node: WorkflowNode;
  onUpdateNode: (updates: Partial<WorkflowNode>) => void;
  onClose: () => void;
}

export default function PropertyPanel({ node, onUpdateNode, onClose }: PropertyPanelProps) {
  const [config, setConfig] = useState(node.data?.config || {});
  const nodeConfig = nodeConfigurations[node.type] || { fields: [] };

  const handleSave = () => {
    onUpdateNode({
      data: {
        ...node.data,
        config
      }
    });
  };

  const updateConfig = (field: string, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const renderField = (field: FieldConfig) => {
    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              id={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={config[field.name] || ''}
              onChange={(e) => updateConfig(field.name, e.target.value)}
            />
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Textarea
              id={field.name}
              placeholder={field.placeholder}
              value={config[field.name] || ''}
              onChange={(e) => updateConfig(field.name, e.target.value)}
            />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Select value={config[field.name] || ''} onValueChange={(value) => updateConfig(field.name, value)}>
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );

      case 'boolean':
        return (
          <div key={field.name} className="flex items-center justify-between">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Switch
              id={field.name}
              checked={config[field.name] || false}
              onCheckedChange={(checked) => updateConfig(field.name, checked)}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg">
          {node.data?.label || node.type} Configuration
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Node Information */}
        <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{node.type}</Badge>
            <span className="text-sm text-gray-500">ID: {node.id}</span>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="node-label">Node Label</Label>
            <Input
              id="node-label"
              value={node.data?.label || ''}
              onChange={(e) => onUpdateNode({
                data: { ...node.data, label: e.target.value }
              })}
              placeholder="Enter node label"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="node-description">Description</Label>
            <Textarea
              id="node-description"
              value={node.data?.description || ''}
              onChange={(e) => onUpdateNode({
                data: { ...node.data, description: e.target.value }
              })}
              placeholder="Enter node description"
            />
          </div>
        </div>

        {/* Configuration Fields */}
        {nodeConfig.fields.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Configuration</h3>
            {nodeConfig.fields.map(renderField)}
          </div>
        )}

        {/* Save Actions */}
        <div className="flex items-center gap-2 pt-4 border-t">
          <Button onClick={handleSave} className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Save Configuration
          </Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>

        {/* Configuration Preview */}
        {Object.keys(config).length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Current Configuration</h4>
            <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto max-h-32">
              {JSON.stringify(config, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
