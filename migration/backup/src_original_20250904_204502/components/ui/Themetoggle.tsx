/**
 * Enhanced Theme Toggle with Cloud Provider Themes - Phase 5 Improvements
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Professional light/dark theme switching (system mode removed)
 * - Cloud provider theme selection (AWS, GCP, Azure)
 * - Smooth transitions and professional UI
 * - WCAG AA compliant colors and interactions
 */

import { useTheme, providerThemes } from "@/lib/theme";
import { Moon, Sun, Cloud, Palette, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { theme, providerTheme, setTheme, setProviderTheme } = useTheme();
  
  const getThemeIcon = () => {
    if (theme === "light") return <Sun className="h-5 w-5" />;
    return <Moon className="h-5 w-5" />;
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case "aws": return "#FF9900";
      case "gcp": return "#4285F4";
      case "azure": return "#0078D4";
      default: return "currentColor";
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative theme-transition">
          {getThemeIcon()}
          {providerTheme !== "default" && (
            <div 
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-background"
              style={{ backgroundColor: getProviderColor(providerTheme) }}
            />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Palette className="h-4 w-4" />
          Theme & Appearance
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Basic Theme Options */}
        <div className="p-2">
          <p className="text-sm font-medium mb-2">Appearance Mode</p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("light")}
              className="flex items-center gap-2 theme-transition"
            >
              <Sun className="h-4 w-4" />
              Light
              {theme === "light" && <Check className="h-3 w-3 ml-auto" />}
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("dark")}
              className="flex items-center gap-2 theme-transition"
            >
              <Moon className="h-4 w-4" />
              Dark
              {theme === "dark" && <Check className="h-3 w-3 ml-auto" />}
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />
        
        {/* Cloud Provider Themes */}
        <div className="p-2">
          <p className="text-sm font-medium mb-2 flex items-center gap-2">
            <Cloud className="h-4 w-4" />
            Cloud Provider Theme
          </p>
          <div className="grid gap-2">
            {/* Default Theme */}
            <Button
              variant={providerTheme === "default" ? "default" : "outline"}
              size="sm"
              onClick={() => setProviderTheme("default")}
              className="flex items-center gap-2 justify-start theme-transition"
            >
              <div className="w-4 h-4 rounded bg-gradient-to-r from-slate-500 to-slate-600" />
              <span>Default (OpenConsole)</span>
              {providerTheme === "default" && <Check className="h-3 w-3 ml-auto" />}
            </Button>

            {/* AWS Theme */}
            <Button
              variant={providerTheme === "aws" ? "default" : "outline"}
              size="sm"
              onClick={() => setProviderTheme("aws")}
              className="flex items-center gap-2 justify-start theme-transition"
            >
              <div className="w-4 h-4 rounded bg-gradient-to-r from-orange-500 to-yellow-500" />
              <span>AWS (Amazon)</span>
              {providerTheme === "aws" && <Check className="h-3 w-3 ml-auto" />}
            </Button>

            {/* GCP Theme */}
            <Button
              variant={providerTheme === "gcp" ? "default" : "outline"}
              size="sm"
              onClick={() => setProviderTheme("gcp")}
              className="flex items-center gap-2 justify-start theme-transition"
            >
              <div className="w-4 h-4 rounded bg-gradient-to-r from-blue-500 to-cyan-500" />
              <span>GCP (Google Cloud)</span>
              {providerTheme === "gcp" && <Check className="h-3 w-3 ml-auto" />}
            </Button>

            {/* Azure Theme */}
            <Button
              variant={providerTheme === "azure" ? "default" : "outline"}
              size="sm"
              onClick={() => setProviderTheme("azure")}
              className="flex items-center gap-2 justify-start theme-transition"
            >
              <div className="w-4 h-4 rounded bg-gradient-to-r from-blue-600 to-cyan-400" />
              <span>Azure (Microsoft)</span>
              {providerTheme === "azure" && <Check className="h-3 w-3 ml-auto" />}
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />
        
        {/* Current Status */}
        <div className="p-2">
          <div className="text-xs text-muted-foreground text-center">
            Active: {providerThemes[providerTheme].name} • {theme === "light" ? "Light" : "Dark"} Mode
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
