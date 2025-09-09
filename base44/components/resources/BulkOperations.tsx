import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
} from "@/components/ui/alert-dialog";
import { 
  Play, 
  Square, 
  RefreshCw, 
  Trash2, 
  Download, 
  MapPin,
  Settings,
  CheckSquare,
  X
} from "lucide-react";

export default function BulkOperations({ 
  selectedResources, 
  onBulkAction, 
  onClearSelection 
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null);

  const handleBulkAction = async (action, params = {}) => {
    setIsLoading(true);
    setLoadingAction(action);
    try {
      await onBulkAction(action, selectedResources, params);
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
    }
  };

  const canStart = selectedResources.some(r => r.status === 'stopped');
  const canStop = selectedResources.some(r => r.status === 'running');
  const canRestart = selectedResources.some(r => r.status === 'running');

  if (selectedResources.length === 0) return null;

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-blue-600" />
              <span className="font-medium">
                {selectedResources.length} resource{selectedResources.length !== 1 ? 's' : ''} selected
              </span>
              <Badge variant="outline" className="ml-2">
                {selectedResources.filter(r => r.status === 'running').length} running
              </Badge>
              <Badge variant="outline">
                {selectedResources.filter(r => r.status === 'stopped').length} stopped
              </Badge>
            </div>
            
            <Button variant="ghost" size="sm" onClick={onClearSelection}>
              <X className="w-4 h-4" />
              Clear
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {/* Basic Operations */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('start')}
              disabled={!canStart || isLoading}
            >
              {loadingAction === 'start' ? (
                <div className="w-4 h-4 border-2 border-green-600 border-r-transparent rounded-full animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              Start
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('stop')}
              disabled={!canStop || isLoading}
            >
              {loadingAction === 'stop' ? (
                <div className="w-4 h-4 border-2 border-red-600 border-r-transparent rounded-full animate-spin" />
              ) : (
                <Square className="w-4 h-4" />
              )}
              Stop
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('restart')}
              disabled={!canRestart || isLoading}
            >
              {loadingAction === 'restart' ? (
                <div className="w-4 h-4 border-2 border-blue-600 border-r-transparent rounded-full animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Restart
            </Button>

            {/* Advanced Operations */}
            <Select onValueChange={(action) => handleBulkAction(action)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="More actions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="backup">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Create Backup
                  </div>
                </SelectItem>
                <SelectItem value="configure">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Configure
                  </div>
                </SelectItem>
                <SelectItem value="move">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Move Region
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Delete with confirmation */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="text-red-600 border-red-200">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete {selectedResources.length} Resources?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the selected resources:
                    <ul className="mt-2 space-y-1">
                      {selectedResources.slice(0, 5).map(r => (
                        <li key={r.id} className="text-sm">• {r.name} ({r.provider})</li>
                      ))}
                      {selectedResources.length > 5 && (
                        <li className="text-sm">• ... and {selectedResources.length - 5} more</li>
                      )}
                    </ul>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => handleBulkAction('delete')}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Delete Resources
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}