import * as React from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface ResourceTableSkeletonProps {
  className?: string;
  rowCount?: number;
}

// Memoized table row component
const TableRow = React.memo(({ index }: { index: number }) => (
  <div className="skeleton-table-row grid grid-cols-5 gap-4 py-4 px-4 border-b">
    <div className="flex items-center gap-3">
      <Skeleton className="h-4 w-4 rounded" />
      <Skeleton className="h-4 w-32" />
    </div>
    <Skeleton className="h-6 w-16 rounded-full" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 w-24" />
    <div className="flex gap-2 justify-end">
      <Skeleton className="h-8 w-8 rounded" />
      <Skeleton className="h-8 w-8 rounded" />
      <Skeleton className="h-8 w-8 rounded" />
    </div>
  </div>
));
TableRow.displayName = 'TableRow';

export const ResourceTableSkeleton: React.FC<ResourceTableSkeletonProps> = React.memo(({
  className,
  rowCount = 8
}) => {
  return (
    <div className={className}>
      <div className="rounded-lg border bg-card shadow-sm">
        {/* Table Header */}
        <div className="grid grid-cols-5 gap-4 py-3 px-4 border-b bg-muted/50">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16 ml-auto" />
        </div>

        {/* Table Rows */}
        {Array.from({ length: rowCount }).map((_, i) => (
          <TableRow key={i} index={i} />
        ))}

        {/* Pagination Skeleton */}
        <div className="flex items-center justify-between py-4 px-4 border-t">
          <Skeleton className="h-4 w-48" />
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
});

ResourceTableSkeleton.displayName = 'ResourceTableSkeleton';

export default ResourceTableSkeleton;
