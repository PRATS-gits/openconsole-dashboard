/**
 * Duotone Icon System - Phase 6 Task 2 Implementation
 * OpenConsole Dashboard - Vercel Geist-Inspired Duotone Icons
 * 
 * Features:
 * - Strict two-color maximum per icon state
 * - Hardware-accelerated transitions
 * - OKLCH color space compliance
 * - Provider-specific icon theming
 * - Accessibility-optimized contrast ratios
 * - Performance-optimized rendering
 */

import React from 'react';
import { cn } from '@/lib/utils';
import type { LucideProps } from 'lucide-react';

interface DuotoneIconProps extends Omit<LucideProps, 'color' | 'fill'> {
  variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'success';
  duotoneStyle?: 'subtle' | 'bold' | 'contrast';
  provider?: 'default' | 'aws' | 'gcp' | 'azure';
}

// Duotone Icon Wrapper Component
export const DuotoneIcon: React.FC<DuotoneIconProps & { children: React.ReactNode }> = ({
  children,
  variant = 'primary',
  duotoneStyle = 'subtle',
  provider = 'default',
  className,
  size,
  ...props
}) => {
  const duotoneClasses = cn(
    'duotone-icon',
    `duotone-${variant}`,
    `duotone-style-${duotoneStyle}`,
    `duotone-provider-${provider}`,
    'transition-all duration-200 ease-out',
    className
  );

  return (
    <div className={duotoneClasses} style={{ width: size, height: size }}>
      {children}
    </div>
  );
};

// Core Duotone Icons - Two-color SVG implementations
export const DuotoneCloudIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Background shape - Secondary color */}
      <path
        d="M18.5 12.5C20.4 12.5 22 10.9 22 9C22 7.1 20.4 5.5 18.5 5.5C18.2 5.5 17.9 5.6 17.6 5.6C16.6 3.5 14.5 2 12 2C8.7 2 6 4.7 6 8C6 8.1 6 8.2 6 8.3C4.3 8.8 3 10.3 3 12C3 14.2 4.8 16 7 16H18.5Z"
        fill="var(--duotone-secondary)"
        fillOpacity="0.6"
        className="duotone-background"
      />
      {/* Foreground details - Primary color */}
      <path
        d="M7 14C6.4 14 6 13.6 6 13C6 12.4 6.4 12 7 12C7.6 12 8 12.4 8 13C8 13.6 7.6 14 7 14ZM12 14C11.4 14 11 13.6 11 13C11 12.4 11.4 12 12 12C12.6 12 13 12.4 13 13C13 13.6 12.6 14 12 14ZM17 14C16.4 14 16 13.6 16 13C16 12.4 16.4 12 17 12C17.6 12 18 12.4 18 13C18 13.6 17.6 14 17 14Z"
        fill="var(--duotone-primary)"
        className="duotone-foreground"
      />
    </svg>
  </DuotoneIcon>
);

export const DuotoneActivityIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Background area - Secondary color */}
      <rect
        x="2"
        y="10"
        width="20"
        height="4"
        rx="2"
        fill="var(--duotone-secondary)"
        fillOpacity="0.4"
        className="duotone-background"
      />
      {/* Activity line - Primary color */}
      <path
        d="M3 12H6L8 6L11 18L13 12H16L18 8L21 12"
        stroke="var(--duotone-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="duotone-foreground"
      />
    </svg>
  </DuotoneIcon>
);

export const DuotoneUsersIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Background users - Secondary color */}
      <circle
        cx="9"
        cy="7"
        r="4"
        fill="var(--duotone-secondary)"
        fillOpacity="0.5"
        className="duotone-background"
      />
      <circle
        cx="15"
        cy="7"
        r="3"
        fill="var(--duotone-secondary)"
        fillOpacity="0.3"
        className="duotone-background"
      />
      {/* Foreground user - Primary color */}
      <circle
        cx="9"
        cy="7"
        r="2"
        fill="var(--duotone-primary)"
        className="duotone-foreground"
      />
      <path
        d="M2 21C2 17.1 5.1 14 9 14C12.9 14 16 17.1 16 21"
        stroke="var(--duotone-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="duotone-foreground"
      />
    </svg>
  </DuotoneIcon>
);

export const DuotoneShieldIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Shield background - Secondary color */}
      <path
        d="M12 2L4 5V11C4 16.55 7.84 21.74 12 23C16.16 21.74 20 16.55 20 11V5L12 2Z"
        fill="var(--duotone-secondary)"
        fillOpacity="0.4"
        className="duotone-background"
      />
      {/* Shield check - Primary color */}
      <path
        d="M9 12L11 14L15 10"
        stroke="var(--duotone-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="duotone-foreground"
      />
    </svg>
  </DuotoneIcon>
);

export const DuotoneBarChartIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Background bars - Secondary color */}
      <rect x="3" y="12" width="4" height="9" rx="1" fill="var(--duotone-secondary)" fillOpacity="0.4" />
      <rect x="10" y="8" width="4" height="13" rx="1" fill="var(--duotone-secondary)" fillOpacity="0.4" />
      <rect x="17" y="14" width="4" height="7" rx="1" fill="var(--duotone-secondary)" fillOpacity="0.4" />
      {/* Foreground bars - Primary color */}
      <rect x="3" y="16" width="4" height="5" rx="1" fill="var(--duotone-primary)" />
      <rect x="10" y="12" width="4" height="9" rx="1" fill="var(--duotone-primary)" />
      <rect x="17" y="18" width="4" height="3" rx="1" fill="var(--duotone-primary)" />
    </svg>
  </DuotoneIcon>
);

export const DuotoneSettingsIcon: React.FC<DuotoneIconProps> = ({
  size = 24,
  variant = 'primary',
  duotoneStyle = 'subtle',
  className,
  ...props
}) => (
  <DuotoneIcon variant={variant} duotoneStyle={duotoneStyle} className={className} {...props}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="duotone-svg"
    >
      {/* Gear background - Secondary color */}
      <path
        d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
        fill="var(--duotone-secondary)"
        fillOpacity="0.3"
        className="duotone-background"
      />
      {/* Center circle - Primary color */}
      <circle
        cx="12"
        cy="12"
        r="3"
        fill="var(--duotone-primary)"
        className="duotone-foreground"
      />
    </svg>
  </DuotoneIcon>
);

// Icon mapping system for easy migration from Lucide
export const DuotoneIconMap = {
  Cloud: DuotoneCloudIcon,
  Activity: DuotoneActivityIcon,
  Users: DuotoneUsersIcon,
  Shield: DuotoneShieldIcon,
  BarChart3: DuotoneBarChartIcon,
  Settings: DuotoneSettingsIcon,
  Settings2: DuotoneSettingsIcon,
} as const;

// Duotone Icon Renderer for dynamic icon rendering
export const renderDuotoneIcon = (
  iconName: keyof typeof DuotoneIconMap,
  props: DuotoneIconProps = {}
) => {
  const IconComponent = DuotoneIconMap[iconName];
  return IconComponent ? <IconComponent {...props} /> : null;
};

export default DuotoneIconMap;
