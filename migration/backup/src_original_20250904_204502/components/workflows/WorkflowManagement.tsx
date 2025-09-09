/**
 * Workflow Management Component
 * OpenConsole Dashboard - CI/CD Pipeline & Task Management
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  KanbanProvider, 
  KanbanBoard, 
  KanbanHeader, 
  KanbanCards, 
  KanbanCard,
  type DragEndEvent 
} from '../ui/kibo-ui/kanban';
import { 
  Plus, 
  GitBranch, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Play,
  Pause,
  MoreHorizontal,
  User,
  Calendar,
  Activity,
  Workflow,
  ListTodo,
  BarChart3
} from 'lucide-react';
import type { CloudProviderType } from '@/types/providers';
import { getProviderColor, getProviderGradient } from '@/data/cloud-providers';
import { cn } from '@/lib/utils';
import WorkflowCanvas from './WorkflowCanvas';

export interface WorkflowTask {
  id: string;
  name: string;
  description: string;
  column: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  assignee: string;
  provider: CloudProviderType;
  created: Date;
  dueDate?: Date;
  tags: string[];
  pipelineId?: string;
  [key: string]: unknown; // Index signature for Kanban compatibility
}

export interface WorkflowColumn {
  id: string;
  name: string;
  color: string;
  count?: number;
  [key: string]: unknown; // Index signature for Kanban compatibility
}

export interface Pipeline {
  id: string;
  name: string;
  status: 'running' | 'success' | 'failed' | 'pending';
  provider: CloudProviderType;
  branch: string;
  commit: string;
  author: string;
  duration: number;
  startTime: Date;
  tasks: number;
}

export interface WorkflowManagementProps {
  tasks?: WorkflowTask[];
  columns?: WorkflowColumn[];
  pipelines?: Pipeline[];
  provider?: CloudProviderType;
  className?: string;
  onTaskMove?: (tasks: WorkflowTask[]) => void;
  onTaskCreate?: (task: Partial<WorkflowTask>) => void;
  onPipelineAction?: (action: string, pipeline: Pipeline) => void;
}

// Mock data for development
const mockColumns: WorkflowColumn[] = [
  { id: 'backlog', name: 'Backlog', color: 'bg-gray-100', count: 8 },
  { id: 'todo', name: 'To Do', color: 'bg-blue-100', count: 5 },
  { id: 'in-progress', name: 'In Progress', color: 'bg-yellow-100', count: 3 },
  { id: 'review', name: 'Review', color: 'bg-purple-100', count: 2 },
  { id: 'done', name: 'Done', color: 'bg-green-100', count: 12 }
];

const mockTasks: WorkflowTask[] = [
  {
    id: 'task-1',
    name: 'Deploy AWS Lambda Function',
    description: 'Deploy the new user authentication Lambda function to production',
    column: 'todo',
    priority: 'high',
    status: 'pending',
    assignee: 'John Doe',
    provider: 'aws',
    created: new Date(),
    dueDate: new Date(Date.now() + 86400000 * 2),
    tags: ['aws', 'lambda', 'authentication'],
    pipelineId: 'pipeline-1'
  },
  {
    id: 'task-2',
    name: 'Configure GCP Storage Bucket',
    description: 'Set up new storage bucket for media files with proper permissions',
    column: 'in-progress',
    priority: 'medium',
    status: 'in-progress',
    assignee: 'Jane Smith',
    provider: 'gcp',
    created: new Date(),
    tags: ['gcp', 'storage', 'media']
  },
  {
    id: 'task-3',
    name: 'Azure Database Migration',
    description: 'Migrate customer data from old SQL Server to Azure SQL Database',
    column: 'review',
    priority: 'urgent',
    status: 'completed',
    assignee: 'Bob Wilson',
    provider: 'azure',
    created: new Date(),
    dueDate: new Date(Date.now() + 86400000),
    tags: ['azure', 'database', 'migration']
  },
  {
    id: 'task-4',
    name: 'Update EC2 Security Groups',
    description: 'Review and update security group rules for production instances',
    column: 'backlog',
    priority: 'low',
    status: 'pending',
    assignee: 'Alice Johnson',
    provider: 'aws',
    created: new Date(),
    tags: ['aws', 'security', 'ec2']
  },
  {
    id: 'task-5',
    name: 'Implement CI/CD Pipeline',
    description: 'Set up automated deployment pipeline for React application',
    column: 'done',
    priority: 'high',
    status: 'completed',
    assignee: 'Mike Chen',
    provider: 'gcp',
    created: new Date(),
    tags: ['cicd', 'deployment', 'react']
  }
];

const mockPipelines: Pipeline[] = [
  {
    id: 'pipeline-1',
    name: 'Frontend Deployment',
    status: 'running',
    provider: 'aws',
    branch: 'main',
    commit: 'a1b2c3d',
    author: 'John Doe',
    duration: 245,
    startTime: new Date(),
    tasks: 3
  },
  {
    id: 'pipeline-2',
    name: 'Backend API Deploy',
    status: 'success',
    provider: 'gcp',
    branch: 'develop',
    commit: 'e4f5g6h',
    author: 'Jane Smith',
    duration: 180,
    startTime: new Date(Date.now() - 300000),
    tasks: 5
  },
  {
    id: 'pipeline-3',
    name: 'Database Migration',
    status: 'failed',
    provider: 'azure',
    branch: 'hotfix/db-fix',
    commit: 'i7j8k9l',
    author: 'Bob Wilson',
    duration: 0,
    startTime: new Date(Date.now() - 600000),
    tasks: 2
  }
];

// Helper functions
const getPriorityColor = (priority: WorkflowTask['priority']): string => {
  switch (priority) {
    case 'urgent':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'high':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getStatusIcon = (status: Pipeline['status']) => {
  switch (status) {
    case 'running':
      return <Activity className="h-4 w-4 text-blue-500 animate-pulse" />;
    case 'success':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'failed':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'pending':
      return <Clock className="h-4 w-4 text-yellow-500" />;
    default:
      return <AlertTriangle className="h-4 w-4 text-gray-500" />;
  }
};

const formatDuration = (seconds: number): string => {
  if (seconds === 0) return 'N/A';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
};

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Task Card Component
const TaskCard: React.FC<{ task: WorkflowTask }> = ({ task }) => {
  return (
    <KanbanCard 
      id={task.id} 
      name={task.name} 
      column={task.column}
      className="transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-primary/30 group"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{task.name}</h4>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 group-hover:text-muted-foreground/80 transition-colors">
              {task.description}
            </p>
          </div>
          <div
            className={cn(
              'w-6 h-6 rounded flex items-center justify-center ml-2 transition-all group-hover:scale-110',
              `bg-gradient-to-r ${getProviderGradient(task.provider)}`
            )}
          >
            <span className="text-white text-xs font-bold uppercase">
              {task.provider === 'gcp' ? 'GC' : task.provider.slice(0, 2)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge 
            variant="outline" 
            className={cn('text-xs transition-all group-hover:scale-105', getPriorityColor(task.priority))}
          >
            {task.priority}
          </Badge>
          {task.dueDate && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-primary/70 transition-colors">
              <Calendar className="h-3 w-3 transition-transform group-hover:scale-110" />
              {formatDate(task.dueDate)}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 group-hover:text-primary/70 transition-colors">
            <User className="h-3 w-3 text-muted-foreground transition-transform group-hover:scale-110" />
            <span className="text-xs text-muted-foreground">{task.assignee}</span>
          </div>
          <div className="flex gap-1">
            {task.tags.slice(0, 2).map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="text-xs transition-all group-hover:scale-105 group-hover:shadow-sm"
              >
                {tag}
              </Badge>
            ))}
            {task.tags.length > 2 && (
              <Badge 
                variant="secondary" 
                className="text-xs transition-all group-hover:scale-105 group-hover:shadow-sm"
              >
                +{task.tags.length - 2}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </KanbanCard>
  );
};

// Pipeline Status Component
const PipelineStatus: React.FC<{
  pipelines: Pipeline[];
  onPipelineAction?: (action: string, pipeline: Pipeline) => void;
}> = ({ pipelines, onPipelineAction }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">CI/CD Pipelines</h3>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          New Pipeline
        </Button>
      </div>
      
      <div className="grid gap-3">
        {pipelines.map((pipeline) => (
          <Card 
            key={pipeline.id}
            className="transition-all duration-300 hover:shadow-lg hover:scale-[1.01] hover:border-primary/30 group cursor-pointer"
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="transition-transform group-hover:scale-110">
                    {getStatusIcon(pipeline.status)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium group-hover:text-primary transition-colors">{pipeline.name}</h4>
                      <div
                        className={cn(
                          'w-4 h-4 rounded flex items-center justify-center transition-all group-hover:scale-110',
                          `bg-gradient-to-r ${getProviderGradient(pipeline.provider)}`
                        )}
                      >
                        <span className="text-white text-xs font-bold uppercase">
                          {pipeline.provider === 'gcp' ? 'G' : pipeline.provider.slice(0, 1)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground group-hover:text-muted-foreground/80 transition-colors">
                      <div className="flex items-center gap-1">
                        <GitBranch className="h-3 w-3 transition-transform group-hover:scale-110" />
                        {pipeline.branch}
                      </div>
                      <span>#{pipeline.commit}</span>
                      <span>by {pipeline.author}</span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 transition-transform group-hover:scale-110" />
                        {formatDuration(pipeline.duration)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className="transition-all group-hover:scale-105 group-hover:shadow-sm"
                  >
                    {pipeline.tasks} tasks
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="transition-all hover:scale-110 hover:bg-accent/50"
                  >
                    {pipeline.status === 'running' ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="transition-all hover:scale-110 hover:bg-accent/50"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const WorkflowManagement: React.FC<WorkflowManagementProps> = ({
  tasks = mockTasks,
  columns = mockColumns,
  pipelines = mockPipelines,
  provider,
  className,
  onTaskMove,
  onTaskCreate,
  onPipelineAction,
}) => {
  const [workflowTasks, setWorkflowTasks] = useState<WorkflowTask[]>(tasks);

  // Filter tasks by provider if specified
  const filteredTasks = provider 
    ? workflowTasks.filter(task => task.provider === provider)
    : workflowTasks;

  // Filter pipelines by provider if specified
  const filteredPipelines = provider 
    ? pipelines.filter(pipeline => pipeline.provider === provider)
    : pipelines;

  const handleDragEnd = (event: DragEndEvent) => {
    const updatedTasks = [...workflowTasks];
    onTaskMove?.(updatedTasks);
  };

  const handleDataChange = (newTasks: WorkflowTask[]) => {
    setWorkflowTasks(newTasks);
    onTaskMove?.(newTasks);
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Workflow Management</h2>
          <p className="text-muted-foreground">
            Manage CI/CD pipelines and track deployment tasks
          </p>
        </div>
        <Button onClick={() => onTaskCreate?.({})}>
          <Plus className="h-4 w-4 mr-2" />
          New Task
        </Button>
      </div>

      {/* Pipeline Status */}
      <PipelineStatus 
        pipelines={filteredPipelines} 
        onPipelineAction={onPipelineAction}
      />

      {/* Main Content Tabs */}
      <Tabs defaultValue="canvas" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="canvas" className="flex items-center gap-2">
            <Workflow className="h-4 w-4" />
            Pipeline Canvas
          </TabsTrigger>
          <TabsTrigger value="tasks" className="flex items-center gap-2">
            <ListTodo className="h-4 w-4" />
            Task Board
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Pipeline Canvas Tab */}
        <TabsContent value="canvas" className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Visual Pipeline Editor</h3>
            <WorkflowCanvas
              className="mb-4"
              onNodeClick={(event, node) => {
                console.log('Node clicked:', node);
              }}
              onEdgeClick={(event, edge) => {
                console.log('Edge clicked:', edge);
              }}
            />
          </div>
        </TabsContent>

        {/* Task Board Tab */}
        <TabsContent value="tasks" className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Task Board</h3>
            <div className="h-96 overflow-hidden">
              <KanbanProvider
                columns={columns}
                data={filteredTasks}
                onDataChange={handleDataChange}
                onDragEnd={handleDragEnd}
              >
                {(column) => (
                  <KanbanBoard key={column.id} id={column.id}>
                    <KanbanHeader className="flex items-center justify-between">
                      <span>{column.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        {filteredTasks.filter(task => task.column === column.id).length}
                      </Badge>
                    </KanbanHeader>
                    <KanbanCards id={column.id}>
                      {(item) => <TaskCard key={item.id} task={item as WorkflowTask} />}
                    </KanbanCards>
                  </KanbanBoard>
                )}
              </KanbanProvider>
            </div>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Workflow Analytics</h3>
            
            {/* Task Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {columns.map((column) => {
                const columnTasks = filteredTasks.filter(task => task.column === column.id);
                return (
                  <Card key={column.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{column.name}</p>
                          <p className="text-2xl font-bold">{columnTasks.length}</p>
                        </div>
                        <div className={cn('w-8 h-8 rounded-full', column.color)} />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Pipeline Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Pipeline Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {filteredPipelines.filter(p => p.status === 'success').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Successful</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">
                      {filteredPipelines.filter(p => p.status === 'failed').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Failed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      {filteredPipelines.filter(p => p.status === 'running').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Running</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WorkflowManagement;