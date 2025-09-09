import React, { useState, useEffect, useCallback } from "react";
import { WorkflowDefinition, WorkflowTemplate } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  Save, 
  Play, 
  ArrowLeft, 
  Plus, 
  Settings,
  Copy,
  Trash2
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import WorkflowCanvas from "../components/workflows/WorkflowCanvas";
import NodePalette from "../components/workflows/NodePalette";
import PropertyPanel from "../components/workflows/PropertyPanel";

export default function WorkflowBuilder() {
  const [workflow, setWorkflow] = useState({
    name: '',
    description: '',
    category: 'deployment',
    definition: { nodes: [], connections: [] },
    status: 'draft'
  });
  const [selectedNode, setSelectedNode] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Check if editing existing workflow
    const urlParams = new URLSearchParams(window.location.search);
    const workflowId = urlParams.get('id');
    if (workflowId) {
      loadWorkflow(workflowId);
    }
  }, []);

  const loadWorkflow = async (workflowId) => {
    try {
      const workflows = await WorkflowDefinition.list();
      const existingWorkflow = workflows.find(w => w.id === workflowId);
      if (existingWorkflow) {
        setWorkflow(existingWorkflow);
        setIsEditing(true);
      }
    } catch (error) {
      console.error("Error loading workflow:", error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isEditing) {
        await WorkflowDefinition.update(workflow.id, workflow);
      } else {
        await WorkflowDefinition.create(workflow);
      }
      // Redirect back to workflows page
      window.location.href = createPageUrl('Workflows');
    } catch (error) {
      console.error("Error saving workflow:", error);
    }
    setSaving(false);
  };

  const addNode = useCallback((nodeType, position) => {
    const newNode = {
      id: `node_${Date.now()}`,
      type: nodeType,
      position,
      data: {
        label: nodeType.charAt(0).toUpperCase() + nodeType.slice(1),
        config: {}
      }
    };

    setWorkflow(prev => ({
      ...prev,
      definition: {
        ...prev.definition,
        nodes: [...prev.definition.nodes, newNode]
      }
    }));
  }, []);

  const updateNode = useCallback((nodeId, updates) => {
    setWorkflow(prev => ({
      ...prev,
      definition: {
        ...prev.definition,
        nodes: prev.definition.nodes.map(node =>
          node.id === nodeId ? { ...node, ...updates } : node
        )
      }
    }));
  }, []);

  const deleteNode = useCallback((nodeId) => {
    setWorkflow(prev => ({
      ...prev,
      definition: {
        nodes: prev.definition.nodes.filter(node => node.id !== nodeId),
        connections: prev.definition.connections.filter(conn => 
          conn.source !== nodeId && conn.target !== nodeId
        )
      }
    }));
  }, []);

  const addConnection = useCallback((source, target) => {
    const newConnection = { id: `conn_${Date.now()}`, source, target };
    setWorkflow(prev => ({
      ...prev,
      definition: {
        ...prev.definition,
        connections: [...prev.definition.connections, newConnection]
      }
    }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b bg-white px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Workflows')}>
              <Button variant="outline" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold">
                {isEditing ? `Edit: ${workflow.name}` : 'New Workflow'}
              </h1>
              <p className="text-sm text-gray-500">Drag and drop to build your automation workflow</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline">
              <Play className="w-4 h-4 mr-2" />
              Test Run
            </Button>
            <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Workflow'}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Node Palette */}
        <div className="w-80 border-r bg-white overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Workflow Info */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-2">
                  <Label>Workflow Name</Label>
                  <Input
                    value={workflow.name}
                    onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter workflow name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={workflow.category}
                    onValueChange={(value) => setWorkflow(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deployment">Deployment</SelectItem>
                      <SelectItem value="testing">Testing</SelectItem>
                      <SelectItem value="backup">Backup</SelectItem>
                      <SelectItem value="monitoring">Monitoring</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="cost_optimization">Cost Optimization</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={workflow.description}
                    onChange={(e) => setWorkflow(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe what this workflow does"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Node Palette */}
            <NodePalette onAddNode={addNode} />
          </div>
        </div>

        {/* Workflow Canvas */}
        <div className="flex-1 bg-gray-100">
          <WorkflowCanvas
            workflow={workflow}
            onUpdateWorkflow={setWorkflow}
            onSelectNode={setSelectedNode}
            onAddNode={addNode}
            onUpdateNode={updateNode}
            onDeleteNode={deleteNode}
            onAddConnection={addConnection}
          />
        </div>

        {/* Property Panel */}
        {selectedNode && (
          <div className="w-80 border-l bg-white overflow-y-auto">
            <PropertyPanel
              node={selectedNode}
              onUpdateNode={(updates) => updateNode(selectedNode.id, updates)}
              onClose={() => setSelectedNode(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}