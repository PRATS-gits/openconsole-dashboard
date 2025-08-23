/**
 * Enhanced Theme System with Cloud Provider Themes - Phase 5 Improvements
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Professional light/dark themes (system mode removed)
 * - Cloud provider-specific themes (AWS, GCP, Azure)
 * - Smooth theme transitions with CSS custom properties
 * - WCAG AA compliant color palettes
 * - Enterprise-grade theme consistency
 * - Theme persistence and real-time switching
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
type ProviderTheme = "default" | "aws" | "gcp" | "azure";

interface ThemeContextType {
  theme: Theme;
  providerTheme: ProviderTheme;
  setTheme: (theme: Theme) => void;
  setProviderTheme: (provider: ProviderTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  providerTheme: "default",
  setTheme: () => {},
  setProviderTheme: () => {},
  toggleTheme: () => {},
});

// Professional Cloud Provider Theme Configurations - WCAG AA Compliant
const providerThemes = {
  default: {
    name: "OpenConsole Default",
    description: "Professional neutral theme for enterprise use",
    colors: {
      primary: "#0F172A", // Professional dark slate
      secondary: "#64748B", // Neutral gray
      accent: "#3B82F6", // Professional blue
      background: "#FFFFFF",
      surface: "#F8FAFC", // Subtle off-white
      text: "#0F172A", // High contrast dark
      muted: "#64748B",
      border: "#E2E8F0",
    },
    darkColors: {
      primary: "#F8FAFC", // Professional light
      secondary: "#94A3B8", // Muted light gray
      accent: "#60A5FA", // Accessible blue
      background: "#0F172A", // Professional dark
      surface: "#1E293B", // Elevated dark surface
      text: "#F8FAFC", // High contrast light
      muted: "#64748B",
      border: "#334155",
    },
  },
  aws: {
    name: "AWS Theme",
    description: "Amazon Web Services professional theme",
    colors: {
      primary: "#FF9900", // AWS Orange
      secondary: "#232F3E", // AWS Dark Blue
      accent: "#146EB4", // AWS Light Blue
      background: "#FFFFFF",
      surface: "#F8F9FA", // Professional light surface
      text: "#232F3E", // AWS dark text
      muted: "#6B7280",
      border: "#D1D5DB",
    },
    darkColors: {
      primary: "#FFB84D", // Muted AWS orange for dark mode
      secondary: "#4B5D76", // Lightened AWS blue
      accent: "#42B4FF", // AWS blue accent
      background: "#131920", // AWS Dark Background
      surface: "#1F2A33", // AWS elevated surface
      text: "#F9FAFB", // Professional light text
      muted: "#9CA3AF",
      border: "#374151",
    },
  },
  gcp: {
    name: "GCP Theme", 
    description: "Google Cloud Platform professional theme",
    colors: {
      primary: "#4285F4", // GCP Blue
      secondary: "#34A853", // GCP Green
      accent: "#EA4335", // GCP Red
      background: "#FFFFFF",
      surface: "#F8F9FA", // Google white surface
      text: "#202124", // Google dark text
      muted: "#5F6368",
      border: "#DADCE0",
    },
    darkColors: {
      primary: "#8AB4F8", // Muted GCP blue
      secondary: "#81C995", // Muted GCP green
      accent: "#F28B82", // Muted GCP red
      background: "#1F1F1F", // Professional dark
      surface: "#2D2D2D", // Google dark surface
      text: "#E8EAED", // Google light text
      muted: "#9AA0A6",
      border: "#5F6368",
    },
  },
  azure: {
    name: "Azure Theme",
    description: "Microsoft Azure professional theme with Fluent Design",
    colors: {
      primary: "#0078D4", // Azure Blue
      secondary: "#106EBE", // Azure Dark Blue
      accent: "#0099BC", // Azure Cyan
      background: "#FFFFFF",
      surface: "#F3F2F1", // Fluent surface
      text: "#323130", // Fluent text
      muted: "#605E5C",
      border: "#EDEBE9",
    },
    darkColors: {
      primary: "#4FC3F7", // Accessible Azure blue
      secondary: "#29B6F6", // Lightened Azure blue
      accent: "#26C6DA", // Accessible cyan
      background: "#1B1A19", // Fluent dark
      surface: "#292827", // Fluent dark surface
      text: "#FFFFFF", // High contrast white
      muted: "#A19F9D",
      border: "#484644",
    },
  },
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [providerTheme, setProviderTheme] = useState<ProviderTheme>("default");

  // Load saved preferences
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme;
    const storedProvider = localStorage.getItem("providerTheme") as ProviderTheme;
    
    if (storedTheme && ["light", "dark"].includes(storedTheme)) {
      setTheme(storedTheme);
    }
    if (storedProvider && ["default", "aws", "gcp", "azure"].includes(storedProvider)) {
      setProviderTheme(storedProvider);
    }
  }, []);

  // Handle theme changes and apply CSS custom properties
  useEffect(() => {
    // Apply theme class to document
    document.documentElement.classList.toggle("dark", theme === "dark");
    
    // Apply provider theme classes
    document.documentElement.className = document.documentElement.className
      .replace(/provider-\w+/g, '');
    document.documentElement.classList.add(`provider-${providerTheme}`);
    
    // Apply provider-specific CSS custom properties
    applyProviderTheme(providerTheme, theme);
  }, [theme, providerTheme]);

  // Apply provider theme CSS custom properties with enhanced professional colors
  const applyProviderTheme = (provider: ProviderTheme, mode: Theme) => {
    const themeConfig = providerThemes[provider];
    const colors = mode === "dark" ? themeConfig.darkColors : themeConfig.colors;
    const root = document.documentElement;
    
    // Apply provider-specific colors as CSS custom properties
    root.style.setProperty('--provider-primary', colors.primary);
    root.style.setProperty('--provider-secondary', colors.secondary);
    root.style.setProperty('--provider-accent', colors.accent);
    root.style.setProperty('--provider-background', colors.background);
    root.style.setProperty('--provider-surface', colors.surface);
    root.style.setProperty('--provider-text', colors.text);
    root.style.setProperty('--provider-muted', colors.muted);
    root.style.setProperty('--provider-border', colors.border);
    
    // Update Tailwind CSS variables for seamless integration
    if (provider !== "default") {
      root.style.setProperty('--primary', colors.primary);
      root.style.setProperty('--primary-foreground', colors.background);
      root.style.setProperty('--accent', colors.accent);
      root.style.setProperty('--muted-foreground', colors.muted);
      root.style.setProperty('--border', colors.border);
    }
  };

  // Save preferences
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("providerTheme", providerTheme);
  }, [providerTheme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      providerTheme, 
      setTheme, 
      setProviderTheme, 
      toggleTheme 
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
