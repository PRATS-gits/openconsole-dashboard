/**
 * Enhanced Duotone Theme System - Phase 6 Implementation
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Vercel Geist-inspired duotone color system
 * - Strict two-color principle for all UI elements
 * - Provider-specific typography (Amazon Ember, Google Sans, Segoe UI/Aptos)
 * - Tweakcn-style seamless theme switching with 4 essential color schemes
 * - Hardware-accelerated theme transitions
 * - Professional enterprise-grade design consistency
 * - WCAG AA compliance maintained in duotone format
 * - Advanced lazy loading for theme assets
 * - Performance optimization with sub-200ms transitions
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { cloudProviders } from '@/data/cloud-providers';
import { themePerformanceMonitor } from './theme-performance';
import { themeAssetManager, registerCommonThemeAssets } from './theme-asset-manager';

// Font loading optimization
const fontLoadPromises: Map<string, Promise<void>> = new Map();

// Initialize common theme assets on module load
if (typeof window !== 'undefined') {
  registerCommonThemeAssets();
}

type Theme = "light" | "dark";
type ProviderTheme = "default" | "aws" | "gcp" | "azure";
type ColorScheme = "neutral" | "blue" | "semantic" | "provider"; // 4 Core Color Schemes

interface FontFeatures {
  weights: number[];
  optimizations: string;
  lineHeight: number;
  letterSpacing: string;
}

interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
}

interface ProviderThemeConfig {
  name: string;
  description: string;
  fontFamily: string;
  fontFeatures?: FontFeatures;
  colors: ThemeColors;
  darkColors: ThemeColors;
}

interface ThemeContextType {
  theme: Theme;
  providerTheme: ProviderTheme;
  colorScheme: ColorScheme;
  setTheme: (theme: Theme) => void;
  setProviderTheme: (provider: ProviderTheme) => void;
  setColorScheme: (scheme: ColorScheme) => void;
  toggleTheme: () => void;
  applyHardwareAcceleration: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  providerTheme: "default",
  colorScheme: "neutral",
  setTheme: () => {},
  setProviderTheme: () => {},
  setColorScheme: () => {},
  toggleTheme: () => {},
  applyHardwareAcceleration: () => {},
});

// Vercel Geist-Inspired Duotone Color System - Enterprise Professional
// Based on Vercel's 10-scale color system with strict duotone principles
const duotoneColorSchemes = {
  // Essential Color Scheme 1: Neutral Geist
  neutral: {
    light: {
      primary: "oklch(0.205 0 0)", // Background color 10 - Primary text
      secondary: "oklch(0.922 0 0)", // Background color 4 - Default border
    },
    dark: {
      primary: "oklch(0.985 0 0)", // Primary text in dark
      secondary: "oklch(0.371 0 0)", // Accent background in dark
    },
  },
  
  // Essential Color Scheme 2: Blue Accent
  blue: {
    light: {
      primary: "oklch(0.205 0 0)", // Primary text
      secondary: "oklch(0.646 0.222 264.376)", // Blue accent
    },
    dark: {
      primary: "oklch(0.985 0 0)", // Primary text
      secondary: "oklch(0.488 0.243 264.376)", // Blue accent dark
    },
  },
  
  // Essential Color Scheme 3: Success/Error States
  semantic: {
    light: {
      primary: "oklch(0.205 0 0)", // Primary text
      secondary: "oklch(0.577 0.245 27.325)", // Destructive red
    },
    dark: {
      primary: "oklch(0.985 0 0)", // Primary text
      secondary: "oklch(0.704 0.191 22.216)", // Destructive red dark
    },
  },
  
  // Essential Color Scheme 4: Provider Colors (contextual)
  provider: {
    light: {
      primary: "oklch(0.205 0 0)", // Always primary text
      secondary: "oklch(0.97 0 0)", // Muted background for provider contexts
    },
    dark: {
      primary: "oklch(0.985 0 0)", // Always primary text
      secondary: "oklch(0.269 0 0)", // Muted background dark
    },
  },
};

// Professional Cloud Provider Theme Configurations with Duotone Principles + Typography
const providerThemes: Record<ProviderTheme, ProviderThemeConfig> = {
  default: {
    name: "OpenConsole Duotone",
    description: "Vercel Geist-inspired professional duotone theme",
    fontFamily: "ui-sans-serif, system-ui, sans-serif", // System fallback
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'kern', 'liga'",
      lineHeight: 1.5,
      letterSpacing: "0",
    },
    colors: {
      primary: duotoneColorSchemes.neutral.light.primary,
      secondary: duotoneColorSchemes.neutral.light.secondary,
      background: "oklch(1 0 0)", // Background 1
      surface: "oklch(0.985 0 0)", // Background 2
    },
    darkColors: {
      primary: duotoneColorSchemes.neutral.dark.primary,
      secondary: duotoneColorSchemes.neutral.dark.secondary,
      background: "oklch(0.145 0 0)", // Dark background
      surface: "oklch(0.205 0 0)", // Dark surface
    },
  },
  aws: {
    name: "AWS Duotone",
    description: "Amazon-inspired duotone with optimized typography",
    fontFamily: "'AWS Ember', 'Inter', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'", // Inter font features
      lineHeight: 1.5,
      letterSpacing: "-0.011em", // AWS-like letter spacing
    },
    colors: {
      primary: duotoneColorSchemes.neutral.light.primary,
      secondary: "oklch(0.646 0.222 41.116)", // AWS Orange in OKLCH
      background: "oklch(1 0 0)",
      surface: "oklch(0.99 0.02 95)", // Warm white
    },
    darkColors: {
      primary: duotoneColorSchemes.neutral.dark.primary,
      secondary: "oklch(0.769 0.188 70.08)", // Muted orange
      background: "oklch(0.145 0 0)",
      surface: "oklch(0.21 0.006 56.043)", // Warm dark
    },
  },
  gcp: {
    name: "GCP Duotone",
    description: "Google Cloud-inspired duotone with Material Design typography",
    fontFamily: "'GCP Sans', 'Roboto', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'kern', 'liga'", // Roboto font features
      lineHeight: 1.5,
      letterSpacing: "-0.0075em", // Google Material Design letter spacing
    },
    colors: {
      primary: duotoneColorSchemes.neutral.light.primary,
      secondary: duotoneColorSchemes.blue.light.secondary, // GCP Blue
      background: "oklch(1 0 0)",
      surface: "oklch(0.985 0 0)", // Clean white
    },
    darkColors: {
      primary: duotoneColorSchemes.neutral.dark.primary,
      secondary: duotoneColorSchemes.blue.dark.secondary, // GCP Blue dark
      background: "oklch(0.145 0 0)",
      surface: "oklch(0.205 0 0)", // Clean dark
    },
  },
  azure: {
    name: "Azure Duotone", 
    description: "Microsoft Azure-inspired duotone with Fluent UI typography",
    fontFamily: "'Segoe UI Variable', 'Segoe UI', 'Aptos', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'kern', 'liga', 'clig'", // Segoe UI features
      lineHeight: 1.4,
      letterSpacing: "-0.005em", // Microsoft Fluent Design letter spacing
    },
    colors: {
      primary: duotoneColorSchemes.neutral.light.primary,
      secondary: "oklch(0.627 0.265 303.9)", // Azure Blue in OKLCH
      background: "oklch(1 0 0)",
      surface: "oklch(0.985 0.002 247.839)", // Fluent surface
    },
    darkColors: {
      primary: duotoneColorSchemes.neutral.dark.primary,
      secondary: "oklch(0.488 0.243 264.376)", // Azure Blue dark
      background: "oklch(0.147 0.004 49.25)", // Fluent dark
      surface: "oklch(0.216 0.006 56.043)", // Fluent dark surface
    },
  },
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [providerTheme, setProviderTheme] = useState<ProviderTheme>("default");
  const [colorScheme, setColorScheme] = useState<ColorScheme>("neutral");

  // Load saved preferences
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme;
    const storedProvider = localStorage.getItem("providerTheme") as ProviderTheme;
    const storedScheme = localStorage.getItem("colorScheme") as ColorScheme;
    
    if (storedTheme && ["light", "dark"].includes(storedTheme)) {
      setTheme(storedTheme);
    }
    if (storedProvider && ["default", "aws", "gcp", "azure"].includes(storedProvider)) {
      setProviderTheme(storedProvider);
    }
    if (storedScheme && ["neutral", "blue", "semantic", "provider"].includes(storedScheme)) {
      setColorScheme(storedScheme);
    }
  }, []);

  // Handle theme changes and apply duotone CSS custom properties with hardware acceleration
  useEffect(() => {
    // Apply theme class to document
    document.documentElement.classList.toggle("dark", theme === "dark");
    
    // Apply provider theme classes for duotone system
    document.documentElement.className = document.documentElement.className
      .replace(/provider-\w+/g, '');
    document.documentElement.classList.add(`provider-${providerTheme}`);
    
    // Apply duotone theme with Tweakcn-style optimization
    applyDuotoneTheme(providerTheme, theme);
  }, [theme, providerTheme]);

  // Apply Duotone Theme with Vercel Geist Principles and Provider Typography
  // ===== PERFORMANCE-OPTIMIZED THEME APPLICATION - PHASE 6 TASK 6 =====
  const applyDuotoneTheme = (provider: ProviderTheme, mode: Theme) => {
    if (typeof window === 'undefined') return;
    
    // Start performance monitoring
    themePerformanceMonitor.startThemeSwitchMonitoring(provider, mode, colorScheme);
    
    const themeConfig = providerThemes[provider];
    const colors = mode === "dark" ? themeConfig.darkColors : themeConfig.colors;
    const root = document.documentElement;
    
    // Performance Optimization: Batch DOM updates using requestAnimationFrame
    requestAnimationFrame(() => {
      // Performance: Add theme switching class to prevent interactions
      root.classList.add('theme-switching-active');
      
      // Batch CSS custom property updates for minimal repaints
      const cssUpdates = [
        // Core duotone colors - strict two-color system
        ['--duotone-primary', colors.primary],
        ['--duotone-secondary', colors.secondary],
        ['--duotone-background', colors.background],
        ['--duotone-surface', colors.surface],
        
        // Precomputed hover states for performance
        ['--duotone-primary-hover', `${colors.primary.replace(')', ' / 90%)')}`],
        ['--duotone-secondary-hover', `${colors.secondary.replace(')', ' / 80%)')}`],
        
        // Provider typography optimizations
        ['--font-family-provider', themeConfig.fontFamily],
        
        // Core Tailwind variables for duotone compliance (batched)
        ['--foreground', colors.primary],
        ['--background', colors.background],
        ['--card', colors.surface],
        ['--card-foreground', colors.primary],
        ['--primary', colors.primary],
        ['--primary-foreground', colors.background],
        ['--secondary', colors.surface],
        ['--secondary-foreground', colors.primary],
        ['--muted', colors.surface],
        ['--muted-foreground', colors.primary],
        ['--border', colors.secondary],
        ['--input', colors.surface],
        ['--ring', colors.secondary],
      ];
      
      // Apply font features if available
      if (themeConfig.fontFeatures) {
        const features = themeConfig.fontFeatures;
        cssUpdates.push(
          ['--font-features', features.optimizations || ''],
          ['--font-line-height', features.lineHeight?.toString() || '1.5'],
          ['--font-letter-spacing', features.letterSpacing || '0']
        );
      }
      
      // Batch apply all CSS custom properties
      cssUpdates.forEach(([property, value]) => {
        root.style.setProperty(property, value);
      });
      
      // Apply provider and mode classes for CSS targeting
      root.className = root.className
        .replace(/provider-\w+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      root.classList.add(`provider-${provider}`);
      
      // Apply optimized typography to body
      const bodyUpdates = {
        fontFamily: themeConfig.fontFamily,
        ...(themeConfig.fontFeatures && {
          fontFeatureSettings: themeConfig.fontFeatures.optimizations?.replace('font-feature-settings: ', '').replace(/['"]/g, '') || '',
          lineHeight: themeConfig.fontFeatures.lineHeight?.toString() || '1.5',
          letterSpacing: themeConfig.fontFeatures.letterSpacing || '0',
        }),
      };
      
      Object.assign(document.body.style, bodyUpdates);
      
      // Performance: Remove theme switching class after transition
      setTimeout(() => {
        root.classList.remove('theme-switching-active');
        root.classList.add('theme-switching-complete');
        
        // End performance monitoring
        themePerformanceMonitor.endThemeSwitchMonitoring();
        
        // Clean up after animation frame
        setTimeout(() => {
          root.classList.remove('theme-switching-complete');
        }, 50);
      }, 200); // Match CSS transition duration
    });
  };

  // Save preferences with performance optimization
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("providerTheme", providerTheme);
  }, [providerTheme]);

  useEffect(() => {
    localStorage.setItem("colorScheme", colorScheme);
  }, [colorScheme]);

  // ===== ADVANCED HARDWARE ACCELERATION - PHASE 6 TASK 6 =====
  const applyHardwareAcceleration = () => {
    const root = document.documentElement;
    
    // Performance: Batch class updates
    requestAnimationFrame(() => {
      // Apply color scheme classes efficiently
      const schemeClasses = ["scheme-neutral", "scheme-blue", "scheme-semantic", "scheme-provider"];
      schemeClasses.forEach(cls => root.classList.remove(cls));
      root.classList.add(`scheme-${colorScheme}`);
      
      // Add hardware acceleration for theme transitions
      root.classList.add("theme-transition", "theme-performance-boundary");
      
      // Clean up performance classes after transition
      setTimeout(() => {
        root.classList.remove("theme-transition");
        // Keep theme-performance-boundary for ongoing optimization
      }, 200);
    });
  };

  // Performance-optimized font preloading strategy with lazy loading
  const preloadProviderFonts = async (provider: ProviderTheme) => {
    if (typeof window === 'undefined') return;

    // Start performance monitoring
    performance.mark('font-preload-start');
    
    try {
      // Load provider-specific assets through the asset manager
      await themeAssetManager.loadProviderAssets(provider);
      
      // Traditional font preloading as fallback
      const fontMap = {
        aws: ['Inter:wght@300;400;500;600;700'],
        gcp: ['Roboto:wght@300;400;500;700'],
        azure: ['Segoe+UI:wght@300;400;500;600;700'],
        default: ['system-ui'],
      };
      
      const fontsToLoad = fontMap[provider];
      if (fontsToLoad && fontsToLoad[0] !== 'system-ui') {
        const fontPromises = fontsToLoad.map(font => {
          const fontUrl = `https://fonts.googleapis.com/css2?family=${font}&display=swap`;
          
          // Check if promise already exists
          if (fontLoadPromises.has(fontUrl)) {
            return fontLoadPromises.get(fontUrl)!;
          }
          
          // Create new font loading promise
          const promise = new Promise<void>((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'font';
            link.type = 'font/woff2';
            link.crossOrigin = 'anonymous';
            link.href = fontUrl;
            link.onload = () => resolve();
            link.onerror = () => reject(new Error(`Failed to preload font: ${fontUrl}`));
            
            // Only add if not already present
            if (!document.head.querySelector(`link[href="${fontUrl}"]`)) {
              document.head.appendChild(link);
            } else {
              resolve(); // Already loaded
            }
          });
          
          fontLoadPromises.set(fontUrl, promise);
          return promise;
        });
        
        await Promise.all(fontPromises);
      }
      
      // End performance monitoring
      performance.mark('font-preload-end');
      performance.measure('font-preload-duration', 'font-preload-start', 'font-preload-end');
      
    } catch (error) {
      console.warn('Font preloading failed:', error);
      performance.mark('font-preload-error');
    }
  };

  // Apply color scheme changes with performance optimization
  useEffect(() => {
    applyHardwareAcceleration();
    // Preload fonts for current provider
    preloadProviderFonts(providerTheme);
  }, [colorScheme, theme, providerTheme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      providerTheme, 
      colorScheme,
      setTheme, 
      setProviderTheme, 
      setColorScheme,
      toggleTheme,
      applyHardwareAcceleration
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export { providerThemes };
export type { ProviderTheme };
