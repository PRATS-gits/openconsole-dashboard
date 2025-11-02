/**
 * Animation Components Export Hub - Phase 5 Animation System (OPTIMIZED)
 * Centralized exports for all animation-related components and utilities
 * 
 * Tree-shakeable exports for optimal bundle size
 */

// Skeleton Loading Components
export { DashboardSkeleton } from './DashboardSkeleton';
export { ResourceTableSkeleton } from './ResourceTableSkeleton';
export { ChartSkeleton } from './ChartSkeleton';

// Motion-Enhanced Shadcn Components
export { MotionButton } from './MotionButton';
export type { MotionButtonProps } from './MotionButton';

export {
  MotionCard,
  MotionCardHeader,
  MotionCardTitle,
  MotionCardDescription,
  MotionCardContent,
  MotionCardFooter,
} from './MotionCard';
export type { MotionCardProps } from './MotionCard';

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
  MotionDropdownMenuSubContent,
  MotionDropdownMenuSubTrigger,
  MotionDropdownMenuRadioGroup,
} from './MotionDropdown';

// Page Transitions
export {
  PageTransition,
  SlidePageTransition,
  FadePageTransition,
  ScalePageTransition,
  RouteTransitionProvider,
  usePageTransition,
} from './PageTransitions';
export type { 
  PageTransitionProps, 
  TransitionType,
  RouteTransitionProviderProps 
} from './PageTransitions';

// Motion Variants and Utilities
export {
  buttonVariants,
  cardVariants,
  dropdownVariants,
  listContainerVariants,
  listItemVariants,
  modalVariants,
  backdropVariants,
  fadeVariants,
  slideVariants,
  springTransitions,
  easingTransitions,
  DURATION,
  EASING,
  prefersReducedMotion,
  getReducedMotionVariants,
  getMotionTransition,
  createStaggerConfig,
} from './motion-variants';
