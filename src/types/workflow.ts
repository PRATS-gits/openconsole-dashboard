/**
 * Workflow Type Definitions
 * Based on Base44 entities for compatibility
 */

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  category: 'deployment' | 'testing' | 'backup' | 'monitoring' | 'security' | 'cost_optimization';
  definition: {
    nodes: WorkflowNode[];
    connections: WorkflowConnection[];
  };
  version: string;
  status: 'active' | 'paused' | 'draft';
  trigger_config: Record<string, any>;
  last_execution?: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  tags?: string[];
}

export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'approval';
  position: {
    x: number;
    y: number;
  };
  data: {
    label: string;
    description?: string;
    config?: Record<string, any>;
    provider?: string;
    status?: 'idle' | 'running' | 'success' | 'error' | 'pending';
  };
}

export interface WorkflowConnection {
  id: string;
  source: string;
  target: string;
  type?: string;
  data?: {
    condition?: string;
    label?: string;
  };
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  trigger_type: 'scheduled' | 'threshold' | 'manual' | 'event';
  actions: WorkflowAction[];
  schedule?: {
    cron_expression?: string;
    timezone?: string;
  };
  conditions?: WorkflowCondition[];
  status: 'active' | 'paused' | 'draft';
  created_at: string;
  updated_at: string;
  last_execution?: string;
  execution_count: number;
  success_rate: number;
}

export interface WorkflowAction {
  type: string;
  config: Record<string, any>;
  timeout?: number;
  retry_config?: {
    max_retries: number;
    delay: number;
  };
}

export interface WorkflowCondition {
  field: string;
  operator: '>' | '<' | '>=' | '<=' | '==' | '!=';
  value: any;
  type: 'metric_threshold' | 'resource_status' | 'cost_limit';
}

export interface WorkflowExecution {
  id: string;
  workflow_id: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  started_at: string;
  completed_at?: string;
  duration?: number;
  logs: WorkflowExecutionLog[];
  results?: Record<string, any>;
  error_message?: string;
  triggered_by: string;
  trigger_type: 'scheduled' | 'manual' | 'event' | 'threshold';
}

export interface WorkflowExecutionLog {
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  message: string;
  step?: string;
  data?: Record<string, any>;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  definition: WorkflowDefinition['definition'];
  variables: WorkflowTemplateVariable[];
  tags: string[];
  author: string;
  version: string;
  created_at: string;
  usage_count: number;
  rating?: number;
}

export interface WorkflowTemplateVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  description: string;
  required: boolean;
  default_value?: any;
  validation?: {
    pattern?: string;
    min?: number;
    max?: number;
    options?: string[];
  };
}

export interface WorkflowApproval {
  id: string;
  workflow_execution_id: string;
  step_id: string;
  status: 'pending' | 'approved' | 'rejected';
  requested_by: string;
  requested_at: string;
  reviewed_by?: string;
  reviewed_at?: string;
  comments?: string;
  approval_type: 'manual' | 'automatic';
  conditions?: WorkflowCondition[];
}

// Node configuration types for different node types
export interface NodeConfiguration {
  schedule?: {
    cron_expression: string;
    timezone: string;
    enabled: boolean;
  };
  deploy?: {
    provider: 'aws' | 'gcp' | 'azure';
    resource_type: 'compute' | 'storage' | 'database';
    region: string;
    instance_type: string;
  };
  backup?: {
    resource_filter: string;
    retention_days: number;
    compression: boolean;
  };
  condition?: {
    condition_type: 'metric_threshold' | 'resource_status' | 'cost_limit';
    operator: '>' | '<' | '>=' | '<=' | '==' | '!=';
    value: string;
  };
  notify?: {
    notification_type: 'email' | 'slack' | 'webhook';
    recipients: string;
    message: string;
  };
}

// Helper types
export type NodeType = 'trigger' | 'action' | 'condition' | 'approval';
export type WorkflowStatus = 'active' | 'paused' | 'draft';
export type ExecutionStatus = 'running' | 'completed' | 'failed' | 'cancelled';
export type TriggerType = 'scheduled' | 'threshold' | 'manual' | 'event';
