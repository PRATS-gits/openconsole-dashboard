/**
 * Start Node Component for Workflow Canvas
 * OpenConsole Dashboard - Workflow Management
 */

import React from 'react';
import { Position } from '@xyflow/react';
import { Play } from 'lucide-react';
import BaseNode, { type BaseNodeProps, type BaseNodeData } from './BaseNode';

export interface StartNodeData extends BaseNodeData {
  trigger?: 'manual' | 'webhook' | 'schedule' | 'event';
  scheduleConfig?: {
    cron?: string;
    timezone?: string;
  };
  webhookConfig?: {
    url?: string;
    secret?: string;
  };
}

export interface StartNodeProps extends Omit<BaseNodeProps, 'data'> {
  data: StartNodeData;
}

export const StartNode: React.FC<StartNodeProps> = (props) => {
  return (
    <BaseNode
      {...props}
      handlePositions={{
        source: [Position.Right],
        target: [], // Start nodes don't have inputs
      }}
    />
  );
};

export default StartNode;
