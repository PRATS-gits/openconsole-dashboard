/**
 * Provider Context Banner - Phase 6b Implementation
 * Visual provider context indicator following UI/UX Agent specifications
 */

import { Badge } from '@/components/ui/badge';
import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

interface ProviderContextBannerProps {
  resourceCount?: number;
  className?: string;
}

// Provider theme configuration as specified in Phase 6
const providerThemes = {
  aws: {
    border: 'border-l-orange-500',
    badge: 'bg-orange-100 text-orange-800',
    icon: '🟠'
  },
  gcp: {
    border: 'border-l-blue-500',
    badge: 'bg-blue-100 text-blue-800',
    icon: '🔵'
  },
  azure: {
    border: 'border-l-sky-500',
    badge: 'bg-sky-100 text-sky-800',
    icon: '🔷'
  }
};

export const ProviderContextBanner = ({ 
  resourceCount, 
  className = "" 
}: ProviderContextBannerProps) => {
  const { provider, displayName } = useCloudProviderReadonly();
  
  const theme = providerThemes[provider];
  
  return (
    <div className={`border-l-4 bg-muted/50 p-4 ${theme.border} ${className}`}>
      <div className="flex items-center gap-2">
        <span className="text-lg">{theme.icon}</span>
        <span className="font-medium">
          Viewing {displayName} resources
        </span>
        {resourceCount !== undefined && (
          <Badge variant="secondary" className={theme.badge}>
            {resourceCount} items
          </Badge>
        )}
      </div>
    </div>
  );
};