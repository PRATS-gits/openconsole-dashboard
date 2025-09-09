/**
 * Enhanced Kibo UI Theme Switcher with Cloud Provider Themes - Phase 5 Improvements
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Professional light/dark theme switching (system mode removed)
 * - Cloud provider theme support with enhanced UI
 * - Smooth animations and transitions
 * - WCAG AA compliant professional theme cards
 */

'use client';

import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { Moon, Sun, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useTheme, providerThemes, type ProviderTheme } from '@/lib/theme';

const themes = [
  {
    key: 'light',
    icon: Sun,
    label: 'Light theme',
  },
  {
    key: 'dark',
    icon: Moon,
    label: 'Dark theme',
  },
];

export type ThemeSwitcherProps = {
  value?: 'light' | 'dark';
  onChange?: (theme: 'light' | 'dark') => void;
  defaultValue?: 'light' | 'dark';
  className?: string;
  showProviderThemes?: boolean;
};

export const ThemeSwitcher = ({
  value,
  onChange,
  defaultValue = 'light',
  className,
  showProviderThemes = true,
}: ThemeSwitcherProps) => {
  const { theme, providerTheme, setTheme, setProviderTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [localTheme, setLocalTheme] = useControllableState({
    defaultProp: defaultValue,
    prop: value || theme,
    onChange: onChange || setTheme,
  });

  const handleThemeClick = useCallback(
    (themeKey: 'light' | 'dark') => {
      setLocalTheme(themeKey);
      setTheme(themeKey);
    },
    [setLocalTheme, setTheme]
  );

  const handleProviderThemeClick = useCallback(
    (provider: ProviderTheme) => {
      setProviderTheme(provider);
    },
    [setProviderTheme]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn('flex items-center gap-1 p-1 rounded-lg bg-muted', className)}>
        {themes.map((themeItem) => (
          <div
            key={themeItem.key}
            className="flex h-8 w-8 items-center justify-center rounded opacity-50"
          >
            <themeItem.icon className="h-4 w-4" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('space-y-4 theme-transition', className)}>
      {/* Basic Theme Switcher */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Appearance Mode</label>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
          {themes.map((themeItem) => {
            const isActive = localTheme === themeItem.key;
            return (
              <motion.button
                key={themeItem.key}
                onClick={() => handleThemeClick(themeItem.key as 'light' | 'dark')}
                className={cn(
                  'relative flex h-8 w-8 items-center justify-center rounded transition-colors',
                  'hover:bg-background hover:text-foreground',
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                )}
                whileTap={{ scale: 0.95 }}
                title={themeItem.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="theme-indicator"
                    className="absolute inset-0 rounded bg-background shadow-sm"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
                <themeItem.icon className="relative z-10 h-4 w-4" />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Cloud Provider Themes */}
      {showProviderThemes && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Cloud className="h-4 w-4" />
            Cloud Provider Theme
          </label>
          <div className="grid grid-cols-2 gap-2">
            {/* Default Theme */}
            <motion.button
              onClick={() => handleProviderThemeClick('default')}
              className={cn(
                'flex flex-col items-center gap-2 p-3 rounded-lg border transition-all theme-transition',
                'hover:shadow-md hover:scale-[1.02]',
                providerTheme === 'default' 
                  ? 'border-primary bg-primary/5 shadow-sm' 
                  : 'border-border hover:border-muted-foreground/50'
              )}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 rounded border bg-gradient-to-r from-slate-500 to-slate-600" />
              <div className="text-xs font-medium text-center">
                <div>Default</div>
                <div className="text-muted-foreground">OpenConsole</div>
              </div>
            </motion.button>

            {/* AWS Theme */}
            <motion.button
              onClick={() => handleProviderThemeClick('aws')}
              className={cn(
                'flex flex-col items-center gap-2 p-3 rounded-lg border transition-all theme-transition',
                'hover:shadow-md hover:scale-[1.02]',
                providerTheme === 'aws' 
                  ? 'border-primary bg-primary/5 shadow-sm' 
                  : 'border-border hover:border-muted-foreground/50'
              )}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 rounded border bg-gradient-to-r from-orange-500 to-yellow-500" />
              <div className="text-xs font-medium text-center">
                <div>AWS</div>
                <div className="text-muted-foreground">Amazon</div>
              </div>
            </motion.button>

            {/* GCP Theme */}
            <motion.button
              onClick={() => handleProviderThemeClick('gcp')}
              className={cn(
                'flex flex-col items-center gap-2 p-3 rounded-lg border transition-all theme-transition',
                'hover:shadow-md hover:scale-[1.02]',
                providerTheme === 'gcp' 
                  ? 'border-primary bg-primary/5 shadow-sm' 
                  : 'border-border hover:border-muted-foreground/50'
              )}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 rounded border bg-gradient-to-r from-blue-500 to-cyan-500" />
              <div className="text-xs font-medium text-center">
                <div>GCP</div>
                <div className="text-muted-foreground">Google</div>
              </div>
            </motion.button>

            {/* Azure Theme */}
            <motion.button
              onClick={() => handleProviderThemeClick('azure')}
              className={cn(
                'flex flex-col items-center gap-2 p-3 rounded-lg border transition-all theme-transition',
                'hover:shadow-md hover:scale-[1.02]',
                providerTheme === 'azure' 
                  ? 'border-primary bg-primary/5 shadow-sm' 
                  : 'border-border hover:border-muted-foreground/50'
              )}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 rounded border bg-gradient-to-r from-blue-600 to-cyan-400" />
              <div className="text-xs font-medium text-center">
                <div>Azure</div>
                <div className="text-muted-foreground">Microsoft</div>
              </div>
            </motion.button>
          </div>
          
          {/* Current Theme Display */}
          <div className="text-xs text-muted-foreground text-center pt-2 border-t">
            Active: {providerThemes[providerTheme].name} • {localTheme === 'light' ? 'Light' : 'Dark'} Mode
          </div>
        </div>
      )}
    </div>
  );
};
