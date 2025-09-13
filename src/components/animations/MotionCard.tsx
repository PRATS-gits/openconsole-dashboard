/**
 * Enhanced Shadcn Card with Framer Motion - Phase 5 Animation System
 * Motion-powered card component with entrance and hover animations
 * 
 * Features:
 * - Entrance animations with staggered children support
 * - Hover elevation effects
 * - Exit animations for dynamic content
 * - Reduced motion support
 * - TypeScript integration with original Card props
 */

'use client';

import * as React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  cardVariants, 
  getReducedMotionVariants,
  springTransitions 
} from './motion-variants';

export interface MotionCardProps extends HTMLMotionProps<"div"> {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  delay?: number;
}

const MotionCard = React.forwardRef<HTMLDivElement, MotionCardProps>(
  ({ className, children, hover = true, delay = 0, ...props }, ref) => {
    // Get motion variants with reduced motion support
    const variants = getReducedMotionVariants(cardVariants);
    
    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-xl border bg-card text-card-foreground shadow",
          className
        )}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        whileHover={hover ? "hover" : undefined}
        transition={{
          ...springTransitions.gentle,
          delay,
        }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

MotionCard.displayName = "MotionCard";

const MotionCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
MotionCardHeader.displayName = "MotionCardHeader";

const MotionCardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
MotionCardTitle.displayName = "MotionCardTitle";

const MotionCardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
MotionCardDescription.displayName = "MotionCardDescription";

const MotionCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
MotionCardContent.displayName = "MotionCardContent";

const MotionCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
MotionCardFooter.displayName = "MotionCardFooter";

export {
  MotionCard,
  MotionCardHeader,
  MotionCardFooter,
  MotionCardTitle,
  MotionCardDescription,
  MotionCardContent,
};