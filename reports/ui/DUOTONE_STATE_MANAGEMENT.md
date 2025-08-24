# Duotone State Management System Documentation

## Overview

The Duotone State Management System is a comprehensive UI interaction framework implemented as part of Phase 6 Task 5 of the OpenConsole Dashboard project. This system provides consistent, accessible, and performant interactive states across all UI components using a strict two-color duotone design philosophy.

## Core Principles

### 1. **Strict Duotone Philosophy**
- Uses only two primary colors per state: `--duotone-primary` and `--duotone-secondary`
- Maintains visual consistency across all interactive elements
- Provides clear visual hierarchy through color relationships

### 2. **Accessibility-First Design**
- WCAG AA compliant focus indicators
- High contrast ratios for visibility
- Keyboard navigation support
- Screen reader friendly state changes

### 3. **Performance Optimization**
- Hardware-accelerated transitions using `transform` and `opacity`
- Minimal repaints and reflows
- Efficient CSS custom property management
- Optimized animation timing functions

## State Categories

### Hover States

#### `.duotone-hover-subtle`
- **Purpose**: Gentle elevation for card-like elements
- **Behavior**: 2px upward translation with shadow
- **Use Case**: Cards, list items, panels

#### `.duotone-hover-intense`
- **Purpose**: Strong transformation for primary actions
- **Behavior**: Scale transformation with background change
- **Use Case**: Primary buttons, important CTAs

#### `.duotone-hover-glow`
- **Purpose**: Glowing effect for special elements
- **Behavior**: Glowing box-shadow using primary color
- **Use Case**: Icon buttons, featured elements

### Selection States

#### `.duotone-selected-primary`
- **Purpose**: Primary selection indicator
- **Behavior**: Primary background with light text
- **Use Case**: Active navigation, selected options

#### `.duotone-selected-secondary`
- **Purpose**: Secondary selection indicator
- **Behavior**: Secondary background with dark text
- **Use Case**: Multi-select items, toggles

#### `.duotone-selected-outline`
- **Purpose**: Outline-only selection
- **Behavior**: Border-only selection with inset shadow
- **Use Case**: Radio buttons, checkboxes

### Focus States

#### `.duotone-focus-ring`
- **Purpose**: Standard focus indicator
- **Behavior**: Triple-ring focus system for maximum visibility
- **Use Case**: All interactive elements

#### `.duotone-focus-inset`
- **Purpose**: Inset focus indicator
- **Behavior**: Inset box-shadow for contained elements
- **Use Case**: Form inputs, text areas

#### `.duotone-focus-glow`
- **Purpose**: Glowing focus indicator
- **Behavior**: Glowing effect for special focus states
- **Use Case**: Primary buttons, important elements

## Component Integration

### Buttons

```tsx
// Enhanced button variants with duotone states
const buttonVariants = cva(
  "duotone-interactive-element duotone-focus-ring duotone-animate",
  {
    variants: {
      variant: {
        default: "duotone-button-primary",
        secondary: "duotone-button-secondary", 
        ghost: "duotone-button-ghost",
      }
    }
  }
);
```

### Cards

```tsx
// Cards with hover and selection states
<Card className="duotone-card-hover duotone-smooth-transition" />
<Card className={cn(
  "duotone-card-hover",
  isSelected && "duotone-card-selected"
)} />
```

### Form Elements

```tsx
// Inputs with duotone focus states
<Input className="duotone-input duotone-focus-ring" />

// Toggles with state management
<Switch className="duotone-toggle" />
```

### Navigation

```tsx
// Navigation items with active states
<NavItem className={cn(
  "duotone-nav-item",
  isActive && "active"
)} />
```

## Utility Functions

The system includes comprehensive utility functions for easy state composition:

### `createInteractiveElement()`
Creates a complete interactive element with customizable states:

```typescript
createInteractiveElement('subtle', 'ring', 'smooth')
// Returns: 'duotone-interactive-element duotone-animate duotone-hover-subtle duotone-focus-ring duotone-smooth-transition'
```

