/**
 * Duotone State Management Utilities
 * Phase 6 Task 5 Implementation
 * 
 * A comprehensive utility library for applying duotone interactive states
 * across all UI components in the OpenConsole Dashboard.
 */

import { cn } from '@/lib/utils';

// Core duotone state classes
export const duotoneStates = {
  // Base interaction classes
  interactive: 'duotone-interactive-element duotone-animate',
  disabled: 'duotone-disabled',
  loading: 'duotone-loading',

  // Hover state variations
  hover: {
    subtle: 'duotone-hover-subtle',
    intense: 'duotone-hover-intense',
    glow: 'duotone-hover-glow',
  },

  // Selection state variations
  selected: {
    primary: 'duotone-selected-primary',
    secondary: 'duotone-selected-secondary',
    outline: 'duotone-selected-outline',
  },

  // Focus state variations for accessibility
  focus: {
    ring: 'duotone-focus-ring',
    inset: 'duotone-focus-inset',
    glow: 'duotone-focus-glow',
  },

  // Animation performance classes
  transition: {
    smooth: 'duotone-smooth-transition',
    fast: 'duotone-fast-transition',
  },

  // Button state classes
  button: {
    primary: 'duotone-button-primary',
    secondary: 'duotone-button-secondary',
    ghost: 'duotone-button-ghost',
  },

  // Card state classes
  card: {
    hover: 'duotone-card-hover',
    selected: 'duotone-card-selected',
  },

  // Navigation state classes
  nav: {
    item: 'duotone-nav-item',
  },

  // Form element state classes
  form: {
    input: 'duotone-input',
    toggle: 'duotone-toggle',
  },

  // Badge state classes
  badge: {
    primary: 'duotone-badge-primary',
    secondary: 'duotone-badge-secondary',
    outline: 'duotone-badge-outline',
  },

  // Table state classes
  table: {
    row: 'duotone-table-row',
  },

  // Dropdown state classes
  dropdown: {
    item: 'duotone-dropdown-item',
  },

  // Progress state classes
  progress: {
    bar: 'duotone-progress-bar',
    fill: 'duotone-progress-fill',
  },

  // Tab state classes
  tab: 'duotone-tab',

  // Accordion state classes
  accordion: {
    trigger: 'duotone-accordion-trigger',
  },

  // Scroll area state classes
  scroll: {
    bar: 'duotone-scrollbar',
    thumb: 'duotone-scrollbar-thumb',
  },
} as const;

// Utility functions for composing duotone states

/**
 * Creates a complete interactive element with all duotone states
 */
export function createInteractiveElement(
  hoverType: keyof typeof duotoneStates.hover = 'subtle',
  focusType: keyof typeof duotoneStates.focus = 'ring',
  transitionType: keyof typeof duotoneStates.transition = 'smooth'
) {
  return cn(
    duotoneStates.interactive,
    duotoneStates.hover[hoverType],
    duotoneStates.focus[focusType],
    duotoneStates.transition[transitionType]
  );
}

/**
 * Creates a selectable element with hover and selection states
 */
export function createSelectableElement(
  isSelected: boolean,
  selectionType: keyof typeof duotoneStates.selected = 'primary',
  hoverType: keyof typeof duotoneStates.hover = 'subtle'
) {
  return cn(
    duotoneStates.interactive,
    duotoneStates.hover[hoverType],
    duotoneStates.focus.ring,
    duotoneStates.transition.smooth,
    isSelected && duotoneStates.selected[selectionType]
  );
}

/**
 * Creates a button with appropriate duotone states
 */
export function createDuotoneButton(
  variant: keyof typeof duotoneStates.button = 'primary',
  disabled: boolean = false,
  loading: boolean = false
) {
  return cn(
    duotoneStates.button[variant],
    duotoneStates.focus.ring,
    duotoneStates.transition.fast,
    disabled && duotoneStates.disabled,
    loading && duotoneStates.loading
  );
}

/**
 * Creates a card with hover and optional selection states
 */
