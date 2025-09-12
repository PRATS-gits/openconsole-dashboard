/**
 * useResponsiveLayout Hook
 * Phase 4.1 - Layout Architecture Foundation Implementation
 * 
 * Layout responsive hook for managing responsive state, breakpoint detection,
 * and layout calculations based on current viewport and sidebar state
 */

import { useState, useEffect, useCallback, useMemo } from 'react';

export interface ResponsiveBreakpoints {
  xs: number;  // 320px - Small mobile
  sm: number;  // 480px - Large mobile  
  md: number;  // 768px - Tablet
  lg: number;  // 1024px - Desktop
  xl: number;  // 1280px - Large desktop
  '2xl': number; // 1440px - Extra large
}

export interface LayoutDimensions {
  sidebarWidth: number;
  headerHeight: number;
  contentPadding: number;
  availableWidth: number;
  availableHeight: number;
}

export interface ResponsiveLayoutState {
  // Breakpoint information
  currentBreakpoint: keyof ResponsiveBreakpoints;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLargeDesktop: boolean;
  
  // Viewport dimensions
  viewportWidth: number;
  viewportHeight: number;
  
  // Layout calculations
  dimensions: LayoutDimensions;
  
  // Sidebar state
  sidebarBehavior: 'overlay' | 'push-content';
  shouldCollapseSidebar: boolean;
  
  // Utility functions
  isBreakpoint: (breakpoint: keyof ResponsiveBreakpoints) => boolean;
  isMinBreakpoint: (breakpoint: keyof ResponsiveBreakpoints) => boolean;
  isMaxBreakpoint: (breakpoint: keyof ResponsiveBreakpoints) => boolean;
}

const DEFAULT_BREAKPOINTS: ResponsiveBreakpoints = {
  xs: 320,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440
};

const SIDEBAR_WIDTHS = {
  collapsed: 60,
  expanded: 280,
  mobileOverlay: 280
};

const HEADER_HEIGHT = 64;

/**
 * Professional responsive layout hook for managing breakpoints,
 * sidebar behavior, and layout calculations
 */
