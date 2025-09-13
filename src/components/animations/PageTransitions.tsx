/**
 * Page Transition System - Phase 5 Animation System
 * Route-based page transitions for AdminLayout using Framer Motion
 * 
 * Features:
 * - Smooth page entrance and exit animations
 * - React Router integration with AnimatePresence
 * - Reduced motion support
 * - Customizable transition directions and durations
 * - Performance-optimized GPU-accelerated animations
 */

'use client';

import * as React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { 
  getReducedMotionVariants, 
  getMotionTransition,
  easingTransitions 
} from './motion-variants';

/* ===== PAGE TRANSITION VARIANTS ===== */

/**
 * Slide transition variants for smooth page navigation
 */
export const slideTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    x: 20,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    scale: 0.98,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/**
 * Fade transition variants for subtle page changes
 */
export const fadeTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/**
 * Scale transition variants for emphasis
 */
export const scaleTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -20,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/* ===== TRANSITION COMPONENTS ===== */

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'slide' | 'fade' | 'scale';
  duration?: number;
  delay?: number;
}

/**
 * Page Transition Wrapper Component
 * Wraps page content with smooth entrance/exit animations
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className,
  variant = 'slide',
  duration,
  delay = 0,
}) => {
  const location = useLocation();
  
  // Select appropriate variants based on type
  const getVariants = () => {
    switch (variant) {
      case 'fade':
        return fadeTransitionVariants;
      case 'scale':
        return scaleTransitionVariants;
      case 'slide':
      default:
        return slideTransitionVariants;
    }
  };
  
  const variants = getReducedMotionVariants(getVariants());
  
  // Custom transition with duration override
  const transition = duration 
    ? getMotionTransition({ ...easingTransitions.standard, duration })
    : undefined;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className={className}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transition}
        style={{
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
          willChange: 'transform, opacity',
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            transition: { delay, duration: 0.2 }
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/**
 * Route Transition Provider
 * Higher-order component for automatic route-based transitions
 */
export interface RouteTransitionProviderProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'slide' | 'fade' | 'scale';
  enableTransitions?: boolean;
}

export const RouteTransitionProvider: React.FC<RouteTransitionProviderProps> = ({
  children,
  className = "min-h-screen",
  variant = 'slide',
  enableTransitions = true,
}) => {
  if (!enableTransitions) {
    return <div className={className}>{children}</div>;
  }

  return (
    <PageTransition className={className} variant={variant}>
      {children}
    </PageTransition>
  );
};

/**
 * Staggered Page Content Component
 * Animates child elements with staggered delays
 */
export interface StaggeredPageContentProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
}

export const StaggeredPageContent: React.FC<StaggeredPageContentProps> = ({
  children,
  className,
  staggerDelay = 0.1,
  initialDelay = 0.2,
}) => {
  const containerVariants = getReducedMotionVariants({
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  });

  const childVariants = getReducedMotionVariants({
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  });

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {React.Children.map(children, (child, index) => (
        <motion.div key={index} variants={childVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

/* ===== LAYOUT INTEGRATION COMPONENTS ===== */

/**
 * Enhanced Layout Component with Transitions
 * Integrates page transitions with layout structure
 */
export interface AnimatedLayoutProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  variant?: 'slide' | 'fade' | 'scale';
  enableTransitions?: boolean;
  staggerContent?: boolean;
}

export const AnimatedLayout: React.FC<AnimatedLayoutProps> = ({
  children,
  className,
  contentClassName,
  variant = 'slide',
  enableTransitions = true,
  staggerContent = false,
}) => {
  const location = useLocation();
  
  if (!enableTransitions) {
    return (
      <div className={className}>
        <div className={contentClassName}>{children}</div>
      </div>
    );
  }

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          className={contentClassName}
          variants={getReducedMotionVariants(
            variant === 'fade' ? fadeTransitionVariants :
            variant === 'scale' ? scaleTransitionVariants :
            slideTransitionVariants
          )}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={getMotionTransition(easingTransitions.standard)}
        >
          {staggerContent ? (
            <StaggeredPageContent>{children}</StaggeredPageContent>
          ) : (
            children
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ===== UTILITY HOOKS ===== */

/**
 * Hook for managing page transition state
 */
export const usePageTransition = () => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [previousPath, setPreviousPath] = React.useState<string>('');

  React.useEffect(() => {
    if (location.pathname !== previousPath) {
      setIsTransitioning(true);
      setPreviousPath(location.pathname);
      
      // Reset transition state after animation completes
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 400); // Match animation duration
      
      return () => clearTimeout(timer);
    }
  }, [location.pathname, previousPath]);

  return {
    isTransitioning,
    currentPath: location.pathname,
    previousPath,
  };
};