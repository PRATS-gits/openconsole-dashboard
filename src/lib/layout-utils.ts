/**
 * Layout Utility Functions - Phase 3 Implementation
 * Enhanced sidebar and layout management utilities
 */

export interface SidebarState {
  isOpen: boolean;
  isCollapsed: boolean;
  isHovered: boolean;
  isMobile: boolean;
}

export interface LayoutMetrics {
  sidebarWidth: number;
  contentOffset: number;
  headerHeight: number;
  viewportHeight: number;
}

/**
 * Calculate sidebar width based on state
 */
export function calculateSidebarWidth(state: SidebarState): number {
  if (!state.isOpen && state.isMobile) return 0;
  if (state.isCollapsed && !state.isHovered) return 64; // w-16
  return 256; // w-64
}

/**
 * Calculate content offset based on sidebar state
 */
export function calculateContentOffset(state: SidebarState): number {
  if (state.isMobile) return 0;
  return calculateSidebarWidth(state);
}

/**
 * Get layout metrics for the current state
 */
export function getLayoutMetrics(state: SidebarState): LayoutMetrics {
  return {
    sidebarWidth: calculateSidebarWidth(state),
    contentOffset: calculateContentOffset(state),
    headerHeight: 64, // 4rem
    viewportHeight: typeof window !== 'undefined' ? window.innerHeight : 1024,
  };
}

/**
 * Check if device is mobile based on viewport width
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 1024;
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate?: boolean
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };

    const callNow = immediate && !timeout;
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);

    if (callNow) func(...args);
  };
}

/**
 * Animation easing functions
 */
export const easingFunctions = {
  easeOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

/**
 * Get CSS classes for sidebar transitions
 */
export function getSidebarTransitionClasses(duration = 300): string {
  return `transition-all duration-${duration} ease-out`;
}

/**
 * Get CSS classes for content area transitions
 */
export function getContentTransitionClasses(duration = 300): string {
  return `transition-all duration-${duration} ease-out`;
}

/**
 * Calculate optimal scroll behavior based on content height
 */
export function getScrollBehavior(contentHeight: number, viewportHeight: number): {
  shouldVirtualize: boolean;
  scrollBehavior: 'auto' | 'smooth';
} {
  const ratio = contentHeight / viewportHeight;
  
  return {
    shouldVirtualize: ratio > 10, // Virtualize if content is 10x viewport height
    scrollBehavior: ratio > 5 ? 'auto' : 'smooth',
  };
}

/**
 * Focus management utilities
 */
export const focusManagement = {
  /**
   * Trap focus within an element
   */
  trapFocus(element: HTMLElement) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    element.addEventListener('keydown', handleKeyDown);
    return () => element.removeEventListener('keydown', handleKeyDown);
  },

  /**
   * Return focus to the previously focused element
   */
  returnFocus(previousElement: HTMLElement | null) {
    if (previousElement && typeof previousElement.focus === 'function') {
      previousElement.focus();
    }
  },
};

/**
 * Performance monitoring utilities
 */
export const performanceUtils = {
  /**
   * Measure layout performance
   */
  measureLayout(name: string, fn: () => void) {
    if (typeof performance !== 'undefined' && performance.mark) {
      performance.mark(`${name}-start`);
      fn();
      performance.mark(`${name}-end`);
      performance.measure(name, `${name}-start`, `${name}-end`);
    } else {
      fn();
    }
  },

  /**
   * Get layout metrics
   */
  getMetrics() {
    if (typeof performance !== 'undefined' && performance.getEntriesByType) {
      return performance.getEntriesByType('measure');
    }
    return [];
  },
};

/**
 * Accessibility utilities
 */
export const a11yUtils = {
  /**
   * Announce content changes to screen readers
   */
  announce(message: string, priority: 'polite' | 'assertive' = 'polite') {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.textContent = message;
    
    document.body.appendChild(announcer);
    
    setTimeout(() => {
      document.body.removeChild(announcer);
    }, 1000);
  },

  /**
   * Update page title for screen readers
   */
  updatePageTitle(title: string) {
    document.title = `${title} - OpenConsole Dashboard`;
  },
};

/**
 * Layout breakpoints
 */
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/**
 * Get current breakpoint
 */
export function getCurrentBreakpoint(): keyof typeof breakpoints | 'xs' {
  if (typeof window === 'undefined') return 'lg';
  
  const width = window.innerWidth;
  
  if (width >= breakpoints['2xl']) return '2xl';
  if (width >= breakpoints.xl) return 'xl';
  if (width >= breakpoints.lg) return 'lg';
  if (width >= breakpoints.md) return 'md';
  if (width >= breakpoints.sm) return 'sm';
  return 'xs';
}

/**
 * Responsive utilities
 */
export const responsiveUtils = {
  /**
   * Check if current viewport matches breakpoint
   */
  matches(breakpoint: keyof typeof breakpoints): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= breakpoints[breakpoint];
  },

  /**
   * Listen for breakpoint changes
   */
  onBreakpointChange(callback: (breakpoint: keyof typeof breakpoints | 'xs') => void) {
    if (typeof window === 'undefined') return () => {};

    const handleResize = () => {
      callback(getCurrentBreakpoint());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  },
};
