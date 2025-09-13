import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface ChartSkeletonProps {
  className?: string;
  chartType?: 'bar' | 'line' | 'donut' | 'area';
  height?: string;
}

export const ChartSkeleton: React.FC<ChartSkeletonProps> = ({ 
  className,
  chartType = 'bar',
  height = '300px'
}) => {
  const renderChartContent = () => {
    switch (chartType) {
      case 'bar':
        return (
          <div className="skeleton-chart-bars flex items-end justify-between h-full gap-2 p-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton 
                key={i}
                className="flex-1 rounded-t skeleton-bar bg-primary/20"
                style={{ 
                  height: `${Math.random() * 60 + 40}%`,
                  animationDelay: `${i * 100}ms`
                }}
              />
            ))}
          </div>
        );
      
      case 'line':
        return (
          <div className="skeleton-chart-line relative h-full p-4">
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-20">
              {Array.from({ length: 5 }).map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-full border-t border-muted-foreground/20"
                  style={{ top: `${(i + 1) * 20}%` }}
                />
              ))}
            </div>
            {/* Line path simulation */}
            <div className="relative h-full flex items-end justify-between">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <Skeleton 
                    className="w-1 bg-primary/30 skeleton-bar"
                    style={{ 
                      height: `${Math.random() * 80 + 20}%`,
                      animationDelay: `${i * 100}ms`
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'donut':
        return (
          <div className="skeleton-chart-donut flex items-center justify-center h-full">
            <div className="relative">
              <Skeleton className="w-32 h-32 rounded-full skeleton-donut-outer" />
              <div 
                className="absolute inset-0 flex items-center justify-center"
                style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              >
                <div className="w-16 h-16 bg-background rounded-full"></div>
              </div>
            </div>
          </div>
        );
      
      case 'area':
        return (
          <div className="skeleton-chart-area relative h-full p-4">
            <div className="relative h-full">
              {/* Area simulation */}
              <Skeleton 
                className="absolute bottom-0 w-full skeleton-area"
                style={{ height: '60%' }}
              />
              <Skeleton 
                className="absolute bottom-0 w-4/5 skeleton-area opacity-60"
                style={{ height: '40%', animationDelay: '200ms' }}
              />
              <Skeleton 
                className="absolute bottom-0 w-3/5 skeleton-area opacity-40"
                style={{ height: '20%', animationDelay: '400ms' }}
              />
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div 
      className={`skeleton-chart-container rounded-lg border bg-card p-6 shadow-sm ${className || ''}`}
      style={{ height }}
    >
      {/* Chart Title */}
      <div className="skeleton-chart-header mb-4">
        <Skeleton className="h-6 w-2/5 mb-2" />
        <Skeleton className="h-3 w-3/5" />
      </div>
      
      {/* Chart Area */}
      <div className="skeleton-chart-area bg-muted/30 rounded-lg relative overflow-hidden" style={{ height: 'calc(100% - 80px)' }}>
        {renderChartContent()}
      </div>
      
      {/* Chart Legend */}
      <div className="skeleton-chart-legend mt-4 flex items-center justify-center space-x-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center space-x-2">
            <Skeleton className="h-3 w-3 rounded-full" />
            <Skeleton className="h-3 w-12" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartSkeleton;