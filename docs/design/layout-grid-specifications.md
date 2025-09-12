# Layout Grid System Specifications
> **Phase 4.1 - Layout Architecture Foundation**  
> **Created:** September 12, 2025  
> **UI/UX Agent:** Grid system design specifications  
> **Status:** 🔄 In Progress

## CSS Grid Architecture Specification

### **Three-Zone Layout Design**

```css
/* Primary Layout Grid Architecture */
.layout-container {
  display: grid;
  min-height: 100vh;
  grid-template-rows: var(--header-height) 1fr;
  grid-template-columns: var(--sidebar-width) 1fr;
  grid-template-areas: 
    "sidebar header"
    "sidebar main";
}

/* Grid Zone Assignments */
.layout-header {
  grid-area: header;
  position: sticky;
  top: 0;
  z-index: var(--z-header);
}

.layout-sidebar {
  grid-area: sidebar;
  position: sticky;
  top: 0;
  height: 100vh;
  z-index: var(--z-sidebar);
}

.layout-main {
  grid-area: main;
  overflow-y: auto;
  height: calc(100vh - var(--header-height));
  z-index: var(--z-content);
}
```

### **Responsive Grid Template Areas**

```css
/* Mobile Layout (320px - 768px) - Overlay Pattern */
@media (max-width: 768px) {
  .layout-container {
    grid-template-columns: 1fr;
    grid-template-areas: 
      "header"
      "main";
  }
  
  .layout-sidebar {
    position: fixed;
    top: var(--header-height);
    left: 0;
    width: var(--sidebar-width-mobile-overlay);
    height: calc(100vh - var(--header-height));
    transform: translateX(-100%);
    transition: transform 250ms ease-out;
    z-index: var(--z-sidebar-mobile);
  }
  
  .layout-sidebar.open {
    transform: translateX(0);
  }
}

/* Desktop Layout (769px+) - Push Content Pattern */
@media (min-width: 769px) {
  .layout-container {
    grid-template-columns: var(--sidebar-width) 1fr;
    grid-template-areas: 
      "sidebar header"
      "sidebar main";
  }
  
  .layout-sidebar {
    position: sticky;
    transform: none;
    transition: width 250ms ease-out;
  }
}
```

### **Z-Index Layering System**

```css
/* Professional Z-Index Architecture */
:root {
  --z-base: 0;
  --z-content: 1;
  --z-sidebar: 10;
  --z-header: 20;
  --z-sidebar-mobile: 30;
  --z-modal-backdrop: 40;
  --z-modal: 50;
  --z-tooltip: 60;
  --z-toast: 70;
}
```

### **Dynamic CSS Custom Properties**

```css
/* Responsive Sidebar Width Variables */
:root {
  /* Mobile Overlay */
  --sidebar-width-mobile-overlay: 280px;
  
  /* Desktop States */
  --sidebar-width-collapsed: 60px;
  --sidebar-width-expanded: 280px;
  
  /* Dynamic Width (controlled by state) */
  --sidebar-width: var(--sidebar-width-expanded);
  
  /* Header Height */
  --header-height: 64px;
  
  /* Content Spacing */
  --content-padding-mobile: 16px;
  --content-padding-tablet: 20px;
  --content-padding-desktop: 24px;
  --content-padding: var(--content-padding-desktop);
}

/* Responsive Adjustments */
@media (max-width: 480px) {
  :root {
    --content-padding: var(--content-padding-mobile);
  }
}

@media (min-width: 481px) and (max-width: 768px) {
  :root {
    --content-padding: var(--content-padding-tablet);
  }
}
```

## Responsive Breakpoint Strategy

### **Mobile-First Breakpoint System**

```css
/* Modern 2024-2025 Responsive Breakpoints */
:root {
  --breakpoint-xs: 320px;   /* Small mobile */
  --breakpoint-sm: 480px;   /* Large mobile */
  --breakpoint-md: 768px;   /* Tablet */
  --breakpoint-lg: 1024px;  /* Desktop */
  --breakpoint-xl: 1280px;  /* Large desktop */
  --breakpoint-2xl: 1440px; /* Extra large */
}

/* Media Query Specifications */
@media (min-width: 320px) { /* Mobile base */ }
@media (min-width: 481px) { /* Large mobile */ }
@media (min-width: 769px) { /* Desktop push-content */ }
@media (min-width: 1024px) { /* Large desktop optimization */ }
@media (min-width: 1280px) { /* Extra large spacing */ }
```

### **Container Behavior Specifications**