export function createDuotoneCard(
  isSelected: boolean = false,
  isHoverable: boolean = true
) {
  return cn(
    duotoneStates.transition.smooth,
    duotoneStates.focus.ring,
    isHoverable && duotoneStates.card.hover,
    isSelected && duotoneStates.card.selected
  );
}

/**
 * Creates a form input with duotone states
 */
export function createDuotoneInput(
  hasError: boolean = false,
  isDisabled: boolean = false
) {
  return cn(
    duotoneStates.form.input,
    duotoneStates.focus.ring,
    duotoneStates.transition.smooth,
    isDisabled && duotoneStates.disabled,
    // Error states would be handled by additional classes
  );
}

/**
 * Creates navigation item with active/hover states
 */
export function createNavItem(isActive: boolean = false) {
  return cn(
    duotoneStates.nav.item,
    duotoneStates.focus.ring,
    duotoneStates.transition.fast,
    isActive && 'active'
  );
}

/**
 * Creates a badge with specified variant
 */
export function createDuotoneBadge(
  variant: keyof typeof duotoneStates.badge = 'primary',
  isInteractive: boolean = false
) {
  return cn(
    duotoneStates.badge[variant],
    duotoneStates.transition.fast,
    isInteractive && duotoneStates.hover.subtle,
    isInteractive && duotoneStates.focus.ring
  );
}

/**
 * Creates table row with hover and selection states
 */
export function createTableRow(isSelected: boolean = false) {
  return cn(
    duotoneStates.table.row,
    duotoneStates.focus.ring,
    duotoneStates.transition.fast,
    isSelected && 'selected'
  );
}

/**
 * Provider-specific state overrides
 */
export const providerStates = {
  aws: 'provider-aws',
  gcp: 'provider-gcp', 
  azure: 'provider-azure',
} as const;

/**
 * Applies provider-specific duotone hover states
 */
export function createProviderHover(provider: keyof typeof providerStates) {
  return cn(
    'duotone-hover-primary',
    providerStates[provider]
  );
}

// Type exports for TypeScript support
export type DuotoneHoverType = keyof typeof duotoneStates.hover;
export type DuotoneFocusType = keyof typeof duotoneStates.focus;
export type DuotoneSelectionType = keyof typeof duotoneStates.selected;
export type DuotoneButtonType = keyof typeof duotoneStates.button;
export type DuotoneBadgeType = keyof typeof duotoneStates.badge;
export type DuotoneTransitionType = keyof typeof duotoneStates.transition;
export type ProviderType = keyof typeof providerStates;

// Default configurations for common use cases
export const duotoneDefaults = {
  button: {
    primary: createDuotoneButton('primary'),
    secondary: createDuotoneButton('secondary'),
    ghost: createDuotoneButton('ghost'),
  },
  card: {
    default: createDuotoneCard(false, true),
    selected: createDuotoneCard(true, true),
    static: createDuotoneCard(false, false),
  },
  input: {
    default: createDuotoneInput(),
    error: createDuotoneInput(true),
    disabled: createDuotoneInput(false, true),
  },
  navigation: {
    item: createNavItem(false),
    active: createNavItem(true),
  },
  badge: {
    primary: createDuotoneBadge('primary'),
    secondary: createDuotoneBadge('secondary'),
    outline: createDuotoneBadge('outline'),
    interactive: createDuotoneBadge('primary', true),
  },
} as const;

/**
 * Usage Examples:
 * 
 * // Basic interactive element
 * <div className={createInteractiveElement('subtle', 'ring', 'smooth')}>
 * 
 * // Selectable card
 * <div className={createSelectableElement(isSelected, 'primary', 'glow')}>
 * 
 * // Button variants
 * <button className={duotoneDefaults.button.primary}>
 * <button className={createDuotoneButton('secondary', false, loading)}>
 * 
 * // Form input
 * <input className={duotoneDefaults.input.default} />
 * 
 * // Navigation item
 * <a className={createNavItem(isCurrentPage)}>
 */
