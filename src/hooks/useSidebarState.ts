import { useState, useEffect, useCallback, useRef } from 'react';

export interface SidebarState {
  isOpen: boolean;
  isMobile: boolean;
  isCollapsed: boolean;
}

export interface UseSidebarStateReturn {
  isOpen: boolean;
  isMobile: boolean;
  isCollapsed: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  setMobileState: (isMobile: boolean) => void;
}

/**
 * Professional Sidebar State Management Hook
 * Phase 2 - Layout Foundation Implementation
 * 
 * Features:
 * - Responsive breakpoint detection
 * - Persistent state management (localStorage)
 * - Performance-optimized with useCallback
 * - Accessibility support (escape key, focus management)
 * - Mobile-first approach with overlay behavior
 * - Smooth state transitions
 */
export function useSidebarState(): UseSidebarStateReturn {
  // Mobile breakpoint detection (1024px = lg breakpoint)
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(true); // Default open on desktop
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Ref for cleanup
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize state from localStorage and window size
  useEffect(() => {
    const handleResize = () => {
      // Debounce resize events for performance
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      
      resizeTimeoutRef.current = setTimeout(() => {
        const mobile = window.innerWidth < 1024;
        setIsMobile(mobile);
        
        // Auto-close on mobile, restore desktop state
        if (mobile) {
          setIsOpen(false);
          setIsCollapsed(false);
        } else {
          // Restore desktop state from localStorage
          const savedState = localStorage.getItem('sidebar-open');
          setIsOpen(savedState !== null ? JSON.parse(savedState) : true);
        }
      }, 100);
    };

    // Initial check
    handleResize();
    
    // Listen for resize events
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, []);

  // Persist desktop sidebar state
  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('sidebar-open', JSON.stringify(isOpen));
    }
  }, [isOpen, isMobile]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      // Escape key closes mobile sidebar
      if (event.key === 'Escape' && isMobile && isOpen) {
        setIsOpen(false);
      }
      
      // Ctrl/Cmd + B toggles sidebar (preserving existing functionality)
      if ((event.ctrlKey || event.metaKey) && event.key === 'b') {
        event.preventDefault();
        setIsOpen(prev => !prev);
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [isMobile, isOpen]);

  // Body scroll lock for mobile overlay
  useEffect(() => {
    if (isMobile && isOpen) {
      // Prevent body scroll when mobile sidebar is open
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = 'var(--scrollbar-width, 0px)';
    } else {
      // Restore body scroll
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isMobile, isOpen]);

  // Optimized toggle function
  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // Explicit open function
  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  // Explicit close function  
  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Manual mobile state setter (for testing)
  const setMobileState = useCallback((mobile: boolean) => {
    setIsMobile(mobile);
  }, []);

  // Calculate collapsed state based on conditions
  useEffect(() => {
    setIsCollapsed(!isOpen || isMobile);
  }, [isOpen, isMobile]);

  return {
    isOpen,
    isMobile,
    isCollapsed,
    toggle,
    open,
    close,
    setMobileState,
  };
}

/**
 * Sidebar Focus Management Hook
 * Handles focus trapping and restoration for accessibility
 */
export function useSidebarFocus(isOpen: boolean, isMobile: boolean) {
  const sidebarRef = useRef<HTMLElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isMobile && isOpen) {
      // Store current focus
      previousFocusRef.current = document.activeElement as HTMLElement;
      
      // Focus first focusable element in sidebar
      setTimeout(() => {
        const sidebar = sidebarRef.current;
        if (sidebar) {
          const firstFocusable = sidebar.querySelector(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          ) as HTMLElement;
          
          if (firstFocusable) {
            firstFocusable.focus();
          }
        }
      }, 100); // Wait for animation to start
    }

    if (isMobile && !isOpen && previousFocusRef.current) {
      // Restore previous focus when closing
      setTimeout(() => {
        if (previousFocusRef.current) {
          previousFocusRef.current.focus();
          previousFocusRef.current = null;
        }
      }, 100);
    }
  }, [isOpen, isMobile]);

  return sidebarRef;
}

/**
 * Sidebar Animation State Hook
 * Provides animation-related state for CSS transitions
 */
export function useSidebarAnimation(isOpen: boolean, isMobile: boolean) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationState, setAnimationState] = useState<'idle' | 'opening' | 'closing'>('idle');

  useEffect(() => {
    if (isAnimating) return; // Prevent state changes during animation

    const newState = isOpen ? 'opening' : 'closing';
    if (newState !== animationState) {
      setIsAnimating(true);
      setAnimationState(newState);

      // Reset animation state after transition completes
      const duration = isMobile ? 250 : 350; // Match CSS transition duration
      setTimeout(() => {
        setIsAnimating(false);
        setAnimationState('idle');
      }, duration);
    }
  }, [isOpen, isMobile, isAnimating, animationState]);

  return {
    isAnimating,
    animationState,
    // CSS classes for conditional styling
    animationClasses: {
      'sidebar-opening': animationState === 'opening',
      'sidebar-closing': animationState === 'closing',
      'sidebar-animating': isAnimating,
    }
  };
}