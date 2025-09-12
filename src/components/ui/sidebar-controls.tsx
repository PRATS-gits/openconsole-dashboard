/**
 * Enhanced Sidebar Controls - Phase 4.2 Implementation
 * Advanced sidebar interaction patterns with accessibility, touch gestures,
 * and performance optimization
 * 
 * Integrates with Phase 4.2 sidebar store and responsive breakpoint system
 */

import React, { useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronLeft, Keyboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/stores/sidebarStore';
import { 
  useResponsiveBreakpoint, 
  useSidebarKeyboard,
  useSidebarTouchGestures,
  useSidebarPerformance 
} from '@/hooks/useResponsiveBreakpoint';
import "@/styles/sidebar-animations.css";

interface HamburgerButtonProps {
  isOpen?: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mobile' | 'desktop' | 'collapse';
  showTooltip?: boolean;
}

/**
 * Enhanced Hamburger Button Component - Phase 4.2
 * Professional sidebar toggle with multiple interaction patterns
 * 
 * Features:
 * - Animated icon transitions with performance optimization
 * - Multiple variants for different contexts
 * - Touch gesture support and accessibility
 * - Keyboard navigation integration
 * - Hardware-accelerated animations with reduced motion support
 */
export const HamburgerButton = React.memo<HamburgerButtonProps>(({ 
  isOpen: propIsOpen, 
  onClick: propOnClick, 
  className,
  size = 'md',
  variant = 'mobile',
  showTooltip = false
}) => {
  // Phase 4.2 Store Integration
  const {
    isOpen: storeIsOpen,
    isCollapsed,
    isMobile,
    toggleSidebar,
    setCollapsed,
    animationsEnabled,
    performanceMode
  } = useSidebarStore();

  // Phase 4.2 Hook Integration
  useResponsiveBreakpoint();
  useSidebarKeyboard();
  useSidebarTouchGestures();
  useSidebarPerformance();

  // Use prop values or store values
  const isOpen = propIsOpen !== undefined ? propIsOpen : storeIsOpen;
  const handleClick = useCallback(() => {
    if (propOnClick) {
      propOnClick();
    } else if (variant === 'collapse') {
      setCollapsed(!isCollapsed);
    } else {
      toggleSidebar();
    }
  }, [propOnClick, variant, setCollapsed, isCollapsed, toggleSidebar]);

  // Memoized size and icon variants
  const sizeVariants = useMemo(() => ({
    sm: 'h-8 w-8',
    md: 'h-10 w-10', 
    lg: 'h-11 w-11'
  }), []);

  const iconSizeVariants = useMemo(() => ({
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }), []);

  // Enhanced accessibility labels
  const getAriaLabel = useCallback(() => {
    switch (variant) {
      case 'collapse':
        return isCollapsed ? "Expand sidebar" : "Collapse sidebar";
      case 'desktop':
        return isOpen ? "Close sidebar" : "Open sidebar";
      case 'mobile':
      default:
        return isOpen ? "Close navigation menu" : "Open navigation menu";
    }
  }, [variant, isOpen, isCollapsed]);

  // Performance optimized animation classes
  const animationClasses = useMemo(() => {
    if (performanceMode === 'reduced-motion' || !animationsEnabled) {
      return "";
    }
    return "transition-all duration-200 ease-out";
  }, [performanceMode, animationsEnabled]);

  // Icon selection based on variant
  const iconConfig = useMemo(() => {
    switch (variant) {
      case 'collapse':
        return {
          primary: ChevronLeft,
          secondary: ChevronLeft,
          primaryTransform: isCollapsed ? "rotate-180" : "rotate-0",
          secondaryTransform: ""
        };
      case 'desktop':
      case 'mobile':
      default:
        return {
          primary: Menu,
          secondary: X,
          primaryTransform: isOpen ? "rotate-180 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
          secondaryTransform: isOpen ? "rotate-0 scale-100 opacity-100" : "rotate-180 scale-0 opacity-0"
        };
    }
  }, [variant, isOpen, isCollapsed]);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className={cn(
        sizeVariants[size],
        "sidebar-toggle relative sidebar-focusable",
        animationClasses,
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "active:scale-95",
        isMobile && "touch-manipulation",
        className
      )}
      aria-label={getAriaLabel()}
      aria-expanded={variant !== 'collapse' ? isOpen : undefined}
      aria-controls={variant !== 'collapse' ? "sidebar-navigation" : undefined}
      data-sidebar-variant={variant}
      data-performance-mode={performanceMode}
    >
      <div className="relative flex items-center justify-center">
        {/* Primary Icon */}
        <iconConfig.primary 
          className={cn(
            iconSizeVariants[size],
            "absolute",
            animationClasses,
            iconConfig.primaryTransform
          )} 
        />
        
        {/* Secondary Icon (for variants that need two icons) */}
        {variant !== 'collapse' && (
          <iconConfig.secondary 
            className={cn(
              iconSizeVariants[size],
              "absolute",
              animationClasses,
              iconConfig.secondaryTransform
            )} 
          />
        )}
      </div>
      
      {/* Keyboard Shortcut Indicator */}
      {showTooltip && (
        <div className="sr-only">
          Keyboard shortcut: Ctrl+B
        </div>
      )}
    </Button>
  );
});

