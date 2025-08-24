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
export type ProviderTheme = "default" | "aws" | "gcp" | "azure";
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
export const providerThemes: Record<ProviderTheme, ProviderThemeConfig> = {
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
    name: "AWS Console",
    description: "Authentic AWS Console dark theme with orange accents",
    fontFamily: "'Inter', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'",
      lineHeight: 1.5,
      letterSpacing: "-0.011em",
    },
    colors: {
      primary: "#1C1C1C", // AWS dark background
      secondary: "#FF9900", // AWS orange
      background: "#1C1C1C",
      surface: "#2A2A2A", // Slightly lighter dark for cards
    },
    darkColors: {
      primary: "#FFFFFF", // White text on dark
      secondary: "#FF9900", // AWS orange
      background: "#1C1C1C", // AWS dark background
      surface: "#2A2A2A", // Card background
    },
  },
  gcp: {
    name: "Google Cloud Console",
    description: "Authentic Google Cloud Console with Material Design",
    fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, system-ui, sans-serif", // Google Sans not publicly available, use Roboto
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'kern', 'liga'",
      lineHeight: 1.5,
      letterSpacing: "-0.0075em",
    },
    colors: {
      primary: "#202124", // Google dark text
      secondary: "#4285F4", // Google Blue
      background: "#FFFFFF", // Clean white
      surface: "#FFFFFF", // Clean white cards
    },
    darkColors: {
      primary: "#E8EAED", // Light text on dark
      secondary: "#4285F4", // Google Blue
      background: "#202124", // Google dark
      surface: "#303134", // Card background
    },
  },
  azure: {
    name: "Microsoft Azure Portal",
    description: "Authentic Azure Portal with Fluent Design",
    fontFamily: "'Segoe UI Variable', 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    fontFeatures: {
      weights: [400, 500, 600],
      optimizations: "font-feature-settings: 'kern', 'liga', 'clig'",
      lineHeight: 1.4,
      letterSpacing: "-0.005em",
    },
    colors: {
      primary: "#323130", // Azure text color
      secondary: "#0078D4", // Azure Blue
      background: "#FFFFFF", // Clean white
      surface: "#FFFFFF", // Clean white cards
    },
    darkColors: {
      primary: "#FFFFFF", // White text on dark
      secondary: "#0078D4", // Azure Blue
      background: "#1E1E1E", // Azure dark
      surface: "#2D2D30", // Card background
    },
  },
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [providerTheme, setProviderTheme] = useState<ProviderTheme>("default");
  const [colorScheme, setColorScheme] = useState<ColorScheme>("neutral");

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
    
    // For dark themes (like AWS), we need to properly set foreground colors
    const textColor = mode === "dark" ? colors.primary : colors.primary;
    const bgColor = colors.background;
    
    // Update core Tailwind variables for proper theming
    root.style.setProperty('--foreground', textColor);
    root.style.setProperty('--background', bgColor);
    root.style.setProperty('--card', colors.surface);
    root.style.setProperty('--card-foreground', textColor);
    root.style.setProperty('--primary', colors.secondary); // Use secondary (accent) for primary actions
    root.style.setProperty('--primary-foreground', mode === "dark" ? bgColor : "#FFFFFF");
    root.style.setProperty('--secondary', colors.surface);
    root.style.setProperty('--secondary-foreground', textColor);
    root.style.setProperty('--muted', colors.surface);
    root.style.setProperty('--muted-foreground', colors.secondary);
    root.style.setProperty('--accent', colors.surface);
    root.style.setProperty('--accent-foreground', textColor);
    root.style.setProperty('--border', colors.secondary);
    root.style.setProperty('--input', colors.surface);
    root.style.setProperty('--ring', colors.secondary);
    
    // Apply body background for immediate visual feedback
    document.body.style.backgroundColor = bgColor;
    document.body.style.color = textColor;

  // Enhanced provider theme setter with auto-mode switching
  const setProviderThemeWithMode = (provider: ProviderTheme) => {
    setProviderTheme(provider);
    
    // Auto-switch to appropriate mode for each provider
    if (provider === "aws") {
      setTheme("dark"); // AWS console is primarily dark
    } else if (provider === "gcp" || provider === "azure") {
      setTheme("light"); // GCP and Azure are primarily light
    }
    // Default remains user's choice
  };
  // Load saved preferences and force theme application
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
    
    // Force apply current theme on load
    setTimeout(() => {
      applyDuotoneTheme(storedProvider || "default", storedTheme || "light");
    }, 100);
  }, []);

  // Persist theme changes to localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("providerTheme", providerTheme);
    localStorage.setItem("colorScheme", colorScheme);
  }, [theme, providerTheme, colorScheme]);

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
    
    // For dark themes (like AWS), we need to properly set foreground colors
    const textColor = mode === "dark" ? colors.primary : colors.primary;
    const bgColor = colors.background;
    
    // Update core Tailwind variables for proper theming
    root.style.setProperty('--foreground', textColor);
    root.style.setProperty('--background', bgColor);
    root.style.setProperty('--card', colors.surface);
    root.style.setProperty('--card-foreground', textColor);
    root.style.setProperty('--primary', colors.secondary); // Use secondary (accent) for primary actions
    root.style.setProperty('--primary-foreground', mode === "dark" ? bgColor : "#FFFFFF");
    root.style.setProperty('--secondary', colors.surface);
    root.style.setProperty('--secondary-foreground', textColor);
    root.style.setProperty('--muted', colors.surface);
    root.style.setProperty('--muted-foreground', colors.secondary);
    root.style.setProperty('--accent', colors.surface);
    root.style.setProperty('--accent-foreground', textColor);
    root.style.setProperty('--border', colors.secondary);
    root.style.setProperty('--input', colors.surface);
    root.style.setProperty('--ring', colors.secondary);
    
    // Apply body background for immediate visual feedback
    document.body.style.backgroundColor = bgColor;
    document.body.style.color = textColor;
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
      setProviderTheme: setProviderThemeWithMode, // Use enhanced version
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
