import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageTransitionsProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'slide' | 'fade' | 'scale' | 'rotate';
}

const PageTransitions: React.FC<PageTransitionsProps> = ({ 
  children, 
  className = '',
  variant = 'fade'
}) => {
  const variants = {
    slide: {
      initial: { x: 300, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: -300, opacity: 0 }
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    scale: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 1.2, opacity: 0 }
    },
    rotate: {
      initial: { rotate: -10, opacity: 0, scale: 0.9 },
      animate: { rotate: 0, opacity: 1, scale: 1 },
      exit: { rotate: 10, opacity: 0, scale: 0.9 }
    }
  };

  const transition = {
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1] as const
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={className}
        initial={variants[variant].initial}
        animate={variants[variant].animate}
        exit={variants[variant].exit}
        transition={transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Component for staggered animations
interface StaggeredAnimationProps {
  children: React.ReactNode[];
  className?: string;
  staggerDelay?: number;
  variant?: 'slideUp' | 'slideLeft' | 'fadeIn' | 'scaleIn';
}

export const StaggeredAnimation: React.FC<StaggeredAnimationProps> = ({
  children,
  className = '',
  staggerDelay = 0.1,
  variant = 'slideUp'
}) => {
  const variants = {
    slideUp: {
      hidden: { y: 60, opacity: 0 },
      visible: { y: 0, opacity: 1 }
    },
    slideLeft: {
      hidden: { x: 60, opacity: 0 },
      visible: { x: 0, opacity: 1 }
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    },
    scaleIn: {
      hidden: { scale: 0.8, opacity: 0 },
      visible: { scale: 1, opacity: 1 }
    }
  };

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay
      }
    }
  };

  const item = {
    hidden: variants[variant].hidden,
    visible: {
      ...variants[variant].visible,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1] as const
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {children.map((child, index) => (
        <motion.div key={index} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Component for hover animations
interface HoverAnimationProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'lift' | 'scale' | 'rotate' | 'glow' | 'tilt';
  intensity?: 'subtle' | 'medium' | 'strong';
}

export const HoverAnimation: React.FC<HoverAnimationProps> = ({
  children,
  className = '',
  variant = 'lift',
  intensity = 'medium'
}) => {
  const intensityValues = {
    subtle: { scale: 1.02, y: -2, rotate: 1, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
    medium: { scale: 1.05, y: -5, rotate: 2, boxShadow: '0 8px 30px rgba(0,0,0,0.15)' },
    strong: { scale: 1.1, y: -10, rotate: 5, boxShadow: '0 12px 40px rgba(0,0,0,0.2)' }
  };

  const variants = {
    lift: {
      rest: { y: 0, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
      hover: { 
        y: intensityValues[intensity].y, 
        boxShadow: intensityValues[intensity].boxShadow 
      }
    },
    scale: {
      rest: { scale: 1 },
      hover: { scale: intensityValues[intensity].scale }
    },
    rotate: {
      rest: { rotate: 0 },
      hover: { rotate: intensityValues[intensity].rotate }
    },
    glow: {
      rest: { 
        boxShadow: '0 0 0 rgba(59, 130, 246, 0)',
        scale: 1
      },
      hover: { 
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
        scale: intensityValues[intensity].scale
      }
    },
    tilt: {
      rest: { rotateX: 0, rotateY: 0 },
      hover: { rotateX: 5, rotateY: 5 }
    }
  };

  return (
    <motion.div
      className={className}
      variants={variants[variant]}
      initial="rest"
      whileHover="hover"
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};

// Component for loading animations
interface LoadingAnimationProps {
  type?: 'spinner' | 'dots' | 'pulse' | 'wave';
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({
  type = 'spinner',
  size = 'md',
  color = 'rgb(59, 130, 246)'
}) => {
  const sizes = {
    sm: { width: 16, height: 16 },
    md: { width: 24, height: 24 },
    lg: { width: 32, height: 32 }
  };

  if (type === 'spinner') {
    return (
      <motion.div
        style={{
          width: sizes[size].width,
          height: sizes[size].height,
          border: `2px solid transparent`,
          borderTop: `2px solid ${color}`,
          borderRadius: '50%'
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    );
  }

  if (type === 'dots') {
    return (
      <div className="flex space-x-1">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            style={{
              width: sizes[size].width / 3,
              height: sizes[size].height / 3,
              backgroundColor: color,
              borderRadius: '50%'
            }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
              delay: index * 0.2
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'pulse') {
    return (
      <motion.div
        style={{
          width: sizes[size].width,
          height: sizes[size].height,
          backgroundColor: color,
          borderRadius: '50%'
        }}
        animate={{
          opacity: [1, 0.5, 1],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: [0.4, 0, 0.2, 1]
        }}
      />
    );
  }

  return null;
};

export default PageTransitions;