```css
/* Container Max-Width System */
.container-responsive {
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--content-padding);
}

@media (min-width: 1024px) {
  .container-responsive {
    max-width: calc(100vw - var(--sidebar-width) - 48px);
  }
}

@media (min-width: 1440px) {
  .container-responsive {
    max-width: 1200px;
  }
}
```

## Grid Animation Specifications

### **Smooth Transitions**

```css
/* Hardware-Accelerated Grid Transitions */
.layout-container {
  transition: grid-template-columns 250ms ease-out;
  will-change: grid-template-columns;
}

.layout-sidebar {
  transition: 
    width 250ms ease-out,
    transform 250ms ease-out;
  will-change: width, transform;
}

.layout-main {
  transition: margin-left 250ms ease-out;
  will-change: margin-left;
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  .layout-container,
  .layout-sidebar,
  .layout-main {
    transition: none;
  }
}
```

---

**✅ CSS Grid Architecture Specification Complete**
- Three-zone layout design with proper grid areas
- Responsive grid template switching
- Professional z-index layering system
- Dynamic CSS custom properties for state management

## Responsive Container Design System

### **Mobile-First Container Architecture**

```css
/* Base Container System */
.page-container {
  width: 100%;
  min-height: calc(100vh - var(--header-height));
  padding: var(--content-padding);
  overflow-y: auto;
}

/* Mobile Container (320px - 480px) */
@media (min-width: 320px) {
  .page-container {
    padding: 16px;
    max-width: 100%;
  }
  
  .content-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .card-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

/* Large Mobile Container (481px - 768px) */
@media (min-width: 481px) {
  .page-container {
    padding: 20px;
  }
  
  .content-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
  }
  
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
  }
}
```

### **Tablet Transition Behavior (481px - 768px)**

```css
/* Tablet Container Specifications */
@media (min-width: 481px) and (max-width: 768px) {
  .page-container {
    padding: 20px;
    max-width: calc(100vw - 40px);
  }
  
  /* Hybrid Layout - Still Overlay Sidebar */
  .layout-container {
    grid-template-columns: 1fr;
    grid-template-areas: 
      "header"
      "main";
  }
  
  /* Enhanced Touch Targets */
  .interactive-element {
    min-height: 44px;
    min-width: 44px;
    padding: 12px 16px;
  }
  
  /* Improved Spacing */
  .section-spacing {
    margin-bottom: 32px;
  }
  
  .element-spacing {
    margin-bottom: 20px;
  }
}
```

### **Desktop Push-Content Layout (769px+)**

```css
/* Desktop Container System */
@media (min-width: 769px) {
  .page-container {
    padding: 24px;
    max-width: calc(100vw - var(--sidebar-width) - 48px);
    margin-left: 0;
  }
  
  /* Multi-Column Grid System */
  .content-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  
  .content-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  
  .content-grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
  
  /* Dashboard Card Layouts */
  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 24px;
  }
  
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
}
```

### **Large Desktop Optimization (1024px+)**

```css
/* Large Desktop Container Enhancements */
@media (min-width: 1024px) {
  .page-container {
    padding: 32px;
    max-width: calc(100vw - var(--sidebar-width) - 64px);
  }
  
  /* Enhanced Grid Systems */
  .content-grid-large {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 32px;
  }
  
  .dashboard-grid-large {
    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
    gap: 28px;
  }
  
  /* Optimal Reading Width */
  .content-readable {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  /* Enhanced Spacing */
  .section-spacing {
    margin-bottom: 48px;
  }
}

/* Extra Large Desktop (1280px+) */
@media (min-width: 1280px) {
  .page-container {
    padding: 40px;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .content-grid-xl {
    grid-template-columns: repeat(5, 1fr);
    gap: 32px;
  }
}
```

### **Dynamic Container Width Calculations**

```css
/* Container Width Management */
.dynamic-container {
  width: 100%;
  transition: max-width 250ms ease-out;
}

/* Sidebar State Aware Containers */
.sidebar-expanded .dynamic-container {
  max-width: calc(100vw - 280px - 48px);
}

.sidebar-collapsed .dynamic-container {
  max-width: calc(100vw - 60px - 48px);
}

/* Mobile Override */
@media (max-width: 768px) {
  .dynamic-container {
    max-width: calc(100vw - 32px) !important;
  }
}
```

## Content Area Specifications

### **Scrollable Content Area Design**

