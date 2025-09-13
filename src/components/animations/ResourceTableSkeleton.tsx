import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface ResourceTableSkeletonProps {
  className?: string;
  rowCount?: number;
}

export const ResourceTableSkeleton: React.FC<ResourceTableSkeletonProps> = ({ 
  className,
  rowCount = 8 
}) => {
  return (
    <div className={`space-y-4 ${className || ''}`}>
      {/* Table Header */}
      <div className="skeleton-table-container rounded-lg border bg-card overflow-hidden">
        <div className="skeleton-table-header grid grid-cols-5 gap-4 p-4 border-b bg-muted/30">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>
        
        {/* Table Rows */}
        <div className="skeleton-table-body">
          {Array.from({ length: rowCount }).map((_, i) => (
            <div 
              key={i}
              className="skeleton-table-row grid grid-cols-5 gap-4 p-4 border-b border-border/50 hover:bg-muted/10"
              style={{ 
                animationDelay: `${i * 50}ms`
              }}
            >
              {/* Resource Name */}
              <div className="space-y-1">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-3/5 opacity-60" />
              </div>
              
              {/* Status */}
              <div className="flex items-center space-x-2">
                <Skeleton className="h-2 w-2 rounded-full" />
                <Skeleton className="h-3 w-16" />
              </div>
              
              {/* Provider */}
              <div className="flex items-center space-x-2">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-3 w-12" />
              </div>
              
              {/* Type */}
              <Skeleton className="h-3 w-20" />
              
              {/* Actions */}
              <div className="flex items-center space-x-1">
                <Skeleton className="h-6 w-6 rounded" />
                <Skeleton className="h-6 w-6 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Skeleton */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <div className="flex items-center space-x-2">
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      </div>
    </div>
  );
};

export default ResourceTableSkeleton;