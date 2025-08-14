/**
 * Resource Management Table Component
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 */

import React from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import { 
  TableProvider, 
  TableHeader, 
  TableHeaderGroup, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableCell,
  TableColumnHeader 
} from '@/components/ui/kibo-ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreHorizontal, 
  Play, 
  Square, 
  Trash2, 
  Settings,
  ExternalLink,
  DollarSign,
  Calendar,
  MapPin
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { AllCloudResources, CloudProviderType, ServiceStatus } from '@/types/providers';
import { getProviderColor, getProviderGradient, getStatusBadgeVariant } from '@/data/cloud-providers';
import { cn } from '@/lib/utils';

export interface ResourceTableProps {
  resources: AllCloudResources[];
  provider?: CloudProviderType;
  className?: string;
  onResourceAction?: (action: string, resource: AllCloudResources) => void;
}

// Helper function to get status color
const getStatusColor = (status: ServiceStatus): string => {
  switch (status) {
    case 'online':
      return 'text-green-600 bg-green-50';
    case 'offline':
      return 'text-red-600 bg-red-50';
    case 'maintenance':
      return 'text-blue-600 bg-blue-50';
    case 'degraded':
      return 'text-yellow-600 bg-yellow-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

// Helper function to format cost
const formatCost = (cost: { monthly: number; currency: string }): string => {
  return `${cost.currency} ${cost.monthly.toFixed(2)}/mo`;
};

// Helper function to format date
const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Resource actions component
const ResourceActions: React.FC<{
  resource: AllCloudResources;
  onAction?: (action: string, resource: AllCloudResources) => void;
}> = ({ resource, onAction }) => {
  const handleAction = (action: string) => {
    onAction?.(action, resource);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleAction('view')}>
          <ExternalLink className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction('start')}>
          <Play className="mr-2 h-4 w-4" />
          Start
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction('stop')}>
          <Square className="mr-2 h-4 w-4" />
          Stop
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction('configure')}>
          <Settings className="mr-2 h-4 w-4" />
          Configure
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={() => handleAction('delete')}
          className="text-red-600 focus:text-red-600"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const ResourceTable: React.FC<ResourceTableProps> = ({
  resources,
  provider,
  className,
  onResourceAction,
}) => {
  const columns: ColumnDef<AllCloudResources>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => {
        const resource = row.original;
        return (
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-3 h-3 rounded-full',
                `bg-gradient-to-r ${getProviderGradient(resource.provider)}`
              )}
            />
            <div>
              <div className="font-medium">{resource.name}</div>
              <div className="text-sm text-muted-foreground">{resource.id}</div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'type',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Type" />
      ),
      cell: ({ row }) => {
        const type = row.getValue('type') as string;
        return (
          <Badge variant="secondary" className="capitalize">
            {type}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'provider',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Provider" />
      ),
      cell: ({ row }) => {
        const provider = row.getValue('provider') as CloudProviderType;
        return (
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'w-6 h-6 rounded flex items-center justify-center',
                `bg-gradient-to-r ${getProviderGradient(provider)}`
              )}
            >
              <span className="text-white text-xs font-bold uppercase">
                {provider === 'gcp' ? 'GC' : provider.slice(0, 2)}
              </span>
            </div>
            <span className="capitalize">{provider}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'region',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Region" />
      ),
      cell: ({ row }) => {
        const region = row.getValue('region') as string;
        return (
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm">{region}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        const status = row.getValue('status') as ServiceStatus;
        return (
          <Badge 
            variant={getStatusBadgeVariant(status)}
            className={cn('capitalize', getStatusColor(status))}
          >
            {status}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'cost',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Cost" />
      ),
      cell: ({ row }) => {
        const cost = row.getValue('cost') as { monthly: number; currency: string };
        return (
          <div className="flex items-center gap-1">
            <DollarSign className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm font-medium">{formatCost(cost)}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'created',
      header: ({ column }) => (
        <TableColumnHeader column={column} title="Created" />
      ),
      cell: ({ row }) => {
        const created = row.getValue('created') as Date;
        return (
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm">{formatDate(created)}</span>
          </div>
        );
      },
    },
    {
      id: 'actions',
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => (
        <div className="text-right">
          <ResourceActions 
            resource={row.original} 
            onAction={onResourceAction}
          />
        </div>
      ),
    },
  ];

  // Filter resources by provider if specified
  const filteredResources = provider 
    ? resources.filter(resource => resource.provider === provider)
    : resources;

  return (
    <div className={cn('rounded-md border', className)}>
      <TableProvider columns={columns} data={filteredResources}>
        <TableHeader>
          {({ headerGroup }) => (
            <TableHeaderGroup headerGroup={headerGroup}>
              {({ header }) => <TableHead header={header} />}
            </TableHeaderGroup>
          )}
        </TableHeader>
        <TableBody>
          {({ row }) => (
            <TableRow row={row} className="hover:bg-muted/50">
              {({ cell }) => <TableCell cell={cell} />}
            </TableRow>
          )}
        </TableBody>
      </TableProvider>
    </div>
  );
};

export default ResourceTable;
