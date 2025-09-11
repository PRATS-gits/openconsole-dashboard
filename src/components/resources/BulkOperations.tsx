/**
 * BulkOperations - Recreation of Base44 BulkOperations Component
 * Batch resource management with contextual actions and confirmation dialogs
 * 
 * @description Professional bulk operations interface with:
 * - Contextual action availability based on resource states
 * - Confirmation dialogs for destructive operations
 * - Loading states and progress indicators
 * - Resource state summaries and selection management
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { 
  Play, 
  Square, 
  RefreshCw, 
  Trash2, 
  Download, 
  MapPin,
  Settings,
  CheckSquare,
  X,
  Loader2,
  MoreHorizontal
} from 'lucide-react';
import { CloudResource } from '@/data/mockResources';

// TypeScript interfaces
interface BulkOperationsProps {
  selectedResources: CloudResource[];
  onBulkAction: (action: string, resources: CloudResource[], params?: any) => Promise<void>;
  onClearSelection: () => void;
  onExport?: () => void;
  className?: string;
}

interface BulkActionParams {
  region?: string;
  confirmationRequired?: boolean;
}

export function BulkOperations({ 
  selectedResources, 
  onBulkAction, 
  onClearSelection,
  onExport,
  className = ""
}: BulkOperationsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  // Calculate action availability based on selected resources
  const canStart = selectedResources.some(r => r.status === 'stopped');
  const canStop = selectedResources.some(r => r.status === 'running');
  const canRestart = selectedResources.some(r => r.status === 'running');
  const hasErrors = selectedResources.some(r => r.status === 'error');

  // Resource state counts
  const stateCounts = {
    running: selectedResources.filter(r => r.status === 'running').length,
    stopped: selectedResources.filter(r => r.status === 'stopped').length,
    error: selectedResources.filter(r => r.status === 'error').length,
    pending: selectedResources.filter(r => r.status === 'pending').length,
  };

  // Provider counts
  const providerCounts = {
    aws: selectedResources.filter(r => r.provider === 'aws').length,
    gcp: selectedResources.filter(r => r.provider === 'gcp').length,
    azure: selectedResources.filter(r => r.provider === 'azure').length,
  };

  // Handle bulk action execution
  const handleBulkAction = async (action: string, params: BulkActionParams = {}) => {
    setIsLoading(true);
    setLoadingAction(action);
    
    try {
      await onBulkAction(action, selectedResources, params);
    } catch (error) {
      console.error(`Bulk action ${action} failed:`, error);
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
    }
  };

  // Get loading icon for specific action
  const getActionIcon = (action: string, DefaultIcon: any) => {
    if (loadingAction === action) {
      return <Loader2 className="w-4 h-4 animate-spin" />;
    }
    return <DefaultIcon className="w-4 h-4" />;
  };

  // Don't render if no resources selected
  if (selectedResources.length === 0) return null;

  return (
    <Card className={`border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 ${className}`}>
      <CardContent className="p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Selection Summary */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-blue-600" />
              <span className="font-medium">
                {selectedResources.length} resource{selectedResources.length !== 1 ? 's' : ''} selected
              </span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onClearSelection}
                className="h-6 w-6 p-0 hover:bg-blue-100 dark:hover:bg-blue-900"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            {/* State Summary Badges */}
            <div className="flex flex-wrap gap-2">
              {stateCounts.running > 0 && (
                <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 text-xs">
                  {stateCounts.running} running
                </Badge>
              )}
              {stateCounts.stopped > 0 && (
                <Badge variant="outline" className="bg-gray-50 border-gray-200 text-gray-700 text-xs">
                  {stateCounts.stopped} stopped
                </Badge>
              )}
              {stateCounts.error > 0 && (
                <Badge variant="outline" className="bg-red-50 border-red-200 text-red-700 text-xs">
                  {stateCounts.error} error
                </Badge>
              )}
              {stateCounts.pending > 0 && (
                <Badge variant="outline" className="bg-yellow-50 border-yellow-200 text-yellow-700 text-xs">
                  {stateCounts.pending} pending
                </Badge>
              )}
            </div>

            {/* Provider Summary */}
            <div className="flex gap-2">
              {providerCounts.aws > 0 && (
                <Badge variant="outline" className="text-orange-600 border-orange-200 text-xs">
                  AWS: {providerCounts.aws}
                </Badge>
              )}
              {providerCounts.gcp > 0 && (
                <Badge variant="outline" className="text-blue-600 border-blue-200 text-xs">
                  GCP: {providerCounts.gcp}
                </Badge>
              )}
              {providerCounts.azure > 0 && (
                <Badge variant="outline" className="text-cyan-600 border-cyan-200 text-xs">
                  Azure: {providerCounts.azure}
                </Badge>
              )}
            </div>
          </div>

          {/* Bulk Actions */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Start Action */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('start')}
              disabled={!canStart || isLoading}
              className="hover:bg-green-50 hover:border-green-200 hover:text-green-700"
            >
              {getActionIcon('start', Play)}
              Start ({stateCounts.stopped})
            </Button>

            {/* Stop Action */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('stop')}
              disabled={!canStop || isLoading}
              className="hover:bg-red-50 hover:border-red-200 hover:text-red-700"
            >
              {getActionIcon('stop', Square)}
              Stop ({stateCounts.running})
            </Button>

            {/* Restart Action */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('restart')}
              disabled={!canRestart || isLoading}
              className="hover:bg-yellow-50 hover:border-yellow-200 hover:text-yellow-700"
            >
              {getActionIcon('restart', RefreshCw)}
              Restart ({stateCounts.running})
            </Button>

            {/* Export Action */}
            {onExport && (
              <Button
                variant="outline"
                size="sm"
                onClick={onExport}
                disabled={isLoading}
                className="hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700"
              >
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            )}

            {/* More Actions Dropdown */}
            <Select onValueChange={(action) => handleBulkAction(action)}>
              <SelectTrigger className="w-auto h-8 px-3">
                <MoreHorizontal className="w-4 h-4" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="configure">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Configure All
                  </div>
                </SelectItem>
                <SelectItem value="move" disabled={selectedResources.length === 0}>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Change Region
                  </div>
                </SelectItem>
                <SelectItem value="backup">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Create Backup
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Delete Action with Confirmation */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={isLoading}
                  className="hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirm Bulk Deletion</AlertDialogTitle>
                  <AlertDialogDescription className="space-y-2">
                    <p>
                      Are you sure you want to delete <strong>{selectedResources.length}</strong> selected resources?
                    </p>
                    <div className="mt-3 p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
                      <p className="font-medium text-red-800 dark:text-red-200 mb-2">
                        This will permanently delete:
                      </p>
                      <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                        {selectedResources.slice(0, 5).map(resource => (
                          <li key={resource.id} className="flex items-center gap-2">
                            <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                            {resource.name} ({resource.provider.toUpperCase()})
                          </li>
                        ))}
                        {selectedResources.length > 5 && (
                          <li className="text-red-600 dark:text-red-400">
                            ...and {selectedResources.length - 5} more resources
                          </li>
                        )}
                      </ul>
                    </div>
                    <p className="text-red-600 dark:text-red-400 font-medium">
                      This action cannot be undone.
                    </p>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => handleBulkAction('delete', { confirmationRequired: true })}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {loadingAction === 'delete' ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete {selectedResources.length} Resources
                      </>
                    )}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {/* Error State Warning */}
        {hasErrors && (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-800 dark:text-red-200">
              <strong>Warning:</strong> {stateCounts.error} selected resource{stateCounts.error > 1 ? 's are' : ' is'} in error state. 
              Some actions may not be available until the error{stateCounts.error > 1 ? 's are' : ' is'} resolved.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default BulkOperations;