import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export function DuotoneStateDemo() {
  const { theme } = useTheme();
  const [selectedCard, setSelectedCard] = useState(0);
  const [toggleState, setToggleState] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [progress, setProgress] = useState(65);

  const demoCards = [
    { id: 0, title: 'Default Card', description: 'Standard hover states' },
    { id: 1, title: 'Interactive Card', description: 'Enhanced interactions' },
    { id: 2, title: 'Selected Card', description: 'Selected state example' },
  ];

  return (
    <div className="space-y-8 p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[var(--duotone-primary)] mb-2">
          Duotone State Management Demo
        </h2>
        <p className="text-[var(--duotone-primary)]/70">
          Interactive preview of all duotone states across components
        </p>
      </div>

      {/* Button States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Button Interactive States</CardTitle>
          <CardDescription>
            Hover, focus, and active states with duotone system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="default">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="link">Link Button</Button>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button size="sm">Small Button</Button>
            <Button size="default">Default Button</Button>
            <Button size="lg">Large Button</Button>
            <Button size="icon" className="duotone-hover-glow">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Card States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Card Interactive States</CardTitle>
          <CardDescription>
            Selectable cards with hover and selected states
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demoCards.map((card) => (
              <div
                key={card.id}
                className={cn(
                  "p-4 rounded-lg border cursor-pointer duotone-smooth-transition",
                  "duotone-card-hover duotone-focus-ring",
                  selectedCard === card.id 
                    ? "duotone-card-selected" 
                    : "border-[var(--duotone-secondary)] bg-[var(--duotone-surface)]"
                )}
                onClick={() => setSelectedCard(card.id)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedCard(card.id);
                  }
                }}
              >
                <h3 className="font-semibold text-[var(--duotone-primary)] mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-[var(--duotone-primary)]/70">
                  {card.description}
                </p>
                {selectedCard === card.id && (
                  <Badge variant="default" className="mt-2">
                    Selected
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Badge States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Badge Variations</CardTitle>
          <CardDescription>
            Different badge styles with duotone theming
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Form States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Form Interactive States</CardTitle>
          <CardDescription>
            Input fields, toggles, and form controls with duotone states
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="demo-input">Text Input with Focus States</Label>
            <Input
              id="demo-input"
              placeholder="Type to see focus states..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="demo-toggle"
              checked={toggleState}
              onCheckedChange={setToggleState}
              className="duotone-toggle"
            />
            <Label htmlFor="demo-toggle">Toggle with Duotone States</Label>
          </div>

          <div className="space-y-2">
            <Label>Progress Bar - {progress}%</Label>
            <Progress 
              value={progress} 
              className="duotone-progress-bar"
            />
            <div className="flex gap-2">
              <Button 
                size="sm" 
                onClick={() => setProgress(Math.max(0, progress - 10))}
              >
                Decrease
              </Button>
              <Button 
                size="sm" 
                onClick={() => setProgress(Math.min(100, progress + 10))}
              >
                Increase
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Navigation States</CardTitle>
          <CardDescription>
            Tab navigation with active and hover states
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview" className="duotone-tab">
                Overview
              </TabsTrigger>
              <TabsTrigger value="analytics" className="duotone-tab">
                Analytics
              </TabsTrigger>
              <TabsTrigger value="reports" className="duotone-tab">
                Reports
              </TabsTrigger>
              <TabsTrigger value="settings" className="duotone-tab">
                Settings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-4">
              <div className="p-4 rounded-lg bg-[var(--duotone-surface)] border border-[var(--duotone-secondary)]">
                <h3 className="font-semibold text-[var(--duotone-primary)] mb-2">Overview Tab</h3>
                <p className="text-[var(--duotone-primary)]/70">
                  This demonstrates the active tab state in the duotone system.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="analytics" className="mt-4">
              <div className="p-4 rounded-lg bg-[var(--duotone-surface)] border border-[var(--duotone-secondary)]">
                <h3 className="font-semibold text-[var(--duotone-primary)] mb-2">Analytics Tab</h3>
                <p className="text-[var(--duotone-primary)]/70">
                  Analytics content with duotone styling.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="reports" className="mt-4">
              <div className="p-4 rounded-lg bg-[var(--duotone-surface)] border border-[var(--duotone-secondary)]">
                <h3 className="font-semibold text-[var(--duotone-primary)] mb-2">Reports Tab</h3>
                <p className="text-[var(--duotone-primary)]/70">
                  Reports interface with duotone theme.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <div className="p-4 rounded-lg bg-[var(--duotone-surface)] border border-[var(--duotone-secondary)]">
                <h3 className="font-semibold text-[var(--duotone-primary)] mb-2">Settings Tab</h3>
                <p className="text-[var(--duotone-primary)]/70">
                  Settings panel styled with duotone system.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Accessibility States Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Accessibility Focus States</CardTitle>
          <CardDescription>
            Keyboard navigation and focus indicators (Tab through elements)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="duotone-focus-ring p-3 rounded-lg border border-[var(--duotone-secondary)] hover:bg-[var(--duotone-surface)] duotone-smooth-transition">
              Focus Ring
            </button>
            <button className="duotone-focus-inset p-3 rounded-lg border border-[var(--duotone-secondary)] hover:bg-[var(--duotone-surface)] duotone-smooth-transition">
              Focus Inset
            </button>
            <button className="duotone-focus-glow p-3 rounded-lg border border-[var(--duotone-secondary)] hover:bg-[var(--duotone-surface)] duotone-smooth-transition">
              Focus Glow
            </button>
            <button className="duotone-interactive-element p-3 rounded-lg border border-[var(--duotone-secondary)]">
              Interactive
            </button>
          </div>
          <p className="text-sm text-[var(--duotone-primary)]/70 mt-4">
            Use Tab key to navigate through elements and see different focus states.
          </p>
        </CardContent>
      </Card>

      {/* Performance Demo */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Animation Performance</CardTitle>
          <CardDescription>
            Hardware-accelerated transitions and animations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="duotone-hover-subtle p-4 rounded-lg border border-[var(--duotone-secondary)] cursor-pointer">
              <h4 className="font-semibold text-[var(--duotone-primary)] mb-2">Subtle Hover</h4>
              <p className="text-sm text-[var(--duotone-primary)]/70">Gentle elevation on hover</p>
            </div>
            <div className="duotone-hover-intense p-4 rounded-lg border border-[var(--duotone-secondary)] cursor-pointer">
              <h4 className="font-semibold text-[var(--duotone-primary)] mb-2">Intense Hover</h4>
              <p className="text-sm text-[var(--duotone-primary)]/70">Strong transformation</p>
            </div>
            <div className="duotone-hover-glow p-4 rounded-lg border border-[var(--duotone-secondary)] cursor-pointer">
              <h4 className="font-semibold text-[var(--duotone-primary)] mb-2">Glow Hover</h4>
              <p className="text-sm text-[var(--duotone-primary)]/70">Glowing effect on hover</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
