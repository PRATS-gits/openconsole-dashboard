/**
 * Enhanced Sidebar Store - Phase 4.2 Implementation
 * Professional Zustand store with advanced state management, persistence,
 * responsive behavior, and accessibility features
 * 
 * Based on sidebar-integration-specifications.md by UI/UX Agent
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface SidebarState {
  // Core State
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  isAnimating: boolean;
  
  // User Preferences
  userPreference: 'expanded' | 'collapsed' | 'auto';
  rememberState: boolean;
  animationsEnabled: boolean;
  
  // Responsive State
  breakpoint: 'mobile' | 'tablet' | 'desktop';
  orientation: 'portrait' | 'landscape';
  touchCapable: boolean;
  
  // Performance State
  lastToggleTime: number;
  animationFrame: number | null;
  performanceMode: 'standard' | 'reduced-motion' | 'high-performance';
  
  // Interaction State
  isDragging: boolean;
  dragOffset: number;
  swipeThreshold: number;
  
  // Actions
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  setCollapsed: (collapsed: boolean) => void;
  setBreakpoint: (breakpoint: 'mobile' | 'tablet' | 'desktop') => void;
  setOrientation: (orientation: 'portrait' | 'landscape') => void;
  setUserPreference: (preference: 'expanded' | 'collapsed' | 'auto') => void;
  resetState: () => void;
  
  // Advanced Actions
  handleSwipeStart: (clientX: number) => void;
  handleSwipeMove: (clientX: number) => void;
  handleSwipeEnd: () => void;
  handleKeyboardToggle: (key: string) => void;
  setAnimationState: (animating: boolean) => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      // Initial State
      isOpen: false,
      isCollapsed: false,
      isMobile: false,
      isAnimating: false,
      
      userPreference: 'auto',
      rememberState: true,
      animationsEnabled: true,
      
      breakpoint: 'desktop',
      orientation: 'landscape',
      touchCapable: false,
      
      lastToggleTime: Date.now(),
      animationFrame: null,
      performanceMode: 'standard',
      
      isDragging: false,
      dragOffset: 0,
      swipeThreshold: 50,
      
      // Core Actions
      toggleSidebar: () => {
        const state = get();
        const now = Date.now();
        
        // Debounce rapid toggles
        if (now - state.lastToggleTime < 100) return;
        
        set(() => ({
          isOpen: !state.isOpen,
          isAnimating: true,
          lastToggleTime: now,
        }));
        
        // Auto-reset animation state
        setTimeout(() => {
          set({ isAnimating: false });
        }, state.isMobile ? 300 : 250);
      },
      
      openSidebar: () => {
        set(() => ({
          isOpen: true,
          isAnimating: true,
          lastToggleTime: Date.now(),
        }));
        
        setTimeout(() => {
          set({ isAnimating: false });
        }, get().isMobile ? 300 : 250);
      },
      
      closeSidebar: () => {
        set(() => ({
          isOpen: false,
          isAnimating: true,
          lastToggleTime: Date.now(),
        }));
        
        setTimeout(() => {
          set({ isAnimating: false });
        }, get().isMobile ? 300 : 250);
      },
      
      setCollapsed: (collapsed: boolean) => {
        set({ 
          isCollapsed: collapsed,
          isAnimating: true,
          lastToggleTime: Date.now(),
        });
        
        setTimeout(() => {
          set({ isAnimating: false });
        }, 250);
      },
      
      setBreakpoint: (breakpoint: 'mobile' | 'tablet' | 'desktop') => {
        const currentState = get();
        const wasMobile = currentState.isMobile;
        const isMobile = breakpoint === 'mobile';
        
        set({
          breakpoint,
          isMobile,
          touchCapable: isMobile || breakpoint === 'tablet',
        });
        
        // Auto-close sidebar when switching to mobile
        if (!wasMobile && isMobile && currentState.isOpen) {
          get().closeSidebar();
        }
        
        // Auto-apply user preference when switching to desktop
        if (wasMobile && !isMobile && currentState.userPreference !== 'auto') {
          set({ isCollapsed: currentState.userPreference === 'collapsed' });
        }
      },
      
      setOrientation: (orientation: 'portrait' | 'landscape') => {
        set({ orientation });
      },
      
      setUserPreference: (preference: 'expanded' | 'collapsed' | 'auto') => {
        set({ userPreference: preference });
        
        // Apply preference immediately on desktop
        if (!get().isMobile) {
          if (preference === 'expanded') {
            set({ isCollapsed: false });
          } else if (preference === 'collapsed') {
            set({ isCollapsed: true });
          }
        }
      },
      
      resetState: () => {
        set({
          isOpen: false,
          isCollapsed: false,
          isAnimating: false,
          isDragging: false,
          dragOffset: 0,
          lastToggleTime: Date.now(),
        });
      },
      
      // Advanced Swipe Handling
      handleSwipeStart: (clientX: number) => {
        set({
          isDragging: true,
          dragOffset: clientX,
        });
      },
      
      handleSwipeMove: (clientX: number) => {
        const state = get();
        if (!state.isDragging || !state.isMobile) return;
        
        const deltaX = clientX - state.dragOffset;
        const threshold = state.swipeThreshold;
        
        // Open gesture: swipe right from left edge
        if (!state.isOpen && deltaX > threshold) {
          get().openSidebar();
          set({ isDragging: false, dragOffset: 0 });
        }
        
        // Close gesture: swipe left when open
        if (state.isOpen && deltaX < -threshold) {
          get().closeSidebar();
          set({ isDragging: false, dragOffset: 0 });
        }
      },
      
      handleSwipeEnd: () => {
        set({ isDragging: false, dragOffset: 0 });
      },
      
      // Keyboard Navigation
      handleKeyboardToggle: (key: string) => {
        const shortcuts = {
          'KeyB': () => get().toggleSidebar(), // Ctrl/Cmd + B
          'BracketLeft': () => get().closeSidebar(), // [
          'BracketRight': () => get().openSidebar(), // ]
          'Escape': () => {
            if (get().isOpen && get().isMobile) {
              get().closeSidebar();
            }
          },
        };
        
        const action = shortcuts[key as keyof typeof shortcuts];
        if (action) action();
      },
      
      setAnimationState: (animating: boolean) => {
        set({ isAnimating: animating });
      },
    }),
    {
      name: 'openconsole-sidebar-state',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        userPreference: state.userPreference,
        rememberState: state.rememberState,
        animationsEnabled: state.animationsEnabled,
        isCollapsed: state.isCollapsed,
        // Don't persist temporary states like isOpen, isAnimating, etc.
      }),
      version: 1,
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          // Handle migration from version 0 to 1
          return { 
            ...persistedState, 
            lastToggleTime: Date.now(),
            performanceMode: 'standard'
          };
        }
        return persistedState as Partial<SidebarState>;
      },
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Validate and reset temporary states on hydration
          state.isAnimating = false;
          state.isDragging = false;
          state.dragOffset = 0;
          state.animationFrame = null;
          state.lastToggleTime = Date.now();
        }
      }
    }
  )
);

/**
 * Selector hooks for optimized component subscriptions
 * These prevent unnecessary re-renders by subscribing only to specific state slices
 */

// Subscribe only to sidebar open state
export const useSidebarOpen = () => 
  useSidebarStore((state) => state.isOpen);

// Subscribe only to mobile state
export const useSidebarMobile = () => 
  useSidebarStore((state) => state.isMobile);

// Subscribe only to animation state
export const useSidebarAnimating = () => 
  useSidebarStore((state) => state.isAnimating);

// Subscribe only to sidebar actions
export const useSidebarActions = () => 
  useSidebarStore((state) => ({
    toggleSidebar: state.toggleSidebar,
    openSidebar: state.openSidebar,
    closeSidebar: state.closeSidebar,
    setCollapsed: state.setCollapsed,
  }));

// Subscribe to responsive state
export const useSidebarResponsive = () => 
  useSidebarStore((state) => ({
    breakpoint: state.breakpoint,
    isMobile: state.isMobile,
    touchCapable: state.touchCapable,
    orientation: state.orientation,
  }));

// Subscribe to user preferences
export const useSidebarPreferences = () => 
  useSidebarStore((state) => ({
    userPreference: state.userPreference,
    rememberState: state.rememberState,
    animationsEnabled: state.animationsEnabled,
    performanceMode: state.performanceMode,
  }));