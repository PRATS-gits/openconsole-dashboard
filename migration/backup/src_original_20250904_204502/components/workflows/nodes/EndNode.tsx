/**
 * End Node Component for Workflow Canvas
 * OpenConsole Dashboard - Workflow Management
 */

import React from 'react';
import { Position } from '@xyflow/react';
import { Square } from 'lucide-react';
import BaseNode, { type BaseNodeProps, type BaseNodeData } from './BaseNode';

export interface EndNodeData extends BaseNodeData {
  exitCode?: number;
  cleanup?: boolean;
  notifications?: {
    email?: string[];
    slack?: string;
    webhook?: string;
  };
}

export interface EndNodeProps extends Omit<BaseNodeProps, 'data'> {
  data: EndNodeData;
}

export const EndNode: React.FC<EndNodeProps> = (props) => {
  return (
    <BaseNode
      {...props}
      handlePositions={{
        source: [], // End nodes don't have outputs
        target: [Position.Left],
      }}
    />
  );
};

export default EndNode;
