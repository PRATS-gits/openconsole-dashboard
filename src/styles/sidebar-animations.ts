/**
 * Sidebar Slide Animation Specifications
 * Phase 2 - Layout Foundation Implementation
 * 
 * Performance-optimized animations based on Phase 1 research:
 * - Hardware-accelerated transforms (GPU)
 * - 60fps smooth transitions
 * - Accessibility-aware (prefers-reduced-motion)
 * - Mobile vs Desktop optimized timing
 */

export const sidebarAnimationConfig = {
  // Timing configurations
  desktop: {
    duration: 350, // Smooth but not sluggish
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)', // Expo ease-out
    stiffness: 300,
    damping: 30,
  },
  mobile: {
    duration: 250, // Faster for mobile responsiveness
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // Standard ease
    stiffness: 400,
    damping: 40,
  },
  reduced: {
    duration: 100, // Minimal for reduced-motion users
    easing: 'ease',
    stiffness: 1000,
    damping: 100,
  }
};

/**
 * CSS Animation Styles
 * Hardware-accelerated animations using transform and opacity
 */
export const sidebarAnimationStyles = `
  /* CSS Custom Properties for Animation */
  :root {
    --sidebar-width: 280px;
    --sidebar-mobile-width: 280px;
    --sidebar-collapsed-width: 0px;
    
    /* Desktop Animation Timing */
    --sidebar-duration-desktop: 350ms;
    --sidebar-easing-desktop: cubic-bezier(0.16, 1, 0.3, 1);
    
    /* Mobile Animation Timing */
    --sidebar-duration-mobile: 250ms;
    --sidebar-easing-mobile: cubic-bezier(0.4, 0, 0.2, 1);
    
    /* Reduced Motion */
    --sidebar-duration-reduced: 100ms;
    --sidebar-easing-reduced: ease;
  }

  /* Base Sidebar Styles */
  .sidebar-container {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: var(--sidebar-width);
    z-index: 30;
    
    /* Hardware acceleration triggers */
    transform: translateZ(0);
    will-change: transform;
    backface-visibility: hidden;
    
    /* Default transition */
    transition: 
      transform var(--sidebar-duration-desktop) var(--sidebar-easing-desktop),
      visibility var(--sidebar-duration-desktop) var(--sidebar-easing-desktop);
  }

  /* Desktop Sidebar States */
  @media (min-width: 1024px) {
    .sidebar-container {
      position: relative;
      transform: translateX(0);
    }
    
    .sidebar-container.collapsed {
      transform: translateX(-100%);
    }
    
    /* Content area adjustment for desktop */
    .main-content {
      margin-left: var(--sidebar-width);
      transition: margin-left var(--sidebar-duration-desktop) var(--sidebar-easing-desktop);
    }
    
    .main-content.sidebar-collapsed {
      margin-left: 0;
    }
  }

  /* Mobile Sidebar States */
  @media (max-width: 1023px) {
    .sidebar-container {
      position: fixed;
      width: var(--sidebar-mobile-width);
      transform: translateX(-100%);
      visibility: hidden;
      transition: 
        transform var(--sidebar-duration-mobile) var(--sidebar-easing-mobile),
        visibility var(--sidebar-duration-mobile) var(--sidebar-easing-mobile);
    }
    
    .sidebar-container.open {
      transform: translateX(0);
      visibility: visible;
    }
    
    /* Mobile content never adjusts margin */
    .main-content {
      margin-left: 0 !important;
    }
  }

  /* Mobile Overlay */
  .sidebar-mobile-overlay {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: hsl(var(--background) / 0.5);
    backdrop-filter: blur(4px);
    opacity: 0;
    visibility: hidden;
    transition: 
      opacity var(--sidebar-duration-mobile) var(--sidebar-easing-mobile),
      visibility var(--sidebar-duration-mobile) var(--sidebar-easing-mobile);
  }
  
  .sidebar-mobile-overlay.visible {
    opacity: 1;
    visibility: visible;
  }

  /* Animation Performance Optimizations */
  .sidebar-container,
  .main-content,
  .sidebar-mobile-overlay {
    /* Promote to composite layer */
    transform: translateZ(0);
    
    /* Optimize rendering */
    contain: layout style paint;
    
    /* Prevent layout thrashing */
    will-change: transform, opacity;
  }

  /* Accessibility - Reduced Motion Support */
  @media (prefers-reduced-motion: reduce) {
    .sidebar-container,
    .main-content,
    .sidebar-mobile-overlay {
      transition-duration: var(--sidebar-duration-reduced) !important;
      transition-timing-function: var(--sidebar-easing-reduced) !important;
    }
    
    /* Maintain functionality while respecting preferences */
    .sidebar-container {
      will-change: auto;
    }
  }

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    .sidebar-mobile-overlay {
      background: hsl(var(--background) / 0.9);
      backdrop-filter: none;
    }
  }

  /* Animation states for JavaScript coordination */
  .sidebar-animating {
    pointer-events: none; /* Prevent interaction during animation */
  }
  
  .sidebar-opening {
    animation: sidebar-slide-in var(--sidebar-duration-desktop) var(--sidebar-easing-desktop);
  }
  
  .sidebar-closing {
    animation: sidebar-slide-out var(--sidebar-duration-desktop) var(--sidebar-easing-desktop);
  }

  /* Keyframe animations for complex sequences */
  @keyframes sidebar-slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.8;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes sidebar-slide-out {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(-100%);
      opacity: 0.8;
    }
  }

  /* Mobile-specific keyframes */
  @media (max-width: 1023px) {
    .sidebar-opening {
      animation: sidebar-mobile-slide-in var(--sidebar-duration-mobile) var(--sidebar-easing-mobile);
    }
    
    .sidebar-closing {
      animation: sidebar-mobile-slide-out var(--sidebar-duration-mobile) var(--sidebar-easing-mobile);
    }
  }

  @keyframes sidebar-mobile-slide-in {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes sidebar-mobile-slide-out {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-100%);
    }
  }
`;

