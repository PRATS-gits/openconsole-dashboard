/**
 * Enhanced Shadcn Dropdown with Framer Motion - Phase 5 Animation System
 * Motion-powered dropdown menu with smooth entrance/exit animations
 * 
 * Features:
 * - Smooth scale and fade entrance animations
 * - Staggered menu item animations
 * - Exit animations with AnimatePresence
 * - Reduced motion support
 * - TypeScript integration with original DropdownMenu props
 */

'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  dropdownVariants, 
  listContainerVariants,
  listItemVariants,
  getReducedMotionVariants,
  springTransitions 
} from './motion-variants';

const MotionDropdownMenu = DropdownMenuPrimitive.Root;
const MotionDropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const MotionDropdownMenuGroup = DropdownMenuPrimitive.Group;
const MotionDropdownMenuPortal = DropdownMenuPrimitive.Portal;
const MotionDropdownMenuSub = DropdownMenuPrimitive.Sub;
const MotionDropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

interface MotionDropdownMenuContentProps 
  extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> {
  sideOffset?: number;
  staggerChildren?: boolean;
}

const MotionDropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  MotionDropdownMenuContentProps
>(({ className, sideOffset = 4, staggerChildren = true, children, ...props }, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  // Get motion variants with reduced motion support
  const variants = getReducedMotionVariants(dropdownVariants);
  const containerVariants = getReducedMotionVariants(listContainerVariants);
  
  React.useEffect(() => {
    setIsOpen(true);
    return () => setIsOpen(false);
  }, []);

  return (
    <DropdownMenuPrimitive.Portal>
      <AnimatePresence>
        {isOpen && (
          <DropdownMenuPrimitive.Content
            ref={ref}
            sideOffset={sideOffset}
            className={cn(
              "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
              className
            )}
            asChild
            {...props}
          >
            <motion.div
              variants={variants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={springTransitions.snappy}
            >
              {staggerChildren ? (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {children}
                </motion.div>
              ) : (
                children
              )}
            </motion.div>
          </DropdownMenuPrimitive.Content>
        )}
      </AnimatePresence>
    </DropdownMenuPrimitive.Portal>
  );
});
MotionDropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

interface MotionDropdownMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
  inset?: boolean;
  animated?: boolean;
}

const MotionDropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  MotionDropdownMenuItemProps
>(({ className, inset, animated = true, children, ...props }, ref) => {
  const variants = getReducedMotionVariants(listItemVariants);
  
  if (!animated) {
    return (
      <DropdownMenuPrimitive.Item
        ref={ref}
        className={cn(
          "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          inset && "pl-8",
          className
        )}
        {...props}
      >
        {children}
      </DropdownMenuPrimitive.Item>
    );
  }

  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className
      )}
      asChild
      {...props}
    >
      <motion.div
        variants={variants}
        whileHover={{
          x: 2,
          transition: springTransitions.snappy,
        }}
      >
        {children}
      </motion.div>
    </DropdownMenuPrimitive.Item>
  );
});
MotionDropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const MotionDropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={springTransitions.snappy}
        >
          <Check className="h-4 w-4" />
        </motion.div>
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));
MotionDropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;

const MotionDropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={springTransitions.snappy}
        >
          <Circle className="h-2 w-2 fill-current" />
        </motion.div>
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
));
MotionDropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

const MotionDropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    )}
    {...props}
  />
));
MotionDropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const MotionDropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
));
MotionDropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const MotionDropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  );
};
MotionDropdownMenuShortcut.displayName = "MotionDropdownMenuShortcut";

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
};