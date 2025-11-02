import * as React from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface DashboardSkeletonProps {
  className?: string;
}

// Memoized sub-components for better performance
const OverviewCard = React.memo(() => (
  <div className="skeleton-overview-card rounded-lg border bg-card p-6 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-8 rounded" />
    </div>
    <Skeleton className="h-8 w-20 mb-2" />
    <Skeleton className="h-3 w-32" />
    <div className="mt-4">
      <Skeleton className="h-2 w-full rounded-full" />
    </div>
  </div>
));
OverviewCard.displayName = 'OverviewCard';

const ChartCard = React.memo(() => (
  <div className="skeleton-chart-container rounded-lg border bg-card p-6 shadow-sm">
    <Skeleton className="h-5 w-32 mb-6" />
    <div className="h-64 flex items-end justify-between gap-2">
      {Array.from({ length: 6 }).map((_, j) => (
        <Skeleton
          key={j}
          className="skeleton-bar w-full rounded-t"
          style={{ height: `${Math.random() * 60 + 40}%` }}
        />
      ))}
    </div>
  </div>
));
ChartCard.displayName = 'ChartCard';

const ActivityItem = React.memo(({ index }: { index: number }) => (
  <div className="skeleton-activity-item flex items-center gap-3 py-3">
    <Skeleton className="h-10 w-10 rounded-full shrink-0" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  </div>
));
ActivityItem.displayName = 'ActivityItem';

export const DashboardSkeleton: React.FC<DashboardSkeletonProps> = React.memo(({
  className
}) => {
  return (
    <div className={className}>
      {/* Overview Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <OverviewCard key={i} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <ChartCard key={i} />
        ))}
      </div>

      {/* Activity Feed */}
      <div className="rounded-lg border bg-card p-6 shadow-sm">
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="divide-y">
          {Array.from({ length: 5 }).map((_, i) => (
            <ActivityItem key={i} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
});

DashboardSkeleton.displayName = 'DashboardSkeleton';

export default DashboardSkeleton;
