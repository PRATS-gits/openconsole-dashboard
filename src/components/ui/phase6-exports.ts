/**
 * Phase 6 Components Index - Dynamic Content & Provider Integration
 * Exports all Phase 6 provider-aware components and utilities
 */

// Phase 6b: Provider-Aware Content Patterns
export { ProviderContextBanner } from './provider-context-banner';
export { ProviderEmptyState } from './provider-empty-state';
export { ProviderTransitionLoader } from './provider-transition-loader';

// Phase 6c: Secondary Navigation System
export { ProviderBreadcrumb } from './provider-breadcrumb';
export { ProviderQuickActions } from './provider-quick-actions';

// Phase 6 Hooks and Utilities
export { useProviderResourceCounts, getResourceCount, calculateFilteredResourceCount } from '../../hooks/useResourceCounts';
export { useProviderTheme, useProviderCSSVariables } from '../../hooks/useProviderTheme';