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
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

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
  const applyDuotoneTheme = (provider: ProviderTheme, mode: Theme) => {
    const themeConfig = providerThemes[provider];
    const colors = mode === "dark" ? themeConfig.darkColors : themeConfig.colors;
    const root = document.documentElement;
    
    // Apply duotone colors - strict two-color system
    root.style.setProperty('--duotone-primary', colors.primary);
    root.style.setProperty('--duotone-secondary', colors.secondary);
    root.style.setProperty('--duotone-background', colors.background);
    root.style.setProperty('--duotone-surface', colors.surface);
    
    // Apply provider-specific typography with font features
    root.style.setProperty('--font-family-provider', themeConfig.fontFamily);
    
    // Apply font features if available (for advanced typography)
    if (themeConfig.fontFeatures) {
      const features = themeConfig.fontFeatures;
      root.style.setProperty('--font-features', features.optimizations || '');
      root.style.setProperty('--font-line-height', features.lineHeight?.toString() || '1.5');
      root.style.setProperty('--font-letter-spacing', features.letterSpacing || '0');
    }
    
    // Apply provider-specific font to body for immediate effect
    document.body.style.fontFamily = themeConfig.fontFamily;
    if (themeConfig.fontFeatures) {
      document.body.style.fontFeatureSettings = themeConfig.fontFeatures.optimizations?.replace('font-feature-settings: ', '').replace(/['"]/g, '') || '';
      document.body.style.lineHeight = themeConfig.fontFeatures.lineHeight?.toString() || '1.5';
      document.body.style.letterSpacing = themeConfig.fontFeatures.letterSpacing || '0';
    }
    
    // Update core Tailwind variables for duotone compliance
    root.style.setProperty('--foreground', colors.primary);
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--card', colors.surface);
    root.style.setProperty('--card-foreground', colors.primary);
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', colors.background);
    root.style.setProperty('--secondary', colors.surface);
    root.style.setProperty('--secondary-foreground', colors.primary);
    root.style.setProperty('--muted', colors.surface);
    root.style.setProperty('--muted-foreground', colors.secondary);
    root.style.setProperty('--accent', colors.surface);
    root.style.setProperty('--accent-foreground', colors.primary);
    root.style.setProperty('--border', colors.secondary);
    root.style.setProperty('--input', colors.secondary);
    root.style.setProperty('--ring', colors.secondary);
    
    // Duotone hover states - slightly adjust opacity for depth
    const hoverPrimary = colors.primary.replace(')', ' / 90%)');
    const hoverSecondary = colors.secondary.replace(')', ' / 80%)');
    root.style.setProperty('--duotone-primary-hover', hoverPrimary);
    root.style.setProperty('--duotone-secondary-hover', hoverSecondary);
  };

  // Save preferences
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("providerTheme", providerTheme);
  }, [providerTheme]);

  useEffect(() => {
    localStorage.setItem("colorScheme", colorScheme);
  }, [colorScheme]);

  // Hardware acceleration function for smooth theme transitions
  const applyHardwareAcceleration = () => {
    const root = document.documentElement;
    
    // Apply color scheme classes
    root.classList.remove("scheme-neutral", "scheme-blue", "scheme-semantic", "scheme-provider");
    root.classList.add(`scheme-${colorScheme}`);
    
    // Add hardware acceleration classes
    root.classList.add("theme-transition");
    
    // Remove hardware acceleration class after transition
    setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 200);
  };

  // Apply color scheme changes
  useEffect(() => {
    applyHardwareAcceleration();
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
