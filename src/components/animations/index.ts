/**
 * Animation Components Export Hub - Phase 5 Animation System
 * Centralized exports for all animation-related components and utilities
 * 
 * Architecture:
 * - Skeleton loading system for comprehensive loading states
 * - MVPBlocks component enhancements with subtle CSS transitions
 * - Framer Motion integration for micro-interactions
 * - Enhanced Shadcn components with motion variants
 * - CSS-based animations for performance optimization
 */

// Skeleton Loading Components
export { DashboardSkeleton } from './DashboardSkeleton';
export { ResourceTableSkeleton } from './ResourceTableSkeleton';
export { ChartSkeleton } from './ChartSkeleton';

// Motion-Enhanced Shadcn Components
export { MotionButton } from './MotionButton';
export { 
  MotionCard,
  MotionCardHeader,
  MotionCardTitle,
  MotionCardDescription,
  MotionCardContent,
  MotionCardFooter 
} from './MotionCard';
export {
  MotionDropdownMenu,
  MotionDropdownMenuTrigger,
  MotionDropdownMenuContent,
  MotionDropdownMenuItem,
  MotionDropdownMenuCheckboxItem,
  MotionDropdownMenuRadioItem,
  MotionDropdownMenuLabel,
  MotionDropdownMenuSeparator,
  MotionDropdownMenuShortcut,
  MotionDropdownMenuGroup,
  MotionDropdownMenuPortal,
  MotionDropdownMenuSub,
  MotionDropdownMenuRadioGroup,
} from './MotionDropdown';

// Page Transition System
export {
  PageTransition,
  RouteTransitionProvider,
  StaggeredPageContent,
  AnimatedLayout,
  usePageTransition,
  slideTransitionVariants,
  fadeTransitionVariants,
  scaleTransitionVariants,
} from './PageTransitions';

// Motion Variants and Utilities
export {
  buttonVariants as motionButtonVariants,
  inputVariants,
  cardVariants,
  modalVariants,
  dropdownVariants,
  listContainerVariants,
  listItemVariants,
  alertVariants,
  springTransitions,
  easingTransitions,
  createStaggeredAnimation,
  createFadeAnimation,
  createScaleAnimation,
  getReducedMotionVariants,
  getMotionTransition,
} from './motion-variants';

// CSS animations are imported globally in main.tsx or App.tsx
// Import patterns:
// import '@/components/animations/skeleton-animations.css'
// import '@/components/animations/mvpblocks-enhancements.css'