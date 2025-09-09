// Animation utilities for interactive components

export interface AnimationConfig {
  duration: number;
  delay?: number;
  ease?: string | number[];
  repeat?: number;
  repeatType?: 'loop' | 'reverse' | 'mirror';
}

export interface MousePosition {
  x: number;
  y: number;
}

export interface TouchPosition {
  x: number;
  y: number;
  force?: number;
}

// Default animation configurations
export const animationPresets = {
  // Basic animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },

  slideUp: {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -30, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  },

  slideDown: {
    initial: { y: -30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 30, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  },

  slideLeft: {
    initial: { x: 30, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -30, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  },

  slideRight: {
    initial: { x: -30, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 30, opacity: 0 },
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  },

  scaleIn: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },

  scaleOut: {
    initial: { scale: 1.2, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 1.2, opacity: 0 },
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },

  // Hover animations
  lift: {
    rest: { y: 0, scale: 1 },
    hover: { y: -5, scale: 1.02 },
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] }
  },

  glow: {
    rest: { 
      boxShadow: '0 0 0 rgba(59, 130, 246, 0)',
      scale: 1
    },
    hover: { 
      boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
      scale: 1.05
    },
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] }
  },

  // Loading animations
  pulse: {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.7, 1]
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: [0.4, 0, 0.2, 1]
    }
  },

  bounce: {
    animate: {
      y: [0, -10, 0]
    },
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: [0.4, 0, 0.2, 1]
    }
  },

  spin: {
    animate: {
      rotate: 360
    },
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Stagger animation utilities
export const staggerAnimations = {
  container: (staggerChildren: number = 0.1) => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren: 0.1
      }
    }
  }),

  item: (direction: 'up' | 'down' | 'left' | 'right' = 'up') => {
    const directions = {
      up: { y: 30 },
      down: { y: -30 },
      left: { x: 30 },
      right: { x: -30 }
    };

    return {
      hidden: {
        ...directions[direction],
        opacity: 0
      },
      visible: {
        x: 0,
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1]
        }
      }
    };
  }
};

// Easing functions
export const easingFunctions = {
  // Standard easing curves
  ease: [0.25, 0.1, 0.25, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  
  // Custom easing curves
  smooth: [0.4, 0, 0.2, 1],
  snappy: [0.4, 0, 0.6, 1],
  bouncy: [0.68, -0.55, 0.265, 1.55],
  elastic: [0.175, 0.885, 0.32, 1.275]
};

// Mouse tracking utilities
export class MouseTracker {
  private listeners: Array<(position: MousePosition) => void> = [];
  private isTracking = false;

  start(): void {
    if (this.isTracking) return;
    
    this.isTracking = true;
    window.addEventListener('mousemove', this.handleMouseMove);
  }

  stop(): void {
    if (!this.isTracking) return;
    
    this.isTracking = false;
    window.removeEventListener('mousemove', this.handleMouseMove);
  }

  subscribe(callback: (position: MousePosition) => void): () => void {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private handleMouseMove = (event: MouseEvent): void => {
    const position: MousePosition = {
      x: event.clientX,
      y: event.clientY
    };

    this.listeners.forEach(listener => listener(position));
  };
}

// Touch tracking utilities
export class TouchTracker {
  private listeners: Array<(position: TouchPosition) => void> = [];
  private isTracking = false;

  start(): void {
    if (this.isTracking) return;
    
    this.isTracking = true;
    window.addEventListener('touchmove', this.handleTouchMove);
  }

  stop(): void {
    if (!this.isTracking) return;
    
    this.isTracking = false;
    window.removeEventListener('touchmove', this.handleTouchMove);
  }

  subscribe(callback: (position: TouchPosition) => void): () => void {
    this.listeners.push(callback);
    
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private handleTouchMove = (event: TouchEvent): void => {
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      const position: TouchPosition = {
        x: touch.clientX,
        y: touch.clientY,
        force: (touch as any).force || 1
      };

      this.listeners.forEach(listener => listener(position));
    }
  };
}

// Viewport intersection utilities
export const useViewportIntersection = (
  threshold: number = 0.1,
  rootMargin: string = '0px'
) => {
  const createIntersectionObserver = (
    callback: (isIntersecting: boolean) => void
  ): IntersectionObserver => {
    return new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          callback(entry.isIntersecting);
        });
      },
      {
        threshold,
        rootMargin
      }
    );
  };

  return createIntersectionObserver;
};

// Performance utilities
export const animationHelpers = {
  // Request animation frame wrapper
  raf: (callback: () => void): number => {
    return requestAnimationFrame(callback);
  },

  // Cancel animation frame wrapper
  cancelRaf: (id: number): void => {
    cancelAnimationFrame(id);
  },

  // Debounce utility for performance
  debounce: <T extends (...args: any[]) => void>(
    func: T,
    wait: number
  ): T => {
    let timeout: NodeJS.Timeout;
    
    return ((...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(null, args), wait);
    }) as T;
  },

  // Throttle utility for performance
  throttle: <T extends (...args: any[]) => void>(
    func: T,
    limit: number
  ): T => {
    let inThrottle: boolean;
    
    return ((...args: any[]) => {
      if (!inThrottle) {
        func.apply(null, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }) as T;
  }
};

// Animation sequence builder
export class AnimationSequence {
  private steps: Array<() => Promise<void>> = [];

  add(animation: () => Promise<void>): AnimationSequence {
    this.steps.push(animation);
    return this;
  }

  addDelay(duration: number): AnimationSequence {
    this.steps.push(() => new Promise(resolve => setTimeout(resolve, duration)));
    return this;
  }

  async execute(): Promise<void> {
    for (const step of this.steps) {
      await step();
    }
  }

  async executeParallel(): Promise<void> {
    await Promise.all(this.steps.map(step => step()));
  }
}

// Export singleton instances for global use
export const mouseTracker = new MouseTracker();
export const touchTracker = new TouchTracker();

export default {
  animationPresets,
  staggerAnimations,
  easingFunctions,
  MouseTracker,
  TouchTracker,
  useViewportIntersection,
  animationHelpers,
  AnimationSequence,
  mouseTracker,
  touchTracker
};
