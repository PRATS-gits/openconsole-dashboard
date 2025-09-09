/**
 * Color Scheme Switcher Component - Tweakcn Methodology Implementation
 * Phase 6 Task 3: 4 Core Color Scheme System with Hardware-Accelerated Transitions
 * 
 * Features:
 * - 4 essential color schemes: neutral, blue, semantic, provider
 * - Hardware-accelerated theme transitions
 * - Real-time preview with duotone principles
 * - Professional Tweakcn-style interface
 * - Optimized for seamless theme switching
 */

import React from "react";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ColorSchemeOption {
  id: "neutral" | "blue" | "semantic" | "provider";
  name: string;
  description: string;
  preview: {
    primary: string;
    secondary: string;
  };
  icon: string;
}

const colorSchemes: ColorSchemeOption[] = [
  {
    id: "neutral",
    name: "Neutral Geist",
    description: "Vercel-inspired professional neutral theme",
    preview: {
      primary: "oklch(0.205 0 0)",
      secondary: "oklch(0.922 0 0)",
    },
    icon: "⚪",
  },
  {
    id: "blue",
    name: "Blue Accent",
    description: "Professional blue accent for focus elements",
    preview: {
      primary: "oklch(0.205 0 0)",
      secondary: "oklch(0.646 0.222 264.376)",
    },
    icon: "🔵",
  },
  {
    id: "semantic",
    name: "Semantic States",
    description: "Error and warning state indicators",
    preview: {
      primary: "oklch(0.205 0 0)",
      secondary: "oklch(0.577 0.245 27.325)",
    },
    icon: "⚠️",
  },
  {
    id: "provider",
    name: "Provider Context",
    description: "Cloud provider contextual theming",
    preview: {
      primary: "oklch(0.205 0 0)",
      secondary: "oklch(0.97 0 0)",
    },
    icon: "☁️",
  },
];

export function ColorSchemeSwitcher() {
  const { colorScheme, setColorScheme, applyHardwareAcceleration } = useTheme();

  const handleSchemeChange = (newScheme: typeof colorScheme) => {
    // Apply hardware-accelerated transition
    document.documentElement.classList.add("theme-switching");
    
    setColorScheme(newScheme);
    applyHardwareAcceleration();
    
    // Remove transition class after animation
    setTimeout(() => {
      document.documentElement.classList.remove("theme-switching");
    }, 150);
  };

  return (
    <Card className="duotone-component">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🎨 Color Scheme System
          <Badge variant="secondary" className="text-xs">
            Tweakcn Methodology
          </Badge>
        </CardTitle>
        <CardDescription>
          4 core color schemes with hardware-accelerated transitions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {colorSchemes.map((scheme) => (
            <Button
              key={scheme.id}
              variant={colorScheme === scheme.id ? "default" : "outline"}
              className={`
                h-auto p-4 flex flex-col items-start gap-2 duotone-hover
                ${colorScheme === scheme.id ? "duotone-selected" : ""}
              `}
              onClick={() => handleSchemeChange(scheme.id)}
            >
              <div className="flex items-center gap-2 w-full">
                <span className="text-lg">{scheme.icon}</span>
                <span className="font-medium text-sm">{scheme.name}</span>
              </div>
              
              <p className="text-xs text-left opacity-70 line-clamp-2">
                {scheme.description}
              </p>
              
              {/* Color Preview */}
              <div className="flex items-center gap-1 w-full mt-1">
                <div 
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: scheme.preview.primary }}
                  title="Primary Color"
                />
                <div 
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: scheme.preview.secondary }}
                  title="Secondary Color"
                />
                <span className="text-xs ml-auto opacity-60">
                  {colorScheme === scheme.id ? "Active" : "Preview"}
                </span>
              </div>
            </Button>
          ))}
        </div>
        
        {/* Current Scheme Information */}
        <div className="mt-6 p-4 rounded-lg bg-duotone-surface border border-duotone-secondary">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-sm">Current Scheme</h4>
            <Badge variant="outline" className="text-xs">
              {colorSchemes.find(s => s.id === colorScheme)?.icon} {colorScheme}
            </Badge>
          </div>
          <p className="text-xs text-duotone-secondary">
            {colorSchemes.find(s => s.id === colorScheme)?.description}
          </p>
          
          {/* Real-time Color Display */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded border" style={{ backgroundColor: "var(--duotone-primary)" }} />
              <span className="text-xs">Primary</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded border" style={{ backgroundColor: "var(--duotone-secondary)" }} />
              <span className="text-xs">Secondary</span>
            </div>
          </div>
        </div>
        
        {/* Performance Information */}
        <div className="mt-4 p-3 rounded bg-duotone-background border border-duotone-secondary/30">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs">⚡</span>
            <span className="text-xs font-medium">Hardware Acceleration</span>
          </div>
          <p className="text-xs text-duotone-secondary">
            GPU-accelerated transitions with 150ms timing for optimal performance
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default ColorSchemeSwitcher;
