// Chart configuration utilities for interactive components

export interface ChartDataPoint {
  [key: string]: string | number;
}

export interface ChartConfig {
  colors: string[];
  responsive: boolean;
  animations: boolean;
  grid: boolean;
  legend: boolean;
}

// Default chart configuration
export const defaultChartConfig: ChartConfig = {
  colors: [
    '#0088FE', // Blue
    '#00C49F', // Green
    '#FFBB28', // Yellow
    '#FF8042', // Orange
    '#8884D8', // Purple
    '#82CA9D', // Light Green
    '#FFC658', // Light Orange
    '#FF7C7C', // Light Red
    '#8DD1E1', // Light Blue
    '#D084D0'  // Light Purple
  ],
  responsive: true,
  animations: true,
  grid: true,
  legend: true
};

// Color palette for different chart types
export const chartColorPalettes = {
  primary: ['#3B82F6', '#1D4ED8', '#2563EB', '#1E40AF', '#1E3A8A'],
  success: ['#10B981', '#059669', '#047857', '#065F46', '#064E3B'],
  warning: ['#F59E0B', '#D97706', '#B45309', '#92400E', '#78350F'],
  danger: ['#EF4444', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D'],
  info: ['#06B6D4', '#0891B2', '#0E7490', '#155E75', '#164E63'],
  neutral: ['#6B7280', '#4B5563', '#374151', '#1F2937', '#111827'],
  gradient: ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE']
};

// Format functions for different data types
export const formatters = {
  currency: (value: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(value);
  },

  percentage: (value: number): string => {
    return `${value.toFixed(1)}%`;
  },

  number: (value: number): string => {
    return new Intl.NumberFormat('en-US').format(value);
  },

  compactNumber: (value: number): string => {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(value);
  },

  duration: (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    } else {
      return `${remainingSeconds}s`;
    }
  },

  bytes: (bytes: number): string => {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  }
};

// Generate mock data for charts
export const generateMockData = {
  timeSeries: (days: number, baseValue: number = 100, variance: number = 20): ChartDataPoint[] => {
    const data: ChartDataPoint[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      const value = baseValue + (Math.random() - 0.5) * variance;
      
      data.push({
        date: date.toISOString().split('T')[0],
        value: Math.round(value * 100) / 100
      });
    }
    
    return data;
  },

  categories: (categories: string[], totalValue: number = 100): ChartDataPoint[] => {
    const data: ChartDataPoint[] = [];
    let remaining = totalValue;
    
    categories.forEach((category, index) => {
      let value: number;
      
      if (index === categories.length - 1) {
        // Last category gets remaining value
        value = remaining;
      } else {
        // Random distribution for other categories
        value = Math.random() * (remaining * 0.6);
        remaining -= value;
      }
      
      data.push({
        category,
        value: Math.round(value * 100) / 100
      });
    });
    
    return data.sort((a, b) => (b.value as number) - (a.value as number));
  },

  multiSeries: (
    categories: string[], 
    series: string[], 
    baseValue: number = 100, 
    variance: number = 20
  ): ChartDataPoint[] => {
    return categories.map(category => {
      const dataPoint: ChartDataPoint = { category };
      
      series.forEach(seriesName => {
        const value = baseValue + (Math.random() - 0.5) * variance;
        dataPoint[seriesName] = Math.round(value * 100) / 100;
      });
      
      return dataPoint;
    });
  }
};

// Chart theme configurations
export const chartThemes = {
  light: {
    background: '#ffffff',
    text: '#1f2937',
    grid: '#e5e7eb',
    axis: '#6b7280',
    tooltip: {
      background: '#ffffff',
      border: '#e5e7eb',
      text: '#1f2937'
    }
  },
  dark: {
    background: '#1f2937',
    text: '#f9fafb',
    grid: '#374151',
    axis: '#9ca3af',
    tooltip: {
      background: '#1f2937',
      border: '#374151',
      text: '#f9fafb'
    }
  }
};

// Responsive breakpoints for charts
export const chartBreakpoints = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  large: 1280
};

// Get responsive chart dimensions
export const getResponsiveChartDimensions = (containerWidth: number) => {
  if (containerWidth < chartBreakpoints.mobile) {
    return { width: '100%', height: 200 };
  } else if (containerWidth < chartBreakpoints.tablet) {
    return { width: '100%', height: 250 };
  } else if (containerWidth < chartBreakpoints.desktop) {
    return { width: '100%', height: 300 };
  } else {
    return { width: '100%', height: 350 };
  }
};

// Animation configurations for charts
export const chartAnimationConfig = {
  duration: 1000,
  easing: 'ease-out',
  delay: {
    base: 0,
    increment: 100
  }
};

// Tooltip configurations
export const tooltipConfig = {
  borderRadius: 8,
  padding: 12,
  fontSize: 14,
  shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  animation: {
    duration: 200,
    ease: 'ease-out'
  }
};

// Export color utilities
export const getColorByIndex = (index: number, palette: string[] = defaultChartConfig.colors): string => {
  return palette[index % palette.length];
};

export const getColorByValue = (
  value: number, 
  min: number, 
  max: number, 
  colorRange: string[] = chartColorPalettes.primary
): string => {
  const normalizedValue = (value - min) / (max - min);
  const colorIndex = Math.floor(normalizedValue * (colorRange.length - 1));
  return colorRange[Math.max(0, Math.min(colorIndex, colorRange.length - 1))];
};

// Gradient generator for advanced charts
export const generateGradient = (startColor: string, endColor: string, steps: number = 10): string[] => {
  const gradient: string[] = [];
  
  // Simple gradient generation (for more complex gradients, consider using a color manipulation library)
  for (let i = 0; i < steps; i++) {
    const ratio = i / (steps - 1);
    // This is a simplified gradient - in practice, you'd want proper color interpolation
    gradient.push(ratio < 0.5 ? startColor : endColor);
  }
  
  return gradient;
};

export default {
  defaultChartConfig,
  chartColorPalettes,
  formatters,
  generateMockData,
  chartThemes,
  chartBreakpoints,
  getResponsiveChartDimensions,
  chartAnimationConfig,
  tooltipConfig,
  getColorByIndex,
  getColorByValue,
  generateGradient
};