// Display name for debugging
HamburgerButton.displayName = 'HamburgerButton';

/**
 * Enhanced Mobile Header Component - Phase 4.2
 * Responsive header with sidebar integration and accessibility
 */
interface MobileHeaderProps {
  title?: string;
  children?: React.ReactNode;
  showKeyboardHints?: boolean;
}

export const MobileHeader = React.memo<MobileHeaderProps>(({ 
  title = "OpenConsole",
  children,
  showKeyboardHints = false
}) => {
  const { isMobile } = useSidebarStore();

  // Only render on mobile/tablet
  if (!isMobile) return null;

  return (
    <header className="lg:hidden sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4">
        {/* Enhanced Hamburger Button - Left side */}
        <HamburgerButton
          variant="mobile"
          className="mr-3"
          size="md"
          showTooltip={showKeyboardHints}
        />
        
        {/* App Title/Logo */}
        <div className="flex items-center gap-2 flex-1">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">OC</span>
          </div>
          <h1 className="font-semibold text-foreground">{title}</h1>
        </div>
        
        {/* Additional Actions */}
        {children && (
          <div className="flex items-center gap-2">
            {children}
          </div>
        )}
        
        {/* Accessibility Indicator */}
        {showKeyboardHints && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground ml-2">
            <Keyboard className="w-3 h-3" />
            <span className="hidden sm:inline">Ctrl+B</span>
          </div>
        )}
      </div>
    </header>
  );
});

// Display name for debugging
MobileHeader.displayName = 'MobileHeader';

/**
 * Enhanced Responsive Sidebar Trigger - Phase 4.2
 * Context-aware sidebar control with accessibility and keyboard support
 */
interface ResponsiveSidebarTriggerProps {
  className?: string;
  showDesktopTrigger?: boolean;
  variant?: 'hamburger' | 'collapse' | 'auto';
}

export const ResponsiveSidebarTrigger = React.memo<ResponsiveSidebarTriggerProps>(({ 
  className,
  showDesktopTrigger = true,
  variant = 'auto'
}) => {
  const { isMobile } = useSidebarStore();
  
  // Auto-detect variant based on context
  const effectiveVariant = useMemo(() => {
    if (variant === 'auto') {
      return isMobile ? 'mobile' : 'collapse';
    }
    return variant === 'hamburger' ? 'mobile' : variant;
  }, [variant, isMobile]);

  return (
    <>
      {/* Desktop: Conditional sidebar trigger */}
      {showDesktopTrigger && !isMobile && (
        <HamburgerButton
          variant={effectiveVariant}
          size="sm"
          className={cn("ml-2", className)}
          showTooltip={true}
        />
      )}
      
      {/* Mobile: Integrated in MobileHeader - no additional trigger needed */}
    </>
  );
});

// Display name for debugging
ResponsiveSidebarTrigger.displayName = 'ResponsiveSidebarTrigger';