'use client';

/**
 * ProviderSwitcherMenu - Navbar Dropdown for Cloud Provider Selection
 * Phase 3: UI/UX Integration - Professional navbar provider switching
 *
 * @description Accessible dropdown menu for cloud provider selection in navbar
 * with resource counts, provider-specific theming, and keyboard navigation
 */

import * as React from 'react';
import { Cloud, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCloudProviderStore } from '@/stores/cloudProviderStore';
import { CLOUD_PROVIDERS } from '@/types/cloudProvider';
import type { CloudProvider } from '@/types/cloudProvider';

export interface ProviderSwitcherMenuProps {
  resourceCounts?: Record<CloudProvider, number>;
  onProviderChange?: (provider: CloudProvider) => void;
}

export const ProviderSwitcherMenu = React.forwardRef<
  HTMLButtonElement,
  ProviderSwitcherMenuProps
>(({ resourceCounts = {}, onProviderChange }, ref) => {
  const { provider: activeProvider, setProvider } = useCloudProviderStore();

  const handleProviderChange = (provider: CloudProvider) => {
    setProvider(provider);
    onProviderChange?.(provider);
  };

  const activeProviderConfig = CLOUD_PROVIDERS[activeProvider];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          ref={ref}
          size="icon"
          variant="ghost"
          className="text-muted-foreground relative size-8 rounded-full shadow-none"
          aria-label={`Cloud provider selection. Currently ${activeProviderConfig.displayName}`}
          title={`Switch cloud provider (${activeProviderConfig.displayName})`}
        >
          <Cloud size={16} aria-hidden="true" />
          {/* Active provider indicator */}
          <div
            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${activeProviderConfig.bgColor}`}
            aria-hidden="true"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Cloud size={16} />
          Cloud Provider
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {Object.values(CLOUD_PROVIDERS).map((providerConfig) => (
          <DropdownMenuItem
            key={providerConfig.id}
            className="flex items-center justify-between cursor-pointer"
            onClick={() => handleProviderChange(providerConfig.id)}
            aria-label={`Switch to ${providerConfig.displayName}${resourceCounts[providerConfig.id] !== undefined ? ` (${resourceCounts[providerConfig.id]} resources)` : ''}${activeProvider === providerConfig.id ? ' - currently selected' : ''}`}
            role="menuitemradio"
            aria-checked={activeProvider === providerConfig.id}
          >
            <div className="flex items-center gap-3">
              {/* Provider indicator */}
              <div
                className={`w-3 h-3 rounded-full ${providerConfig.bgColor}`}
                aria-hidden="true"
              />

              {/* Provider info */}
              <div className="flex flex-col">
                <span className="text-sm font-medium">{providerConfig.displayName}</span>
                <span className="text-xs text-muted-foreground">{providerConfig.description}</span>
              </div>
            </div>

            {/* Resource count and active indicator */}
            <div className="flex items-center gap-2">
              {resourceCounts[providerConfig.id] !== undefined && (
                <Badge variant="secondary" className="text-xs">
                  {resourceCounts[providerConfig.id]}
                </Badge>
              )}
              {activeProvider === providerConfig.id && (
                <Check size={14} className="text-primary" aria-hidden="true" />
              )}
            </div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5">
          <p className="text-xs text-muted-foreground">
            Currently managing resources on {activeProviderConfig.displayName}
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

ProviderSwitcherMenu.displayName = 'ProviderSwitcherMenu';

export default ProviderSwitcherMenu;