```css
/* Content Area Architecture */
.content-scrollable {
  height: calc(100vh - var(--header-height));
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--geist-gray-300) transparent;
}

/* Custom Scrollbar Styling */
.content-scrollable::-webkit-scrollbar {
  width: 6px;
}

.content-scrollable::-webkit-scrollbar-track {
  background: transparent;
}

.content-scrollable::-webkit-scrollbar-thumb {
  background: var(--geist-gray-300);
  border-radius: 3px;
}

.content-scrollable::-webkit-scrollbar-thumb:hover {
  background: var(--geist-gray-400);
}
```

### **Dynamic Content Width Calculations**

```css
/* Content Width Management System */
.content-adaptive {
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--content-padding);
  box-sizing: border-box;
}

/* Desktop Content Width */
@media (min-width: 769px) {
  .content-adaptive {
    width: calc(100vw - var(--sidebar-width));
    max-width: none;
  }
  
  .content-adaptive.centered {
    max-width: 1200px;
    margin: 0 auto;
  }
}

/* Content Padding System */
:root {
  --content-padding-xs: 12px;
  --content-padding-sm: 16px;
  --content-padding-md: 20px;
  --content-padding-lg: 24px;
  --content-padding-xl: 32px;
  --content-padding-2xl: 40px;
}

/* Responsive Content Padding */
@media (min-width: 320px) {
  .content-adaptive { padding: 0 var(--content-padding-sm); }
}

@media (min-width: 481px) {
  .content-adaptive { padding: 0 var(--content-padding-md); }
}

@media (min-width: 769px) {
  .content-adaptive { padding: 0 var(--content-padding-lg); }
}

@media (min-width: 1024px) {
  .content-adaptive { padding: 0 var(--content-padding-xl); }
}

@media (min-width: 1280px) {
  .content-adaptive { padding: 0 var(--content-padding-2xl); }
}
```

### **Responsive Spacing System**

```css
/* Professional Spacing Architecture */
.spacing-stack-xs > * + * { margin-top: 8px; }
.spacing-stack-sm > * + * { margin-top: 12px; }
.spacing-stack-md > * + * { margin-top: 16px; }
.spacing-stack-lg > * + * { margin-top: 24px; }
.spacing-stack-xl > * + * { margin-top: 32px; }
.spacing-stack-2xl > * + * { margin-top: 48px; }

/* Section Spacing */
.section-gap {
  margin-bottom: var(--section-gap);
}

:root {
  --section-gap: 32px;
}

@media (min-width: 769px) {
  :root {
    --section-gap: 48px;
  }
}

@media (min-width: 1024px) {
  :root {
    --section-gap: 64px;
  }
}
```

---

**✅ Responsive Container Design Complete**
- Mobile-first container architecture (320px base)
- Tablet transition behavior (481px-768px overlay)
- Desktop push-content layout (769px+ grid)
- Large desktop optimization (1024px+ enhanced spacing)
- Dynamic width calculations and content adaptation

## Advanced Content Area Specifications

### **Sidebar State-Aware Content Adjustment**

```css
/* Content Area State Management */
.content-area {
  transition: all 250ms ease-out;
  will-change: width, margin-left, padding;
}

/* Sidebar State Classes */
.sidebar-expanded .content-area {
  width: calc(100vw - 280px);
  margin-left: 0;
}

.sidebar-collapsed .content-area {
  width: calc(100vw - 60px);
  margin-left: 0;
}

.sidebar-hidden .content-area {
  width: 100vw;
  margin-left: 0;
}

/* Mobile Override - Always Full Width */
@media (max-width: 768px) {
  .content-area {
    width: 100vw !important;
    margin-left: 0 !important;
  }
}
```

### **Dynamic Content Layout Patterns**

```css
/* Dashboard Content Layouts */
.dashboard-layout {
  display: grid;
  gap: var(--content-gap);
  padding: var(--content-padding);
}

/* Hero Section Layout */
.hero-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-bottom: var(--section-gap);
}

@media (min-width: 769px) {
  .hero-section {
    grid-template-columns: 2fr 1fr;
    gap: 24px;
  }
}

/* Metrics Grid Layout */
.metrics-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: var(--section-gap);
}

@media (min-width: 769px) {
  .metrics-layout {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
}

/* Content + Sidebar Layout */
.content-sidebar-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 1024px) {
  .content-sidebar-layout {
    grid-template-columns: 2fr 1fr;
    gap: 32px;
  }
}
```

### **Responsive Spacing Management**