export function useResponsiveLayout(
  sidebarOpen: boolean = false,
  customBreakpoints?: Partial<ResponsiveBreakpoints>
): ResponsiveLayoutState {
  
  const breakpoints = useMemo(() => ({
    ...DEFAULT_BREAKPOINTS,
    ...customBreakpoints
  }), [customBreakpoints]);

  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 768
  );

  // Breakpoint detection
  const currentBreakpoint = useMemo((): keyof ResponsiveBreakpoints => {
    if (viewportWidth >= breakpoints['2xl']) return '2xl';
    if (viewportWidth >= breakpoints.xl) return 'xl';
    if (viewportWidth >= breakpoints.lg) return 'lg';
    if (viewportWidth >= breakpoints.md) return 'md';
    if (viewportWidth >= breakpoints.sm) return 'sm';
    return 'xs';
  }, [viewportWidth, breakpoints]);

  // Device type detection
  const isMobile = viewportWidth < breakpoints.md;
  const isTablet = viewportWidth >= breakpoints.md && viewportWidth < breakpoints.lg;
  const isDesktop = viewportWidth >= breakpoints.lg;
  const isLargeDesktop = viewportWidth >= breakpoints.xl;

  // Sidebar behavior determination
  const sidebarBehavior: 'overlay' | 'push-content' = isMobile || isTablet ? 'overlay' : 'push-content';
  const shouldCollapseSidebar = isMobile && !sidebarOpen;

  // Layout dimensions calculation
  const dimensions = useMemo((): LayoutDimensions => {
    let sidebarWidth = 0;
    
    if (sidebarBehavior === 'push-content' && sidebarOpen) {
      sidebarWidth = SIDEBAR_WIDTHS.expanded;
    } else if (sidebarBehavior === 'push-content' && !sidebarOpen) {
      sidebarWidth = SIDEBAR_WIDTHS.collapsed;
    }
    // For overlay behavior, sidebar doesn't affect content width

    const contentPadding = (() => {
      if (isMobile) return 16;
      if (isTablet) return 20;
      if (isLargeDesktop) return 32;
      return 24;
    })();

    const availableWidth = viewportWidth - sidebarWidth - (contentPadding * 2);
    const availableHeight = viewportHeight - HEADER_HEIGHT - (contentPadding * 2);

    return {
      sidebarWidth,
      headerHeight: HEADER_HEIGHT,
      contentPadding,
      availableWidth: Math.max(availableWidth, 280), // Minimum content width
      availableHeight: Math.max(availableHeight, 200) // Minimum content height
    };
  }, [viewportWidth, viewportHeight, sidebarBehavior, sidebarOpen, isMobile, isTablet, isLargeDesktop]);

  // Utility functions
  const isBreakpoint = useCallback((breakpoint: keyof ResponsiveBreakpoints): boolean => {
    return currentBreakpoint === breakpoint;
  }, [currentBreakpoint]);

  const isMinBreakpoint = useCallback((breakpoint: keyof ResponsiveBreakpoints): boolean => {
    return viewportWidth >= breakpoints[breakpoint];
  }, [viewportWidth, breakpoints]);

  const isMaxBreakpoint = useCallback((breakpoint: keyof ResponsiveBreakpoints): boolean => {
    return viewportWidth <= breakpoints[breakpoint];
  }, [viewportWidth, breakpoints]);

  // Viewport size tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      // Debounce resize events for performance
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setViewportWidth(window.innerWidth);
        setViewportHeight(window.innerHeight);
      }, 100);
    };

    // Initial measurement
    setViewportWidth(window.innerWidth);
    setViewportHeight(window.innerHeight);

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return {
    // Breakpoint information
    currentBreakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    
    // Viewport dimensions
    viewportWidth,
    viewportHeight,
    
    // Layout calculations
    dimensions,
    
    // Sidebar state
    sidebarBehavior,
    shouldCollapseSidebar,
    
    // Utility functions
    isBreakpoint,
    isMinBreakpoint,
    isMaxBreakpoint
  };
}

/**
 * Hook for getting CSS custom properties based on responsive layout state
 */
export function useLayoutCSSProperties(layoutState: ResponsiveLayoutState) {
  return useMemo(() => ({
    '--viewport-width': `${layoutState.viewportWidth}px`,
    '--viewport-height': `${layoutState.viewportHeight}px`,
    '--sidebar-width': `${layoutState.dimensions.sidebarWidth}px`,
    '--header-height': `${layoutState.dimensions.headerHeight}px`,
    '--content-padding': `${layoutState.dimensions.contentPadding}px`,
    '--available-width': `${layoutState.dimensions.availableWidth}px`,
    '--available-height': `${layoutState.dimensions.availableHeight}px`,
    '--current-breakpoint': layoutState.currentBreakpoint,
    '--sidebar-behavior': layoutState.sidebarBehavior
  } as React.CSSProperties), [layoutState]);
}

/**
 * Hook for responsive grid column calculations
 */
export function useResponsiveGrid(
  minColumnWidth: number = 280,
  maxColumns: number = 4,
  gap: number = 24
) {
  const layoutState = useResponsiveLayout();
  
  return useMemo(() => {
    const availableWidth = layoutState.dimensions.availableWidth;
    const effectiveWidth = availableWidth - (gap * (maxColumns - 1));
    const maxPossibleColumns = Math.floor(effectiveWidth / minColumnWidth);
    const columns = Math.min(maxPossibleColumns, maxColumns);
    
    return {
      columns: Math.max(columns, 1), // At least 1 column
      columnWidth: Math.floor((effectiveWidth - (gap * (columns - 1))) / columns),
      gap
    };
  }, [layoutState.dimensions.availableWidth, minColumnWidth, maxColumns, gap]);
}