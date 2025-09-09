import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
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

interface Resource {
  id: string;
  name: string;
  type: string;
  provider: string;
  status: string;
}

interface BulkOperationsProps {
  selectedResources: Resource[];
  onBulkAction: (action: string, resources: Resource[], params?: any) => Promise<void>;
  onClearSelection: () => void;
}

export default function BulkOperations({ 
  selectedResources, 
  onBulkAction, 
  onClearSelection 
}: BulkOperationsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const handleBulkAction = async (action: string, params = {}) => {
    setIsLoading(true);
    setLoadingAction(action);
    try {
      await onBulkAction(action, selectedResources, params);
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
    }
  };

  const canStart = selectedResources.some(r => r.status === 'stopped' || r.status === 'offline');
  const canStop = selectedResources.some(r => r.status === 'running' || r.status === 'online');
  const canRestart = selectedResources.some(r => r.status === 'running' || r.status === 'online');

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
                {selectedResources.filter(r => r.status === 'running' || r.status === 'online').length} running
              </Badge>
              <Badge variant="outline">
                {selectedResources.filter(r => r.status === 'stopped' || r.status === 'offline').length} stopped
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
              disabled={!canStart || isLoading}
              onClick={() => handleBulkAction('start')}
            >
              {loadingAction === 'start' ? (
                <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              Start
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={!canStop || isLoading}
              onClick={() => handleBulkAction('stop')}
            >
              {loadingAction === 'stop' ? (
                <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              ) : (
                <Square className="w-4 h-4" />
              )}
              Stop
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={!canRestart || isLoading}
              onClick={() => handleBulkAction('restart')}
            >
              {loadingAction === 'restart' ? (
                <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Restart
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={isLoading}
              onClick={() => handleBulkAction('export')}
            >
              {loadingAction === 'export' ? (
                <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              Export
            </Button>

            <Button
              variant="destructive"
              size="sm"
              disabled={isLoading}
              onClick={() => {
                if (confirm(`Are you sure you want to delete ${selectedResources.length} resource(s)?`)) {
                  handleBulkAction('delete');
                }
              }}
            >
              {loadingAction === 'delete' ? (
                <div className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