/**
 * Framer Motion Variants for React Components
 * Alternative to CSS for component-level animations
 */
export const sidebarMotionVariants = {
  // Desktop variants
  desktop: {
    open: {
      x: 0,
      transition: {
        type: 'tween',
        ease: [0.16, 1, 0.3, 1],
        duration: 0.35,
      },
    },
    closed: {
      x: '-100%',
      transition: {
        type: 'tween',
        ease: [0.4, 0, 0.2, 1],
        duration: 0.35,
      },
    },
  },
  
  // Mobile variants
  mobile: {
    open: {
      x: 0,
      transition: {
        type: 'tween',
        ease: [0.4, 0, 0.2, 1],
        duration: 0.25,
      },
    },
    closed: {
      x: '-100%',
      transition: {
        type: 'tween',
        ease: [0.4, 0, 0.2, 1],
        duration: 0.25,
      },
    },
  },
  
  // Reduced motion variants
  reduced: {
    open: {
      x: 0,
      transition: {
        type: 'tween',
        ease: 'linear',
        duration: 0.1,
      },
    },
    closed: {
      x: '-100%',
      transition: {
        type: 'tween',
        ease: 'linear',
        duration: 0.1,
      },
    },
  },
};

/**
 * Content Area Animation Variants
 * Synchronized with sidebar animations
 */
export const contentAreaMotionVariants = {
  desktop: {
    expanded: {
      marginLeft: 0,
      transition: {
        type: 'tween',
        ease: [0.16, 1, 0.3, 1],
        duration: 0.35,
      },
    },
    compressed: {
      marginLeft: 280,
      transition: {
        type: 'tween',
        ease: [0.16, 1, 0.3, 1],
        duration: 0.35,
      },
    },
  },
  
  mobile: {
    // Mobile content never changes margin
    expanded: { marginLeft: 0 },
    compressed: { marginLeft: 0 },
  },
};

/**
 * Overlay Animation Variants
 * For mobile backdrop
 */
export const overlayMotionVariants = {
  hidden: {
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

/**
 * Performance Monitoring Utilities
 * Track animation performance in development
 */
export const animationPerformanceUtils = {
  measureFrame: (elementId: string, animationName: string) => {
    if (process.env.NODE_ENV === 'development') {
      performance.mark(`${animationName}-start`);
      
      const element = document.getElementById(elementId);
      if (element) {
        element.addEventListener('transitionend', () => {
          performance.mark(`${animationName}-end`);
          performance.measure(animationName, `${animationName}-start`, `${animationName}-end`);
          
          const measure = performance.getEntriesByName(animationName)[0];
          if (measure && measure.duration > 16.67) { // 60fps threshold
            console.warn(`Animation ${animationName} took ${measure.duration}ms - consider optimization`);
          }
        }, { once: true });
      }
    }
  },
};

/**
 * Animation State Classes for CSS Integration
 * Utility classes for state management
 */
export const animationStateClasses = {
  sidebar: {
    base: 'sidebar-container',
    open: 'open',
    closed: 'collapsed',
    animating: 'sidebar-animating',
    opening: 'sidebar-opening',
    closing: 'sidebar-closing',
  },
  content: {
    base: 'main-content',
    sidebarOpen: 'sidebar-compressed',
    sidebarClosed: 'sidebar-expanded',
  },
  overlay: {
    base: 'sidebar-mobile-overlay',
    visible: 'visible',
    hidden: 'hidden',
  },
};