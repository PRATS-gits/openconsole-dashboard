import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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

const templateData = [
  {
    id: 1,
    name: 'Auto-Scaling Deployment',
    description: 'Deploy resources with auto-scaling policies based on CPU usage',
    category: 'deployment',
    rating: 4.8,
    usage_count: 245,
    provider_compatibility: ['aws', 'azure'],
    tags: ['scaling', 'deployment', 'production']
  },
  {
    id: 2,
    name: 'Security Compliance Check',
    description: 'Automated security scanning and compliance verification',
    category: 'security',
    rating: 4.9,
    usage_count: 189,
    provider_compatibility: ['aws', 'gcp', 'azure'],
    tags: ['security', 'compliance', 'scanning']
  },
  {
    id: 3,
    name: 'Cost Optimization Workflow',
    description: 'Identify and terminate unused resources to optimize costs',
    category: 'cost_optimization',
    rating: 4.7,
    usage_count: 156,
    provider_compatibility: ['aws', 'gcp'],
    tags: ['cost', 'optimization', 'cleanup']
  },
  {
    id: 4,
    name: 'Daily Backup Pipeline',
    description: 'Automated daily backups with retention management',
    category: 'backup',
    rating: 4.6,
    usage_count: 298,
    provider_compatibility: ['aws', 'gcp', 'azure'],
    tags: ['backup', 'daily', 'retention']
  }
];

export default function TemplateLibrary({ templates, onUseTemplate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredTemplates = templateData.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || template.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'deployment': return Cloud;
      case 'security': return Shield;
      case 'cost_optimization': return DollarSign;
      case 'backup': return Download;
      case 'monitoring': return Activity;
      default: return Settings;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'deployment': return 'bg-blue-100 text-blue-800';
      case 'security': return 'bg-red-100 text-red-800';
      case 'cost_optimization': return 'bg-green-100 text-green-800';
      case 'backup': return 'bg-purple-100 text-purple-800';
      case 'monitoring': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                <option value="all">All Categories</option>
                <option value="deployment">Deployment</option>
                <option value="security">Security</option>
                <option value="backup">Backup</option>
                <option value="monitoring">Monitoring</option>
                <option value="cost_optimization">Cost Optimization</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const CategoryIcon = getCategoryIcon(template.category);
          
          return (
            <Card key={template.id} className="hover:shadow-lg transition-all duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <CategoryIcon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">{template.description}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className={getCategoryColor(template.category)}>
                    {template.category.replace('_', ' ')}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs">{template.rating}</span>
                  </div>
                </div>

                {/* Provider Compatibility */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Compatible with:</span>
                  <div className="flex gap-1">
                    {template.provider_compatibility.map(provider => (
                      <div
                        key={provider}
                        className={`w-3 h-3 rounded-full ${
                          provider === 'aws' ? 'bg-orange-500' :
                          provider === 'gcp' ? 'bg-blue-500' : 'bg-cyan-500'
                        }`}
                        title={provider.toUpperCase()}
                      />
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Usage Stats */}
                <div className="text-xs text-gray-500 border-t pt-3">
                  Used {template.usage_count} times
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    onClick={() => onUseTemplate(template)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Use Template
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}