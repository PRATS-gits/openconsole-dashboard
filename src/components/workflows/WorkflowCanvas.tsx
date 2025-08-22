/**
 * Workflow Canvas Component - Infinite Canvas for CI/CD Pipeline Creation
 * OpenConsole Dashboard - Workflow Management
 */

'use client';

import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
  type OnConnect,
  type OnNodesChange,
  type OnEdgesChange,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import BaseNode, { type BaseNodeData } from './nodes/BaseNode';
import StartNode, { type StartNodeData } from './nodes/StartNode';
import EndNode, { type EndNodeData } from './nodes/EndNode';
import { cn } from '@/lib/utils';

// Node types registry
const nodeTypes = {
  base: BaseNode,
  start: StartNode,
  end: EndNode,
};

// Initial nodes for demonstration
const initialNodes: Node[] = [
  {
    id: 'start-1',
    type: 'start',
    position: { x: 100, y: 100 },
    data: {
      label: 'Start Pipeline',
      description: 'Triggered by git push',
      status: 'idle',
      trigger: 'webhook',
      provider: 'aws',
    } as StartNodeData,
  },
  {
    id: 'end-1',
    type: 'end',
    position: { x: 500, y: 100 },
    data: {
      label: 'Deploy Complete',
      description: 'Pipeline finished successfully',
      status: 'success',
      exitCode: 0,
      provider: 'aws',
    } as EndNodeData,
  },
];

const initialEdges: Edge[] = [
  {
    id: 'start-1-end-1',
    source: 'start-1',
    target: 'end-1',
    type: 'default',
    animated: false,
  },
];

export interface WorkflowCanvasProps {
  className?: string;
  onNodesChange?: (nodes: Node[]) => void;
  onEdgesChange?: (edges: Edge[]) => void;
  onNodeClick?: (event: React.MouseEvent, node: Node) => void;
  onEdgeClick?: (event: React.MouseEvent, edge: Edge) => void;
  readOnly?: boolean;
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  className,
  onNodesChange: onExternalNodesChange,
  onEdgesChange: onExternalEdgesChange,
  onNodeClick,
  onEdgeClick,
  readOnly = false,
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Handle node changes with external callback
  const handleNodesChange: OnNodesChange = useCallback((changes) => {
    onNodesChange(changes);
    onExternalNodesChange?.(nodes);
  }, [onNodesChange, onExternalNodesChange, nodes]);

  // Handle edge changes with external callback
  const handleEdgesChange: OnEdgesChange = useCallback((changes) => {
    onEdgesChange(changes);
    onExternalEdgesChange?.(edges);
  }, [onEdgesChange, onExternalEdgesChange, edges]);

  // Handle new connections
  const onConnect: OnConnect = useCallback((params: Connection) => {
    if (!readOnly) {
      setEdges((eds) => addEdge({
        ...params,
        type: 'default',
        animated: false,
      }, eds));
    }
  }, [setEdges, readOnly]);

  return (
    <div className={cn('h-[600px] w-full border border-border rounded-lg overflow-hidden', className)}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.2,
          minZoom: 0.5,
          maxZoom: 2,
        }}
        deleteKeyCode={readOnly ? null : ['Backspace', 'Delete']}
        selectionKeyCode={readOnly ? null : ['Shift']}
        multiSelectionKeyCode={readOnly ? null : ['Ctrl', 'Meta']}
        panOnDrag={!readOnly}
        nodesDraggable={!readOnly}
        nodesConnectable={!readOnly}
        elementsSelectable={!readOnly}
        className="bg-background"
      >
        <Controls 
          className="bg-background border border-border shadow-md"
          showZoom={true}
          showFitView={true}
          showInteractive={!readOnly}
        />
        <MiniMap 
          className="bg-background border border-border shadow-md"
          nodeStrokeColor={(node) => {
            if (node.type === 'start') return '#10b981'; // green
            if (node.type === 'end') return '#ef4444'; // red
            return '#6b7280'; // gray
          }}
          nodeColor={(node) => {
            if (node.selected) return '#3b82f6'; // blue
            if (node.type === 'start') return '#dcfce7'; // light green
            if (node.type === 'end') return '#fee2e2'; // light red
            return '#f3f4f6'; // light gray
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          className="opacity-50"
        />
      </ReactFlow>
    </div>
  );
};

export default WorkflowCanvas;