```css
/* Dynamic Spacing Variables */
:root {
  --content-gap: 16px;
  --section-gap: 24px;
  --element-gap: 12px;
  --component-gap: 8px;
}

/* Tablet Spacing */
@media (min-width: 481px) {
  :root {
    --content-gap: 20px;
    --section-gap: 32px;
    --element-gap: 16px;
    --component-gap: 12px;
  }
}

/* Desktop Spacing */
@media (min-width: 769px) {
  :root {
    --content-gap: 24px;
    --section-gap: 48px;
    --element-gap: 20px;
    --component-gap: 16px;
  }
}

/* Large Desktop Spacing */
@media (min-width: 1024px) {
  :root {
    --content-gap: 32px;
    --section-gap: 64px;
    --element-gap: 24px;
    --component-gap: 20px;
  }
}
```

### **Optimized Scrolling Experience**

```css
/* Enhanced Scrolling Behavior */
.scrollable-content {
  height: calc(100vh - var(--header-height));
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
  scroll-padding-top: 20px;
}

/* Scroll Snap for Section Navigation */
.scroll-snap-section {
  scroll-snap-type: y mandatory;
}

.scroll-snap-section > section {
  scroll-snap-align: start;
  scroll-snap-stop: normal;
}

/* Performance Optimizations */
.scrollable-content {
  contain: layout style paint;
  content-visibility: auto;
}

/* Mobile Touch Scrolling */
@media (max-width: 768px) {
  .scrollable-content {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}
```

### **Content Width Constraints**

```css
/* Reading Width Optimization */
.content-readable {
  max-width: 65ch; /* Optimal reading width */
  margin: 0 auto;
}

.content-prose {
  max-width: 75ch;
  margin: 0 auto;
  line-height: 1.6;
}

/* Dashboard Content Constraints */
.dashboard-content {
  max-width: none; /* Full width for data visualization */
}

.form-content {
  max-width: 600px;
  margin: 0 auto;
}

.table-content {
  width: 100%;
  overflow-x: auto;
}
```

### **Layout Transition Specifications**

```css
/* Smooth Layout Transitions */
.layout-transition {
  transition: 
    width 250ms ease-out,
    margin 250ms ease-out,
    padding 250ms ease-out,
    grid-template-columns 250ms ease-out;
  will-change: width, margin, padding, grid-template-columns;
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  .layout-transition {
    transition: none;
  }
}

/* Hardware Acceleration */
.gpu-accelerated {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}
```

## Implementation Guidelines for Frontend Agent

### **CSS Custom Properties Integration**

```typescript
// TypeScript Interface for Layout State
interface LayoutState {
  sidebarWidth: number;
  sidebarCollapsed: boolean;
  isMobile: boolean;
  contentPadding: number;
}

// CSS Custom Properties Management
const updateLayoutProperties = (state: LayoutState) => {
  document.documentElement.style.setProperty(
    '--sidebar-width', 
    `${state.sidebarWidth}px`
  );
  document.documentElement.style.setProperty(
    '--content-padding', 
    `${state.contentPadding}px`
  );
};
```

### **React Component Integration**

```tsx
// Layout Component Structure
const LayoutContainer = ({ children }: { children: React.ReactNode }) => {
  const { sidebarState, isMobile } = useLayoutState();
  
  return (
    <div 
      className="layout-container"
      data-sidebar-state={sidebarState}
      data-mobile={isMobile}
    >
      <header className="layout-header">
        {/* Header content */}
      </header>
      
      <aside className="layout-sidebar">
        {/* Sidebar content */}
      </aside>
      
      <main className="layout-main content-scrollable">
        <div className="content-adaptive">
          {children}
        </div>
      </main>
    </div>
  );
};
```

### **Responsive Utility Classes**

```css
/* Utility Classes for Frontend Implementation */
.hide-mobile { display: block; }
.show-mobile { display: none; }

@media (max-width: 768px) {
  .hide-mobile { display: none; }
  .show-mobile { display: block; }
}

.hide-desktop { display: none; }
.show-desktop { display: block; }

@media (min-width: 769px) {
  .hide-desktop { display: none; }
  .show-desktop { display: block; }
}

/* Spacing Utilities */
.gap-responsive {
  gap: var(--content-gap);
}

.padding-responsive {
  padding: var(--content-padding);
}

.margin-responsive {
  margin: var(--section-gap) 0;
}
```

---

**✅ Complete Phase 4.1 Design Specifications Ready**

### **Frontend Agent Implementation Checklist:**
- [ ] Implement CSS Grid layout structure in Layout.tsx
- [ ] Create responsive container system with CSS custom properties
- [ ] Add scrollable content area with proper overflow handling
- [ ] Implement dynamic width calculations based on sidebar state
- [ ] Add responsive spacing utilities and breakpoint management
- [ ] Test layout behavior across all specified breakpoints
- [ ] Validate smooth transitions and hardware acceleration

**All design specifications are complete and ready for Frontend Agent implementation.**