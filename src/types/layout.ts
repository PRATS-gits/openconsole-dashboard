/**
 * Enhanced Layout Type Definitions - Phase 4.2 Implementation
 * Comprehensive TypeScript interfaces for the advanced sidebar system
 * 
 * Includes responsive breakpoints, keyboard navigation, touch gestures,
 * animation states, and performance optimization types
 */

// =====================================================
// Core Sidebar Types
// =====================================================

export type SidebarBreakpoint = 'mobile' | 'tablet' | 'desktop';
export type SidebarOrientation = 'portrait' | 'landscape';
export type SidebarVariant = 'mobile' | 'desktop' | 'collapse';
export type SidebarPerformanceMode = 'standard' | 'reduced-motion' | 'high-performance';
export type UserPreference = 'expanded' | 'collapsed' | 'auto';

// =====================================================
// Enhanced Sidebar State Interface
// =====================================================

export interface SidebarState {
  // Core State
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  isAnimating: boolean;
  
  // User Preferences
  userPreference: UserPreference;
  rememberState: boolean;
  animationsEnabled: boolean;
  
  // Responsive State
  breakpoint: SidebarBreakpoint;
  orientation: SidebarOrientation;
  touchCapable: boolean;
  
  // Performance State
  lastToggleTime: number;
  animationFrame: number | null;
  performanceMode: SidebarPerformanceMode;
  
  // Interaction State
  isDragging: boolean;
  dragOffset: number;
  swipeThreshold: number;
  
  // Actions
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  setCollapsed: (collapsed: boolean) => void;
  setBreakpoint: (breakpoint: SidebarBreakpoint) => void;
  setOrientation: (orientation: SidebarOrientation) => void;
  setUserPreference: (preference: UserPreference) => void;
  resetState: () => void;
  
  // Advanced Actions
  handleSwipeStart: (clientX: number) => void;
  handleSwipeMove: (clientX: number) => void;
  handleSwipeEnd: () => void;
  handleKeyboardToggle: (key: string) => void;
  setAnimationState: (animating: boolean) => void;
}

// =====================================================
// Layout Configuration Types
// =====================================================

export interface LayoutConfig {
  sidebarWidth: {
    expanded: number;
    collapsed: number;
    mobile: number;
  };
  headerHeight: {
    desktop: number;
    mobile: number;
  };
  breakpoints: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  animations: {
    duration: {
      fast: number;
      standard: number;
      slow: number;
    };
    easing: {
      standard: string;
      decelerate: string;
      accelerate: string;
      sharp: string;
    };
  };
  zIndex: {
    sidebar: number;
    backdrop: number;
    header: number;
    main: number;
  };
}

// =====================================================
// Responsive Layout Types
// =====================================================

export interface ResponsiveLayoutState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  orientation: SidebarOrientation;
  viewportWidth: number;
  viewportHeight: number;
  sidebarVisible: boolean;
  contentMargin: number;
}

export interface LayoutDimensions {
  sidebarWidth: number;
  contentWidth: number;
  headerHeight: number;
  mainHeight: number;
  availableSpace: {
    width: number;
    height: number;
  };
}

// =====================================================
// Touch Gesture Types
// =====================================================

export interface TouchGestureState {
  isActive: boolean;
  startX: number;
  currentX: number;
  deltaX: number;
  velocity: number;
  threshold: number;
  direction: 'left' | 'right' | null;
}

export interface SwipeConfig {
  threshold: number;
  velocityThreshold: number;
  maxTime: number;
  restraint: number;
  allowedTime: number;
}

// =====================================================
// Keyboard Navigation Types
// =====================================================

export interface KeyboardShortcut {
  key: string;
  modifiers: Array<'ctrl' | 'alt' | 'shift' | 'meta'>;
  action: string;
  description: string;
  enabled: boolean;
}

export interface KeyboardNavigationState {
  focusedIndex: number;
  navigationMode: 'normal' | 'keyboard';
  shortcuts: KeyboardShortcut[];
  lastKeyPress: number;
}

// =====================================================
// Animation Types
// =====================================================

export interface AnimationState {
  isAnimating: boolean;
  animationType: 'slide' | 'fade' | 'scale' | 'none';
  duration: number;
  easing: string;
  progress: number;
  startTime: number;
}

export interface AnimationConfig {
  enabled: boolean;
  respectReducedMotion: boolean;
  hardwareAcceleration: boolean;
  duration: {
    enter: number;
    exit: number;
    collapse: number;
  };
  easing: {
    enter: string;
    exit: string;
    collapse: string;
  };
}

// =====================================================
// Performance Types
// =====================================================

export interface PerformanceMetrics {
  renderTime: number;
  animationFrameRate: number;
  memoryUsage: number;
  lastMeasurement: number;
  isLowEndDevice: boolean;
}

