/**
 * Provider Typography Preview Component - Phase 6 Task 4 Implementation
 * Provider-Specific Typography Implementation with Web Font Optimization
 * 
 * Features:
 * - AWS Ember-inspired typography with Inter fallback
 * - GCP Sans-inspired typography with Roboto fallback
 * - Azure Segoe UI/Aptos typography with system fallbacks
 * - Web font loading optimization with font-display: swap
 * - Real-time provider typography switching
 * - Professional font feature settings and letter spacing
 */

import React from "react";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface TypographyExample {
  level: string;
  content: string;
  className: string;
}

const typographyExamples: TypographyExample[] = [
  {
    level: "Heading 1",
    content: "OpenConsole Dashboard",
    className: "text-2xl font-semibold",
  },
  {
    level: "Heading 2", 
    content: "Cloud Provider Management",
    className: "text-xl font-medium",
  },
  {
    level: "Body Text",
    content: "Manage your multi-cloud infrastructure with professional typography optimized for each provider ecosystem.",
    className: "text-base font-normal",
  },
  {
    level: "Small Text",
    content: "Provider-specific font features and letter spacing optimization",
    className: "text-sm font-normal opacity-80",
  },
];

const providerTypographyInfo = {
  aws: {
    name: "AWS Ember-Inspired",
    description: "Inter font with AWS-optimized letter spacing",
    fontStack: "'AWS Ember', 'Inter', 'Helvetica Neue', system-ui",
    features: "cv02, cv03, cv04, cv11",
    letterSpacing: "-0.011em",
    icon: "🟠",
  },
  gcp: {
    name: "GCP Sans-Inspired", 
    description: "Roboto font with Material Design spacing",
    fontStack: "'GCP Sans', 'Roboto', system-ui",
    features: "kern, liga",
    letterSpacing: "-0.0075em",
    icon: "🔵",
  },
  azure: {
    name: "Azure Fluent UI",
    description: "Segoe UI Variable with Fluent Design principles",
    fontStack: "'Segoe UI Variable', 'Segoe UI', 'Aptos', system-ui",
    features: "kern, liga, clig",
    letterSpacing: "-0.005em", 
    icon: "🟦",
  },
  default: {
    name: "System Default",
    description: "Optimized system font stack",
    fontStack: "ui-sans-serif, system-ui, sans-serif",
    features: "kern, liga",
    letterSpacing: "0",
    icon: "⚪",
  },
};

export function TypographyPreview() {
  const { providerTheme, setProviderTheme } = useTheme();
  const currentInfo = providerTypographyInfo[providerTheme];

  const handleProviderChange = (provider: typeof providerTheme) => {
    setProviderTheme(provider);
  };

  return (
    <Card className="duotone-component">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🔤 Provider Typography System
          <Badge variant="secondary" className="text-xs">
            Phase 6 Task 4
          </Badge>
        </CardTitle>
        <CardDescription>
          Provider-specific typography with web font optimization and fallback strategies
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Provider Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {(Object.keys(providerTypographyInfo) as Array<keyof typeof providerTypographyInfo>).map((provider) => (
            <Button
              key={provider}
              variant={providerTheme === provider ? "default" : "outline"}
              size="sm"
              className={`
                h-auto p-3 flex flex-col items-center gap-1 duotone-hover text-center
                ${providerTheme === provider ? "duotone-selected" : ""}
              `}
              onClick={() => handleProviderChange(provider)}
            >
              <span className="text-lg">{providerTypographyInfo[provider].icon}</span>
              <span className="text-xs font-medium">{provider.toUpperCase()}</span>
            </Button>
          ))}
        </div>

        <Separator />

        {/* Current Typography Information */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm">Current Typography</h3>
            <Badge variant="outline" className="text-xs">
              {currentInfo.icon} {currentInfo.name}
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-medium opacity-70">Font Stack:</span>
              <p className="mt-1 font-mono text-xs bg-duotone-surface p-2 rounded border border-duotone-secondary">
                {currentInfo.fontStack}
              </p>
            </div>
            <div>
              <span className="font-medium opacity-70">Font Features:</span>
              <p className="mt-1 font-mono text-xs bg-duotone-surface p-2 rounded border border-duotone-secondary">
                {currentInfo.features}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-medium opacity-70">Letter Spacing:</span>
              <p className="mt-1 font-mono text-xs">{currentInfo.letterSpacing}</p>
            </div>
            <div>
              <span className="font-medium opacity-70">Optimization:</span>
              <p className="mt-1 text-xs">font-display: swap</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Typography Examples */}
        <div className="space-y-4">
          <h3 className="font-medium text-sm">Typography Preview</h3>
          <div className="space-y-4 p-4 rounded-lg bg-duotone-surface border border-duotone-secondary">
            {typographyExamples.map((example, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium opacity-60">{example.level}</span>
                  <span className="text-xs font-mono opacity-40">{example.className}</span>
                </div>
                <p className={example.className}>
                  {example.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Information */}
        <div className="mt-6 p-3 rounded bg-duotone-background border border-duotone-secondary/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs">⚡</span>
            <span className="text-xs font-medium">Web Font Optimization</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-duotone-secondary">
            <div>
              <span className="font-medium">Font Display:</span>
              <p>swap (FOUT strategy)</p>
            </div>
            <div>
              <span className="font-medium">Fallback Strategy:</span>
              <p>System fonts first</p>
            </div>
            <div>
              <span className="font-medium">Features:</span>
              <p>Optimized rendering</p>
            </div>
          </div>
        </div>

        {/* Implementation Details */}
        <div className="mt-4 p-3 rounded bg-duotone-background border border-duotone-secondary/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs">📝</span>
            <span className="text-xs font-medium">Implementation</span>
          </div>
          <p className="text-xs text-duotone-secondary">
            {currentInfo.description} with hardware-accelerated theme transitions and 
            robust fallback font stacks for optimal performance across all platforms.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default TypographyPreview;
