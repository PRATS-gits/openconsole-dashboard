/**
 * Provider Theme Hook - Phase 6c Implementation
 * Subtle provider theme integration respecting Vercel Geist 90/10 strategy
 */

import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

// Provider theme configuration following Vercel Geist 90/10 neutral-accent strategy
const providerThemes = {
  aws: {
    accent: '#FF9900',
    bg: 'bg-orange-500/10',
    border: 'border-l-orange-500',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    icon: '🟠',
    hoverBg: 'hover:bg-orange-500/5',
    focusBorder: 'focus-visible:ring-orange-500'
  },
  gcp: {
    accent: '#4285F4', 
    bg: 'bg-blue-500/10',
    border: 'border-l-blue-500',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    icon: '🔵',
    hoverBg: 'hover:bg-blue-500/5',
    focusBorder: 'focus-visible:ring-blue-500'
  },
  azure: {
    accent: '#0078D4',
    bg: 'bg-sky-500/10', 
    border: 'border-l-sky-500',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200',
    icon: '🔷',
    hoverBg: 'hover:bg-sky-500/5',
    focusBorder: 'focus-visible:ring-sky-500'
  }
};

/**
 * Hook for provider-aware theming that respects Vercel Geist design system
 * Primary interface remains Geist neutral, provider colors used as subtle accents
 */
export const useProviderTheme = () => {
  const { provider } = useCloudProviderReadonly();
  
  const theme = providerThemes[provider];
  
  return {
    // Primary interface remains Geist neutral (90% of UI)
    background: 'bg-background',
    foreground: 'text-foreground',
    card: 'bg-card',
    cardForeground: 'text-card-foreground',
    muted: 'bg-muted',
    mutedForeground: 'text-muted-foreground',
    
    // Provider accent for specific highlights only (10% of UI)
    providerAccent: theme.accent,
    providerBg: theme.bg,
    providerBorder: theme.border,
    providerBadge: theme.badge,
    providerIcon: theme.icon,
    providerHover: theme.hoverBg,
    providerFocus: theme.focusBorder,
    
    // Utility functions
    getProviderClasses: (element: 'bg' | 'border' | 'badge' | 'hover' | 'focus') => {
      switch (element) {
        case 'bg': return theme.bg;
        case 'border': return theme.border;
        case 'badge': return theme.badge;
        case 'hover': return theme.hoverBg;
        case 'focus': return theme.focusBorder;
        default: return '';
      }
    }
  };
};

/**
 * CSS custom properties for provider theming
 * Allows dynamic CSS variable updates for provider-specific styling
 */
export const useProviderCSSVariables = () => {
  const { provider } = useCloudProviderReadonly();
  const theme = providerThemes[provider];
  
  return {
    '--provider-accent': theme.accent,
    '--provider-icon': `"${theme.icon}"`,
  } as React.CSSProperties;
};