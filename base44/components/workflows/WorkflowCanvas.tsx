import React, { useState, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Play, 
  Settings, 
  Trash2, 
  Plus,
  GitBranch,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react";

const nodeTypes = {
  trigger: { color: 'bg-blue-500', icon: Play },
  action: { color: 'bg-green-500', icon: Settings },
  condition: { color: 'bg-yellow-500', icon: GitBranch },
  approval: { color: 'bg-purple-500', icon: CheckCircle }
};

export default function WorkflowCanvas({ 
  workflow, 
  onUpdateWorkflow, 
  onSelectNode, 
  onAddNode,
  onUpdateNode,
  onDeleteNode,
  onAddConnection
}) {
  const [draggedItem, setDraggedItem] = useState(null);
  const canvasRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (!draggedItem) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const position = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };

    onAddNode(draggedItem, position);
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const renderNode = (node) => {
    const nodeType = nodeTypes[node.type] || nodeTypes.action;
    
    return (
      <Card
        key={node.id}
        className="absolute bg-white border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-all duration-200 min-w-[180px]"
        style={{ 
          left: node.position?.x || 100, 
          top: node.position?.y || 100 
        }}
        onClick={() => onSelectNode(node)}
      >
        <div className="p-3">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 ${nodeType.color} text-white rounded-lg`}>
              <nodeType.icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{node.data?.label || node.type}</p>
              <p className="text-xs text-gray-500">{node.type}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-red-500 hover:bg-red-50"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNode(node.id);
              }}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          
          {node.data?.config && Object.keys(node.data.config).length > 0 && (
            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
              Configured
            </div>
          )}
        </div>
      </Card>
    );
  };

  const renderConnections = () => {
    if (!workflow.definition?.connections) return null;

    return workflow.definition.connections.map((connection) => {
      const sourceNode = workflow.definition.nodes.find(n => n.id === connection.source);
      const targetNode = workflow.definition.nodes.find(n => n.id === connection.target);
      
      if (!sourceNode || !targetNode) return null;

      const sourceX = (sourceNode.position?.x || 100) + 90; // Center of source node
      const sourceY = (sourceNode.position?.y || 100) + 40;
      const targetX = (targetNode.position?.x || 100) + 90;
      const targetY = (targetNode.position?.y || 100) + 40;

      return (
        <svg
          key={connection.id}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
        >
          <defs>
            <marker
              id={`arrowhead-${connection.id}`}
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="#6b7280"
              />
            </marker>
          </defs>
          <path
            d={`M ${sourceX} ${sourceY} L ${targetX} ${targetY}`}
            stroke="#6b7280"
            strokeWidth="2"
            markerEnd={`url(#arrowhead-${connection.id})`}
          />
        </svg>
      );
    });
  };

  return (
    <div className="relative w-full h-full">
      {/* Canvas Toolbar */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-1" />
          Add Node
        </Button>
        <Button variant="outline" size="sm">
          Auto Layout
        </Button>
      </div>

      {/* Canvas Area */}
      <div
        ref={canvasRef}
        className="w-full h-full relative"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{ 
          backgroundImage: `
            radial-gradient(circle, #e5e7eb 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      >
        {/* Connections */}
        {renderConnections()}

        {/* Nodes */}
        {workflow.definition?.nodes?.map(renderNode)}

        {/* Empty State */}
        {(!workflow.definition?.nodes || workflow.definition.nodes.length === 0) && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Card className="p-8 text-center">
              <GitBranch className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-600 mb-2">Start Building Your Workflow</p>
              <p className="text-sm text-gray-500 mb-4">Drag nodes from the left panel to create your automation</p>
              <Button variant="outline" onClick={() => onAddNode('trigger', { x: 300, y: 200 })}>
                <Plus className="w-4 h-4 mr-2" />
                Add Trigger Node
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}