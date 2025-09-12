/**
 * Enhanced Responsive Breakpoint Hook - Phase 4.2 Implementation
 * Professional breakpoint detection with sidebar integration
 * 
 * Based on sidebar-integration-specifications.md by UI/UX Agent
 */

import { useEffect, useCallback } from 'react';
import { useSidebarStore } from '@/stores/sidebarStore';

/**
 * Debounce utility for performance optimization
 */
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Enhanced Breakpoint Detection Hook
 * Manages responsive breakpoints and updates sidebar store accordingly
 */
export const useResponsiveBreakpoint = () => {
  const { setBreakpoint, setOrientation } = useSidebarStore();
  
  const handleResize = useCallback(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Modern 2024 Breakpoint Strategy - Content-First Approach
    let breakpoint: 'mobile' | 'tablet' | 'desktop';
    if (width <= 1007) {
      // Everything below 1008px uses mobile/tablet overlay pattern
      breakpoint = width <= 639 ? 'mobile' : 'tablet';
    } else {
      // 1008px+ uses desktop sidebar pattern
      breakpoint = 'desktop';
    }
    
    // Determine orientation
    const orientation = width > height ? 'landscape' : 'portrait';
    
    setBreakpoint(breakpoint);
    setOrientation(orientation);
  }, [setBreakpoint, setOrientation]);
  
  useEffect(() => {
    // Initial check
    handleResize();
    
    // Debounced resize listener for performance
    const debouncedResize = debounce(handleResize, 100);
    
    window.addEventListener('resize', debouncedResize);
    window.addEventListener('orientationchange', debouncedResize);
    
    return () => {
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('orientationchange', debouncedResize);
    };
  }, [handleResize]);
};

/**
 * Advanced CSS Custom Properties Integration Hook
 * Updates CSS custom properties based on sidebar state
 */
export const useSidebarCSSProperties = () => {
  const { isOpen, isCollapsed, isMobile, breakpoint } = useSidebarStore();
  
  useEffect(() => {
    const root = document.documentElement;
    
    // Update CSS custom properties for layout system integration
    root.style.setProperty('--sidebar-open', isOpen ? '1' : '0');
    root.style.setProperty('--sidebar-collapsed', isCollapsed ? '1' : '0');
    root.style.setProperty('--sidebar-mobile', isMobile ? '1' : '0');
    root.style.setProperty('--sidebar-breakpoint', breakpoint);
    
    // Update dynamic sidebar width
    if (isMobile) {
      root.style.setProperty('--sidebar-width', isOpen ? '280px' : '0px');
    } else {
      root.style.setProperty('--sidebar-width', isCollapsed ? '60px' : '280px');
    }
    
    // Update body classes for CSS targeting
    document.body.classList.toggle('sidebar-open', isOpen);
    document.body.classList.toggle('sidebar-collapsed', isCollapsed);
    document.body.classList.toggle('sidebar-mobile', isMobile);
    document.body.classList.toggle(`breakpoint-${breakpoint}`, true);
    
    // Cleanup previous breakpoint classes
    ['mobile', 'tablet', 'desktop'].forEach(bp => {
      if (bp !== breakpoint) {
        document.body.classList.remove(`breakpoint-${bp}`);
      }
    });
  }, [isOpen, isCollapsed, isMobile, breakpoint]);
};

/**
 * Keyboard Navigation Hook for Sidebar
 * Handles global keyboard shortcuts and accessibility
 */
export const useSidebarKeyboard = () => {
  const { handleKeyboardToggle, isOpen, closeSidebar, isMobile } = useSidebarStore();
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Global shortcuts
      if ((event.ctrlKey || event.metaKey) && event.code === 'KeyB') {
        event.preventDefault();
        handleKeyboardToggle('KeyB');
        return;
      }
      
      // Escape to close mobile sidebar
      if (event.code === 'Escape' && isOpen && isMobile) {
        event.preventDefault();
        closeSidebar();
        return;
      }
      
      // Quick navigation shortcuts
      if (event.altKey) {
        switch (event.code) {
          case 'BracketLeft':
            event.preventDefault();
            handleKeyboardToggle('BracketLeft');
            break;
          case 'BracketRight':
            event.preventDefault();
            handleKeyboardToggle('BracketRight');
            break;
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyboardToggle, isOpen, closeSidebar, isMobile]);
};

/**
 * Performance Monitoring Hook for Sidebar
 * Detects reduced motion preferences and device capabilities
 */
export const useSidebarPerformance = () => {
  useEffect(() => {
    // Detect reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      useSidebarStore.setState({ 
        animationsEnabled: !e.matches,
        performanceMode: e.matches ? 'reduced-motion' : 'standard'
      });
    };
    
    // Initial check
    handleChange({ matches: mediaQuery.matches } as MediaQueryListEvent);
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  // Performance optimization for low-end devices
  useEffect(() => {
    const checkPerformance = () => {
      // Simple heuristic for device capability
      const isLowEnd = navigator.hardwareConcurrency <= 2 || 
                       (navigator as any).deviceMemory <= 2;
      
      if (isLowEnd) {
        useSidebarStore.setState({ 
          performanceMode: 'high-performance',
          animationsEnabled: false 
        });
      }
    };
    
    checkPerformance();
  }, []);
};

/**
 * Touch Gesture Hook for Mobile Sidebar
 * Handles swipe gestures for mobile overlay pattern
 */
export const useSidebarTouchGestures = () => {
  const { handleSwipeStart, handleSwipeMove, handleSwipeEnd, isMobile } = useSidebarStore();
  
  useEffect(() => {
    if (!isMobile) return;
    
    let startX = 0;
    let isDragging = false;
    
    const handleTouchStart = (event: TouchEvent) => {
      startX = event.touches[0].clientX;
      isDragging = true;
      handleSwipeStart(startX);
    };
    
    const handleTouchMove = (event: TouchEvent) => {
      if (!isDragging) return;
      
      const currentX = event.touches[0].clientX;
      handleSwipeMove(currentX);
    };
    
    const handleTouchEnd = () => {
      if (!isDragging) return;
      
      isDragging = false;
      handleSwipeEnd();
    };
    
    // Add touch event listeners
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isMobile, handleSwipeStart, handleSwipeMove, handleSwipeEnd]);
};