/**
 * Performance Monitoring Utilities for Theme System
 * Phase 6 Task 6 - Performance & Theme Optimization
 * 
 * Comprehensive performance monitoring and optimization tools
 * for the OpenConsole Dashboard theme system.
 */

interface PerformanceMetrics {
  themeSwitch: number;
  fontLoad: number;
  repaint: number;
  layout: number;
  composite: number;
}

interface ThemePerformanceEntry {
  timestamp: number;
  provider: string;
  mode: string;
  colorScheme: string;
  duration: number;
  fps: number;
  paintCount: number;
}

class ThemePerformanceMonitor {
  private metrics: PerformanceMetrics = {
    themeSwitch: 0,
    fontLoad: 0,
    repaint: 0,
    layout: 0,
    composite: 0,
  };

  private performanceEntries: ThemePerformanceEntry[] = [];
  private observer: PerformanceObserver | null = null;
  private frameCount = 0;
  private lastTimestamp = 0;
  private isMonitoring = false;

  constructor() {
    this.initializeObserver();
  }

  private initializeObserver() {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      this.observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'paint') {
            this.metrics.repaint += entry.duration;
          } else if (entry.entryType === 'layout-shift') {
            this.metrics.layout += entry.duration;
          }
        }
      });

      try {
        this.observer.observe({ entryTypes: ['paint', 'layout-shift', 'measure'] });
      } catch (e) {
        console.warn('Performance Observer not fully supported:', e);
      }
    }
  }

  /**
   * Start monitoring theme switch performance
   */
  startThemeSwitchMonitoring(provider: string, mode: string, colorScheme: string) {
    if (typeof window === 'undefined') return;

    this.isMonitoring = true;
    this.frameCount = 0;
    this.lastTimestamp = performance.now();

    // Mark the start of theme switching
    performance.mark('theme-switch-start');

    // Monitor frame rate during transition
    this.monitorFrameRate();

    // Store context for completion
    (window as any).__themeContext = {
      provider,
      mode,
      colorScheme,
      startTime: this.lastTimestamp,
    };
  }

  /**
   * End monitoring and record metrics
   */
  endThemeSwitchMonitoring() {
    if (typeof window === 'undefined' || !this.isMonitoring) return;

    const endTime = performance.now();
    const context = (window as any).__themeContext;
    
    if (!context) return;

    performance.mark('theme-switch-end');
    performance.measure('theme-switch-duration', 'theme-switch-start', 'theme-switch-end');

    const duration = endTime - context.startTime;
    const fps = this.calculateFPS();

    const entry: ThemePerformanceEntry = {
      timestamp: Date.now(),
      provider: context.provider,
      mode: context.mode,
      colorScheme: context.colorScheme,
      duration,
      fps,
      paintCount: this.metrics.repaint,
    };

    this.performanceEntries.push(entry);
    this.isMonitoring = false;

    // Clean up
    delete (window as any).__themeContext;

    // Log performance data
    this.logPerformanceData(entry);

    return entry;
  }

  private monitorFrameRate() {
    if (!this.isMonitoring) return;

    const animate = (timestamp: number) => {
      if (this.lastTimestamp) {
        this.frameCount++;
      }
      this.lastTimestamp = timestamp;

      if (this.isMonitoring) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }

  private calculateFPS(): number {
    const duration = performance.now() - this.lastTimestamp;
    return Math.round((this.frameCount * 1000) / duration);
  }

  private logPerformanceData(entry: ThemePerformanceEntry) {
    const isSlowSwitch = entry.duration > 200;
    const isLowFPS = entry.fps < 30;

    if (isSlowSwitch || isLowFPS) {
      console.warn('Theme switching performance issue:', {
        duration: `${entry.duration.toFixed(2)}ms`,
        fps: entry.fps,
        provider: entry.provider,
        mode: entry.mode,
        recommendation: isSlowSwitch 
          ? 'Consider reducing transition complexity'
          : 'Check for expensive operations during theme switch',
      });
    } else {
      console.info('Theme switch performance:', {
        duration: `${entry.duration.toFixed(2)}ms`,
        fps: entry.fps,
        status: 'Optimal',
      });
    }
  }

  /**
   * Monitor font loading performance
   */
  monitorFontLoading(fontFamily: string): Promise<void> {
    if (typeof window === 'undefined') return Promise.resolve();

    const startTime = performance.now();
    
    return new Promise((resolve) => {
      if ('fonts' in document) {
        // Use Font Loading API if available
        document.fonts.ready.then(() => {
          const duration = performance.now() - startTime;
          this.metrics.fontLoad = duration;
          
          console.info(`Font loading completed for ${fontFamily}: ${duration.toFixed(2)}ms`);
          resolve();
        });
      } else {
        // Fallback method
        const testString = 'The quick brown fox jumps over the lazy dog';
        const testElement = (document as Document).createElement('div');
        testElement.style.fontFamily = fontFamily;
        testElement.style.fontSize = '12px';
        testElement.style.position = 'absolute';
        testElement.style.left = '-9999px';
        testElement.textContent = testString;
        
        (document as Document).body.appendChild(testElement);
        
        const checkFont = () => {
          const currentWidth = testElement.offsetWidth;
          const duration = performance.now() - startTime;
          
          if (duration > 3000) {
            // Timeout after 3 seconds
            (document as Document).body.removeChild(testElement);
            resolve();
          } else {
            setTimeout(checkFont, 50);
          }
        };
        
        checkFont();
      }
    });
  }

  /**
   * Get performance metrics summary
   */
  getMetricsSummary(): PerformanceMetrics & {
    averageThemeSwitchTime: number;
    averageFPS: number;
    totalSwitches: number;
  } {
    const totalSwitches = this.performanceEntries.length;
    const averageThemeSwitchTime = totalSwitches > 0 
      ? this.performanceEntries.reduce((sum, entry) => sum + entry.duration, 0) / totalSwitches
      : 0;
    const averageFPS = totalSwitches > 0
      ? this.performanceEntries.reduce((sum, entry) => sum + entry.fps, 0) / totalSwitches
      : 0;

    return {
      ...this.metrics,
      averageThemeSwitchTime,
      averageFPS,
      totalSwitches,
    };
  }

  /**
   * Get detailed performance entries
   */
  getPerformanceEntries(): ThemePerformanceEntry[] {
    return [...this.performanceEntries];
  }

  /**
   * Clear performance data
   */
  clearMetrics() {
    this.metrics = {
      themeSwitch: 0,
      fontLoad: 0,
      repaint: 0,
      layout: 0,
      composite: 0,
    };
    this.performanceEntries = [];
  }

  /**
   * Check if current device supports high performance mode
   */
  supportsHighPerformanceMode(): boolean {
    if (typeof window === 'undefined') return false;

    // Check for GPU acceleration support
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    // Check for modern CSS features
    const supportsContainment = CSS.supports('contain', 'layout style paint');
    const supportsContentVisibility = CSS.supports('content-visibility', 'auto');
    
    return !!(gl && supportsContainment && supportsContentVisibility);
  }

  /**
   * Apply performance optimizations based on device capabilities
   */
  applyPerformanceOptimizations() {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const highPerformance = this.supportsHighPerformanceMode();

    if (highPerformance) {
      root.classList.add('theme-high-performance');
      
      // Enable GPU acceleration for better performance
      root.style.setProperty('--theme-gpu-layers', 'auto');
      root.style.setProperty('--theme-will-change', 'transform, opacity');
    } else {
      root.classList.add('theme-reduced-performance');
      
      // Reduce animations for lower-end devices
      root.style.setProperty('--theme-transition-duration', '50ms');
      root.style.setProperty('--theme-gpu-layers', 'none');
    }

    // Apply reduced motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      root.classList.add('theme-reduced-motion');
    }
  }

  /**
   * Monitor Critical Web Vitals related to theme switching
   */
  monitorWebVitals() {
    if (typeof window === 'undefined') return;

    // Monitor Cumulative Layout Shift during theme changes
    if ('PerformanceObserver' in window) {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            console.warn('Layout shift detected during theme change:', entry);
          }
        }
      });

      clsObserver.observe({ type: 'layout-shift', buffered: true });
    }
  }

  /**
   * Destroy the monitor and clean up resources
   */
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.isMonitoring = false;
    this.clearMetrics();
  }
}

// Singleton instance
export const themePerformanceMonitor = new ThemePerformanceMonitor();

// Utility functions for easy integration
export const measureThemeSwitch = (
  provider: string,
  mode: string,
  colorScheme: string,
  callback: () => void
) => {
  themePerformanceMonitor.startThemeSwitchMonitoring(provider, mode, colorScheme);
  
  callback();
  
  // End monitoring after animation completes
  setTimeout(() => {
    themePerformanceMonitor.endThemeSwitchMonitoring();
  }, 250);
};

export const optimizeForDevice = () => {
  themePerformanceMonitor.applyPerformanceOptimizations();
  themePerformanceMonitor.monitorWebVitals();
};

// Performance debugging utilities
export const debugThemePerformance = () => {
  const metrics = themePerformanceMonitor.getMetricsSummary();
  const entries = themePerformanceMonitor.getPerformanceEntries();
  
  console.group('Theme Performance Debug Info');
  console.table(metrics);
  console.table(entries.slice(-10)); // Last 10 switches
  console.groupEnd();
};

// Export types for use in other modules
export type { PerformanceMetrics, ThemePerformanceEntry };