### `createSelectableElement()`
Creates selectable elements with hover and selection states:

```typescript
createSelectableElement(isSelected, 'primary', 'glow')
// Returns appropriate classes based on selection state
```

### `createDuotoneButton()`
Creates buttons with proper duotone states:

```typescript
createDuotoneButton('primary', disabled, loading)
// Handles all button state combinations
```

## Provider-Specific Overrides

The system supports provider-specific customizations:

```css
.provider-aws .duotone-hover-primary:hover {
  box-shadow: 0 4px 16px oklch(0.646 0.222 41.116 / 40%);
}

.provider-gcp .duotone-hover-primary:hover {
  box-shadow: 0 4px 16px oklch(0.646 0.222 264.376 / 40%);
}

.provider-azure .duotone-hover-primary:hover {
  box-shadow: 0 4px 16px oklch(0.627 0.265 303.9 / 40%);
}
```

## Animation Performance

### Hardware Acceleration
All animations use `transform` and `opacity` properties for optimal performance:

```css
.duotone-animate {
  will-change: transform, opacity, box-shadow;
  transform: translateZ(0); /* Force hardware acceleration */
}
```

### Timing Functions
Carefully chosen easing curves for natural motion:

- **Fast interactions**: `cubic-bezier(0.4, 0, 0.2, 1)` (100ms)
- **Smooth transitions**: `cubic-bezier(0.23, 1, 0.32, 1)` (200ms)
- **Special effects**: Custom curves for specific animations

## Implementation Examples

### Interactive Card Grid

```tsx
function CardGrid({ items, selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {items.map((item) => (
        <Card
          key={item.id}
          className={createSelectableElement(
            selectedId === item.id,
            'primary',
            'subtle'
          )}
          onClick={() => onSelect(item.id)}
        >
          <CardContent>{item.content}</CardContent>
        </Card>
      ))}
    </div>
  );
}
```

### Form with Duotone States

```tsx
function DuotoneForm() {
  return (
    <form className="space-y-4">
      <Input 
        className={duotoneDefaults.input.default}
        placeholder="Enter your email"
      />
      <Button className={duotoneDefaults.button.primary}>
        Submit
      </Button>
    </form>
  );
}
```

### Navigation with Active States

```tsx
function Navigation({ activeRoute }) {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/resources', label: 'Resources' },
    { path: '/settings', label: 'Settings' },
  ];

  return (
    <nav className="space-y-2">
      {navItems.map((item) => (
        <a
          key={item.path}
          href={item.path}
          className={createNavItem(activeRoute === item.path)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
```

## Best Practices

### 1. **Consistent State Application**
- Always use the provided utility functions
- Maintain consistent hover/focus/selection patterns
- Apply states uniformly across similar components

### 2. **Accessibility Compliance**
- Include focus states on all interactive elements
- Use semantic HTML with proper ARIA labels
- Ensure adequate color contrast ratios

### 3. **Performance Optimization**
- Avoid animating expensive properties like `width`, `height`, `color`
- Use `will-change` sparingly and remove after animations
- Prefer `transform` and `opacity` for all animations

### 4. **Provider Customization**
- Use provider-specific overrides for brand consistency
- Maintain duotone principles even with custom colors
- Test all states across different provider themes

## Testing and Validation

### Interactive Demo
The `DuotoneStateDemo` component provides comprehensive testing:
- All button variants and states
- Card selection and hover behaviors
- Form element interactions
- Navigation state changes
- Accessibility focus testing

### Performance Monitoring
- Monitor frame rates during state transitions
- Validate smooth 60fps animations
- Test on various devices and browsers
- Ensure minimal layout thrashing

## Future Enhancements

1. **Advanced Animations**: Micro-interactions and spring physics
2. **Gesture Support**: Touch and swipe interactions
3. **Reduced Motion**: Respect user accessibility preferences
4. **Custom Themes**: Extended provider customization options

This comprehensive system ensures consistent, accessible, and performant interactive states across the entire OpenConsole Dashboard while maintaining the strict duotone design philosophy.
