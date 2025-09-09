/**
 * Base Node Component for Workflow Canvas
 * OpenConsole Dashboard - Workflow Management
 */

import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { cn } from '@/lib/utils';
import { 
  Play, 
  Pause, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Settings,
  MoreHorizontal
} from 'lucide-react';
import type { CloudProviderType } from '@/types/providers';
import { getProviderColor } from '@/data/cloud-providers';

export type NodeStatus = 'idle' | 'running' | 'success' | 'error' | 'warning' | 'pending';

export interface BaseNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  status: NodeStatus;
  provider?: CloudProviderType;
  config?: Record<string, unknown>;
  executionTime?: number;
  lastRun?: Date;
}

export interface BaseNodeProps extends NodeProps {
  data: BaseNodeData;
  className?: string;
  showHandles?: boolean;
  handlePositions?: {
    source?: Position[];
    target?: Position[];
  };
}

const statusIcons = {
  idle: Clock,
  running: Play,
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  pending: Pause,
} as const;

const statusColors = {
  idle: 'text-muted-foreground',
  running: 'text-blue-500',
  success: 'text-green-500',
  error: 'text-red-500',
  warning: 'text-yellow-500',
  pending: 'text-orange-500',
} as const;

export const BaseNode: React.FC<BaseNodeProps> = ({
  data,
  selected,
  className,
  showHandles = true,
  handlePositions = {
    source: [Position.Right],
    target: [Position.Left],
  },
}) => {
  const StatusIcon = statusIcons[data.status];
  const providerColor = data.provider ? getProviderColor(data.provider) : '';

  return (
    <div className={cn('group', className)}>
      <Card 
        className={cn(
          'min-w-[200px] transition-all duration-200 hover:shadow-md',
          selected && 'ring-2 ring-primary ring-offset-2',
          'cursor-pointer'
        )}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StatusIcon 
                className={cn('h-4 w-4', statusColors[data.status])} 
              />
              <CardTitle className="text-sm font-medium">
                {data.label}
              </CardTitle>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Settings className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
              <MoreHorizontal className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
            </div>
          </div>
          {data.description && (
            <p className="text-xs text-muted-foreground mt-1">
              {data.description}
            </p>
          )}
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {data.provider && (
                <Badge 
                  variant="outline" 
                  className={cn('text-xs', providerColor)}
                >
                  {data.provider.toUpperCase()}
                </Badge>
              )}
              <Badge 
                variant={data.status === 'success' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {data.status}
              </Badge>
            </div>
            {data.executionTime && (
              <span className="text-xs text-muted-foreground">
                {data.executionTime}ms
              </span>
            )}
          </div>
          
          {data.lastRun && (
            <div className="mt-2 text-xs text-muted-foreground">
              Last run: {data.lastRun.toLocaleTimeString()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Node Handles */}
      {showHandles && (
        <>
          {handlePositions.target?.map((position, index) => (
            <Handle
              key={`target-${index}`}
              type="target"
              position={position}
              className="w-3 h-3 !bg-primary border-2 border-background"
            />
          ))}
          {handlePositions.source?.map((position, index) => (
            <Handle
              key={`source-${index}`}
              type="source"
              position={position}
              className="w-3 h-3 !bg-primary border-2 border-background"
            />
          ))}
        </>
      )}
    </div>
  );
};

export default BaseNode;
