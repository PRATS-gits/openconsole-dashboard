/**
 * Shadcn Micro-Interactions - Phase 5 Animation System
 * Framer Motion-powered animations for Shadcn UI components
 * 
 * Features:
 * - Reusable animation variants and transitions
 * - Button interaction animations (hover, press, loading states)
 * - Form input focus and validation animations
 * - Modal and dropdown entrance/exit effects
 * - Consistent motion design language across components
 * 
 * Architecture: Complementary to existing Shadcn components
 */

import { Variants, Transition } from 'framer-motion';

/* ===== ANIMATION VARIANTS ===== */

/**
 * Button interaction variants
 * Usage: <motion.button variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
 */
export const buttonVariants: Variants = {
  initial: {
    scale: 1,
    y: 0,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  hover: {
    scale: 1.02,
    y: -1,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 25,
    },
  },
  tap: {
    scale: 0.98,
    y: 0,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    transition: {
      type: 'spring',
      stiffness: 600,
      damping: 30,
    },
  },
  loading: {
    scale: 1,
    opacity: 0.7,
    transition: {
      repeat: Infinity,
      repeatType: 'reverse',
      duration: 0.8,
    },
  },
};

/**
 * Input field focus variants
 * Usage: <motion.div variants={inputVariants} animate={isFocused ? "focused" : "initial"}>
 */
export const inputVariants: Variants = {
  initial: {
    borderColor: 'hsl(var(--border))',
    boxShadow: 'none',
    scale: 1,
  },
  focused: {
    borderColor: 'hsl(var(--ring))',
    boxShadow: '0 0 0 2px hsl(var(--ring) / 0.2)',
    scale: 1.01,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
  error: {
    borderColor: 'hsl(var(--destructive))',
    boxShadow: '0 0 0 2px hsl(var(--destructive) / 0.2)',
    x: [0, -2, 2, -2, 2, 0],
    transition: {
      x: {
        repeat: 2,
        duration: 0.3,
      },
      borderColor: {
        duration: 0.2,
      },
    },
  },
};

/**
 * Card hover and entrance variants
 * Usage: <motion.div variants={cardVariants} initial="initial" animate="animate" whileHover="hover">
 */
export const cardVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
      duration: 0.4,
    },
  },
  hover: {
    y: -4,
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.95,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Modal and dialog variants
 * Usage: <motion.div variants={modalVariants} initial="hidden" animate="visible" exit="exit">
 */
export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
      duration: 0.3,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Dropdown menu variants
 * Usage: <motion.div variants={dropdownVariants} initial="closed" animate="open" exit="closed">
 */
export const dropdownVariants: Variants = {
  closed: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transformOrigin: 'top',
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transformOrigin: 'top',
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30,
      duration: 0.2,
    },
  },
};

/**
 * Staggered list item variants for progressive revelation
 * Usage: <motion.div variants={listContainerVariants} initial="hidden" animate="visible">
 */
export const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const listItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
    },
  },
};

/**
 * Alert and notification variants
 * Usage: <motion.div variants={alertVariants} initial="hidden" animate="visible" exit="exit">
 */
export const alertVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30,
    },
  },
  exit: {
    opacity: 0,
    x: 100,
    scale: 0.8,
    transition: {
      duration: 0.2,
    },
  },
};

/* ===== TRANSITION PRESETS ===== */

/**
 * Spring transition configurations for different use cases
 */
export const springTransitions = {
  // Gentle spring for subtle interactions
  gentle: {
    type: 'spring' as const,
    stiffness: 200,
    damping: 20,
  },
  
  // Bouncy spring for playful interactions
  bouncy: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 15,
  },
  
  // Snappy spring for quick responses
  snappy: {
    type: 'spring' as const,
    stiffness: 500,
    damping: 30,
  },
  
  // Smooth spring for important transitions
  smooth: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 25,
  },
} satisfies Record<string, Transition>;

/**
 * Easing transition configurations
 */
export const easingTransitions = {
  // Standard easing for most interactions
  standard: {
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1] as const,
  },
  
  // Fast easing for quick interactions
  fast: {
    duration: 0.15,
    ease: [0.4, 0, 0.2, 1] as const,
  },
  
  // Slow easing for emphasis
  slow: {
    duration: 0.5,
    ease: [0.4, 0, 0.2, 1] as const,
  },
  
  // Enter easing (ease-out)
  enter: {
    duration: 0.3,
    ease: [0, 0, 0.2, 1] as const,
  },
  
  // Exit easing (ease-in)
  exit: {
    duration: 0.2,
    ease: [0.4, 0, 1, 1] as const,
  },
} satisfies Record<string, Transition>;

/* ===== UTILITY FUNCTIONS ===== */

/**
 * Creates staggered children animation with customizable delay
 */
export const createStaggeredAnimation = (
  staggerDelay: number = 0.1,
  delayChildren: number = 0
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

/**
 * Creates fade animation with customizable direction
 */
export const createFadeAnimation = (
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
  distance: number = 20
): Variants => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: distance };
      case 'down': return { y: -distance };
      case 'left': return { x: distance };
      case 'right': return { x: -distance };
    }
  };

  return {
    hidden: {
      opacity: 0,
      ...getInitialPosition(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: springTransitions.smooth,
    },
  };
};

/**
 * Creates scale animation with customizable initial scale
 */
export const createScaleAnimation = (initialScale: number = 0.8): Variants => ({
  hidden: {
    opacity: 0,
    scale: initialScale,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransitions.gentle,
  },
  exit: {
    opacity: 0,
    scale: initialScale,
    transition: easingTransitions.exit,
  },
});

/* ===== REDUCED MOTION SUPPORT ===== */

/**
 * Returns simplified variants when user prefers reduced motion
 */
export const getReducedMotionVariants = (variants: Variants): Variants => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return Object.keys(variants).reduce((acc, key) => {
      const variant = variants[key];
      if (variant && typeof variant === 'object' && 'opacity' in variant) {
        acc[key] = { opacity: variant.opacity || 1 };
      } else {
        acc[key] = { opacity: 1 };
      }
      return acc;
    }, {} as Variants);
  }
  return variants;
};

/**
 * Returns appropriate transition based on user's motion preferences
 */
export const getMotionTransition = (transition: Transition): Transition => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { duration: 0.01 };
  }
  return transition;
};