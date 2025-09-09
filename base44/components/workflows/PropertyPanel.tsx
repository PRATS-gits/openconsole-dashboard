import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  X, 
  Settings, 
  Code, 
  Clock, 
  Mail,
  Shield,
  Save
} from "lucide-react";

const nodeConfigurations = {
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

export default function PropertyPanel({ node, onUpdateNode, onClose }) {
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

  const updateConfig = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const renderField = (field) => {
    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <Input
            type={field.type}
            value={config[field.name] || ''}
            onChange={(e) => updateConfig(field.name, e.target.value)}
            placeholder={field.placeholder}
          />
        );
      case 'textarea':
        return (
          <Textarea
            value={config[field.name] || ''}
            onChange={(e) => updateConfig(field.name, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
          />
        );
      case 'select':
        return (
          <Select
            value={config[field.name] || ''}
            onValueChange={(value) => updateConfig(field.name, value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options.map(option => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'boolean':
        return (
          <Switch
            checked={config[field.name] || false}
            onCheckedChange={(checked) => updateConfig(field.name, checked)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Node Configuration
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{node.type}</Badge>
            <span className="text-sm text-gray-500">{node.id}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Node Label */}
          <div className="space-y-2">
            <Label>Node Label</Label>
            <Input
              value={node.data?.label || ''}
              onChange={(e) => onUpdateNode({
                data: { ...node.data, label: e.target.value }
              })}
              placeholder="Enter node label"
            />
          </div>

          {/* Node-specific Configuration */}
          {nodeConfig.fields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label>{field.label}</Label>
              {renderField(field)}
            </div>
          ))}

          {/* Custom Code Editor for Script Nodes */}
          {node.type === 'script' && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Code className="w-4 h-4" />
                Custom Script
              </Label>
              <Textarea
                value={config.script || ''}
                onChange={(e) => updateConfig('script', e.target.value)}
                placeholder="// Enter your custom JavaScript code here
console.log('Hello from workflow!');
return { success: true };"
                rows={8}
                className="font-mono text-sm"
              />
            </div>
          )}

          {/* Save Button */}
          <Button onClick={handleSave} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Configuration
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}