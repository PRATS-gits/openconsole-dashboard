import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface DashboardSkeletonProps {
  className?: string;
}

export const DashboardSkeleton: React.FC<DashboardSkeletonProps> = ({ 
  className 
}) => {
  return (
    <div className={`flex-1 space-y-4 p-8 pt-6 ${className || ''}`}>
      {/* Overview Cards Grid */}
      <div className="skeleton-overview-grid grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div 
            key={i} 
            className="skeleton-overview-card rounded-lg border bg-card p-6 shadow-sm"
            style={{ 
              animationDelay: `${i * 100}ms`
            }}
          >
            {/* Card Header */}
            <div className="skeleton-card-header mb-4">
              <Skeleton className="h-5 w-3/5 mb-2" />
              <Skeleton className="h-4 w-8 rounded-full" />
            </div>
            
            {/* Card Metric */}
            <div className="skeleton-card-metric mb-3">
              <Skeleton className="h-8 w-2/5 mb-1" />
              <Skeleton className="h-3 w-4/5" />
            </div>
            
            {/* Card Progress */}
            <div className="skeleton-card-progress relative overflow-hidden">
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div 
            key={i}
            className="skeleton-chart-container rounded-lg border bg-card p-6 shadow-sm"
            style={{ 
              animationDelay: `${(i + 4) * 100}ms`
            }}
          >
            {/* Chart Title */}
            <Skeleton className="h-6 w-2/5 mb-4" />
            
            {/* Chart Area */}
            <div className="skeleton-chart-area h-48 bg-muted/30 rounded-lg p-4 relative overflow-hidden">
              {/* Chart Bars */}
              <div className="skeleton-chart-bars flex items-end justify-between h-full gap-2">
                {Array.from({ length: 6 }).map((_, j) => (
                  <Skeleton 
                    key={j}
                    className="flex-1 rounded-t skeleton-bar"
                    style={{ 
                      height: `${Math.random() * 60 + 40}%`,
                      animationDelay: `${j * 100}ms`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className="skeleton-activity-section rounded-lg border bg-card p-6 shadow-sm">
        <Skeleton className="h-6 w-1/4 mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className="flex items-center space-x-3 skeleton-activity-item"
              style={{ 
                animationDelay: `${i * 150}ms`
              }}
            >
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="space-y-1 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;