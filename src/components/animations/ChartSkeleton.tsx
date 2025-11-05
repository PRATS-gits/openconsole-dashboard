import * as React from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import "./skeleton-animations.css";

interface ChartSkeletonProps {
  className?: string;
  chartType?: 'bar' | 'line' | 'donut' | 'area';
  height?: string;
}

// Memoized chart type renderers
const BarChart = React.memo(() => (
  <div className="flex items-end justify-between gap-2 h-full">
    {Array.from({ length: 6 }).map((_, i) => (
      <Skeleton
        key={i}
        className="skeleton-bar w-full rounded-t"
        style={{ height: `${Math.random() * 60 + 40}%` }}
      />
    ))}
  </div>
));
BarChart.displayName = 'BarChart';

const LineChart = React.memo(() => (
  <div className="relative h-full">
    {/* Grid lines */}
    <div className="absolute inset-0 flex flex-col justify-between">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-px bg-muted" />
      ))}
    </div>
    {/* Line path simulation */}
    <div className="absolute inset-0 flex items-end justify-between">
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton
          key={i}
          className="w-2 h-2 rounded-full"
          style={{ marginBottom: `${Math.random() * 80}%` }}
        />
      ))}
    </div>
  </div>
));
LineChart.displayName = 'LineChart';

const DonutChart = React.memo(() => (
  <div className="flex items-center justify-center h-full">
    <div className="relative w-32 h-32">
      <Skeleton className="skeleton-donut-outer absolute inset-0 rounded-full" />
      <div className="absolute inset-4 bg-card rounded-full" />
    </div>
  </div>
));
DonutChart.displayName = 'DonutChart';

const AreaChart = React.memo(() => (
  <div className="relative h-full">
    <Skeleton className="skeleton-area absolute inset-x-0 bottom-0 h-3/4 rounded-t-xl" />
  </div>
));
AreaChart.displayName = 'AreaChart';

const chartComponents = {
  bar: BarChart,
  line: LineChart,
  donut: DonutChart,
  area: AreaChart,
};

export const ChartSkeleton: React.FC<ChartSkeletonProps> = React.memo(({
  className,
  chartType = 'bar',
  height = '300px'
}) => {
  const ChartComponent = chartComponents[chartType];

  return (
    <div className={className}>
      <div className="rounded-lg border bg-card p-6 shadow-sm">
        {/* Chart Title */}
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>

        {/* Chart Area */}
        <div style={{ height }}>
          <ChartComponent />
        </div>

        {/* Chart Legend */}
        <div className="flex gap-4 mt-6 justify-center">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton className="h-3 w-3 rounded" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

ChartSkeleton.displayName = 'ChartSkeleton';

export default ChartSkeleton;
