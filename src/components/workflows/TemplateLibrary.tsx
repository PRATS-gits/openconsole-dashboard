import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Search, 
  Download, 
  Star, 
  Copy,
  Filter,
  Cloud,
  Shield,
  DollarSign,
  Activity,
  Settings
} from "lucide-react";
import type { WorkflowTemplate } from "../../types/workflow";

const templateData: WorkflowTemplate[] = [
  {
    id: "template-1",
    name: 'Auto-Scaling Deployment',
    description: 'Deploy resources with auto-scaling policies based on CPU usage',
    category: 'deployment',
    definition: { nodes: [], connections: [] },
    variables: [
      { name: 'cpu_threshold', type: 'number', description: 'CPU threshold for scaling', required: true, default_value: 80 },
      { name: 'max_instances', type: 'number', description: 'Maximum instances', required: true, default_value: 10 }
    ],
    tags: ['scaling', 'deployment', 'production'],
    author: 'OpenConsole Team',
    version: '1.0.0',
    created_at: '2024-01-15T10:00:00Z',
    usage_count: 245,
    rating: 4.8
  },
  {
    id: "template-2",
    name: 'Security Compliance Check',
    description: 'Automated security scanning and compliance verification',
    category: 'security',
    definition: { nodes: [], connections: [] },
    variables: [
      { name: 'compliance_standard', type: 'string', description: 'Compliance standard to check', required: true, default_value: 'SOC2' }
    ],
    tags: ['security', 'compliance', 'scanning'],
    author: 'Security Team',
    version: '1.2.0',
    created_at: '2024-01-10T14:30:00Z',
    usage_count: 189,
    rating: 4.9
  },
  {
    id: "template-3",
    name: 'Cost Optimization Workflow',
    description: 'Identify and terminate unused resources to optimize costs',
    category: 'cost_optimization',
    definition: { nodes: [], connections: [] },
    variables: [
      { name: 'idle_threshold_days', type: 'number', description: 'Days to consider resource idle', required: true, default_value: 7 }
    ],
    tags: ['cost', 'optimization', 'cleanup'],
    author: 'FinOps Team',
    version: '1.1.0',
    created_at: '2024-01-05T09:15:00Z',
    usage_count: 156,
    rating: 4.7
  },
  {
    id: "template-4",
    name: 'Backup & Recovery',
    description: 'Automated backup creation with recovery testing',
    category: 'backup',
    definition: { nodes: [], connections: [] },
    variables: [
      { name: 'retention_days', type: 'number', description: 'Backup retention period', required: true, default_value: 30 },
      { name: 'test_recovery', type: 'boolean', description: 'Test backup recovery', required: false, default_value: true }
    ],
    tags: ['backup', 'recovery', 'reliability'],
    author: 'Infrastructure Team',
    version: '2.0.0',
    created_at: '2024-01-01T08:00:00Z',
    usage_count: 98,
    rating: 4.6
  }
];

const categories = [
  { value: 'all', label: 'All Categories', icon: Settings },
  { value: 'deployment', label: 'Deployment', icon: Cloud },
  { value: 'security', label: 'Security', icon: Shield },
  { value: 'cost_optimization', label: 'Cost Optimization', icon: DollarSign },
  { value: 'monitoring', label: 'Monitoring', icon: Activity },
  { value: 'backup', label: 'Backup', icon: Settings }
];

interface TemplateLibraryProps {
  onSelectTemplate?: (template: WorkflowTemplate) => void;
  onImportTemplate?: (template: WorkflowTemplate) => void;
}

export default function TemplateLibrary({ onSelectTemplate, onImportTemplate }: TemplateLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const filteredTemplates = templateData
    .filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = categoryFilter === 'all' || template.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating! - a.rating!;
        case 'usage': return b.usage_count - a.usage_count;
        case 'name': return a.name.localeCompare(b.name);
        case 'recent': return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        default: return 0;
      }
    });

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category);
    const IconComponent = categoryData?.icon || Settings;
    return <IconComponent className="w-4 h-4" />;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Template Library</CardTitle>
        
        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    <div className="flex items-center gap-2">
                      <category.icon className="w-4 h-4" />
                      {category.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="usage">Most Used</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredTemplates.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {templateData.length === 0 ? 'No templates available' : 'No templates match your filters'}
            </div>
          ) : (
            filteredTemplates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(template.category)}
                        <h3 className="font-medium">{template.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          v{template.version}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          {renderStars(template.rating || 0)}
                          <span className="ml-1">{template.rating}</span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          <span>{template.usage_count} uses</span>
                        </div>
                        
                        <div>
                          by {template.author}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {template.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button 
                        size="sm" 
                        onClick={() => onSelectTemplate?.(template)}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Use Template
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onImportTemplate?.(template)}
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Import
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
        
        {filteredTemplates.length > 0 && (
          <div className="mt-4 text-sm text-gray-500 text-center">
            Showing {filteredTemplates.length} of {templateData.length} templates
          </div>
        )}
      </CardContent>
    </Card>
  );
}