export interface PerformanceConfig {
  mode: SidebarPerformanceMode;
  enableMetrics: boolean;
  throttleResize: number;
  debounceToggle: number;
  maxFrameRate: number;
}

// =====================================================
// User Interface Types
// =====================================================

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
  preferences?: {
    sidebarPreference: UserPreference;
    animationsEnabled: boolean;
    keyboardShortcuts: boolean;
  };
}

export interface NavigationItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Array<'admin' | 'manager' | 'viewer'>;
  badge?: {
    text: string;
    variant: 'default' | 'destructive' | 'outline' | 'secondary';
  };
  children?: NavigationItem[];
}

// =====================================================
// Component Props Types
// =====================================================

export interface SidebarComponentProps {
  user: User | null;
  onLogout: () => void;
  className?: string;
  variant?: SidebarVariant;
}

export interface HamburgerButtonProps {
  isOpen?: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: SidebarVariant;
  showTooltip?: boolean;
}

export interface MobileHeaderProps {
  title?: string;
  children?: React.ReactNode;
  showKeyboardHints?: boolean;
}

export interface ResponsiveSidebarTriggerProps {
  className?: string;
  showDesktopTrigger?: boolean;
  variant?: 'hamburger' | 'collapse' | 'auto';
}

export interface LayoutProps {
  children?: React.ReactNode;
  className?: string;
  config?: Partial<LayoutConfig>;
}

// =====================================================
// Hook Return Types
// =====================================================

export interface UseResponsiveBreakpointReturn {
  breakpoint: SidebarBreakpoint;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  orientation: SidebarOrientation;
}

export interface UseSidebarKeyboardReturn {
  handleKeyDown: (event: KeyboardEvent) => void;
  shortcuts: KeyboardShortcut[];
  isKeyboardMode: boolean;
}

export interface UseSidebarTouchGesturesReturn {
  handleTouchStart: (event: TouchEvent) => void;
  handleTouchMove: (event: TouchEvent) => void;
  handleTouchEnd: (event: TouchEvent) => void;
  gestureState: TouchGestureState;
}

export interface UseSidebarPerformanceReturn {
  metrics: PerformanceMetrics;
  config: PerformanceConfig;
  isOptimized: boolean;
}

// =====================================================
// Event Types
// =====================================================

export interface SidebarToggleEvent {
  type: 'toggle' | 'open' | 'close' | 'collapse' | 'expand';
  source: 'button' | 'keyboard' | 'touch' | 'programmatic';
  timestamp: number;
  breakpoint: SidebarBreakpoint;
  wasOpen: boolean;
  isOpen: boolean;
}

export interface SidebarResizeEvent {
  type: 'resize';
  oldBreakpoint: SidebarBreakpoint;
  newBreakpoint: SidebarBreakpoint;
  oldDimensions: LayoutDimensions;
  newDimensions: LayoutDimensions;
  timestamp: number;
}

// =====================================================
// Utility Types
// =====================================================

export type SidebarEventHandler<T = SidebarToggleEvent> = (event: T) => void;

export type BreakpointMediaQuery = {
  [K in SidebarBreakpoint]: string;
};

export type ThemeVariables = {
  [key: string]: string | number;
};

// =====================================================
// Default Configurations
// =====================================================

export const DEFAULT_LAYOUT_CONFIG: LayoutConfig = {
  sidebarWidth: {
    expanded: 280,
    collapsed: 60,
    mobile: 280
  },
  headerHeight: {
    desktop: 64,
    mobile: 56
  },
  breakpoints: {
    mobile: 768,
    tablet: 1024,
    desktop: 1025
  },
  animations: {
    duration: {
      fast: 150,
      standard: 250,
      slow: 350
    },
    easing: {
      standard: 'cubic-bezier(0.2, 0, 0, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)'
    }
  },
  zIndex: {
    sidebar: 40,
    backdrop: 30,
    header: 50,
    main: 10
  }
};

export const DEFAULT_SWIPE_CONFIG: SwipeConfig = {
  threshold: 50,
  velocityThreshold: 0.3,
  maxTime: 300,
  restraint: 100,
  allowedTime: 300
};

export const DEFAULT_KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  {
    key: 'KeyB',
    modifiers: ['ctrl'],
    action: 'toggle',
    description: 'Toggle sidebar',
    enabled: true
  },
  {
    key: 'Escape',
    modifiers: [],
    action: 'close',
    description: 'Close sidebar (mobile)',
    enabled: true
  },
  {
    key: 'BracketLeft',
    modifiers: ['alt'],
    action: 'collapse',
    description: 'Collapse sidebar',
    enabled: true
  },
  {
    key: 'BracketRight',
    modifiers: ['alt'],
    action: 'expand',
    description: 'Expand sidebar',
    enabled: true
  }
];