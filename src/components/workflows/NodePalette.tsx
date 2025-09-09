import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Play, 
  Settings, 
  GitBranch, 
  CheckCircle, 
  Clock, 
  Mail,
  Database,
  Server,
  Code,
  Shield,
  DollarSign
} from "lucide-react";

const nodeCategories = [
  {
    name: 'Triggers',
    nodes: [
      { type: 'schedule', label: 'Schedule', icon: Clock, description: 'Run on schedule' },
      { type: 'webhook', label: 'Webhook', icon: Settings, description: 'HTTP trigger' },
      { type: 'alert', label: 'Alert', icon: Shield, description: 'Alert-based trigger' }
    ]
  },
  {
    name: 'Actions',
    nodes: [
      { type: 'deploy', label: 'Deploy', icon: Server, description: 'Deploy resources' },
      { type: 'backup', label: 'Backup', icon: Database, description: 'Create backup' },
      { type: 'scale', label: 'Scale', icon: Settings, description: 'Auto-scale resources' },
      { type: 'notify', label: 'Notify', icon: Mail, description: 'Send notification' }
    ]
  },
  {
    name: 'Logic',
    nodes: [
      { type: 'condition', label: 'Condition', icon: GitBranch, description: 'If/else logic' },
      { type: 'approval', label: 'Approval', icon: CheckCircle, description: 'Manual approval' },
      { type: 'script', label: 'Script', icon: Code, description: 'Custom code' }
    ]
  }
];

interface NodePaletteProps {
  onAddNode: (nodeType: string) => void;
}

export default function NodePalette({ onAddNode }: NodePaletteProps) {
  const handleDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.setData('nodeType', nodeType);
  };

  return (
    <div className="space-y-4">
      {nodeCategories.map((category) => (
        <Card key={category.name}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{category.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {category.nodes.map((node) => (
              <div
                key={node.type}
                draggable
                onDragStart={(e) => handleDragStart(e, node.type)}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-move transition-colors"
              >
                <div className="p-2 bg-gray-100 rounded">
                  <node.icon className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{node.label}</p>
                  <p className="text-xs text-gray-500">{node.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
