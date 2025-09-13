/**
 * Provider Empty State - Phase 6b Implementation
 * Enhanced empty states with provider-specific messaging
 */

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

interface ProviderEmptyStateProps {
  className?: string;
}

// Provider theme configuration as specified in Phase 6
const providerThemes = {
  aws: {
    bg: 'bg-orange-500/10',
    icon: '🟠'
  },
  gcp: {
    bg: 'bg-blue-500/10',
    icon: '🔵'
  },
  azure: {
    bg: 'bg-sky-500/10',
    icon: '🔷'
  }
};

export const ProviderEmptyState = ({ className = "" }: ProviderEmptyStateProps) => {
  const { provider, displayName } = useCloudProviderReadonly();
  
  const theme = providerThemes[provider];
  
  return (
    <div className={`text-center py-12 ${className}`}>
      <div className={`w-16 h-16 rounded-full ${theme.bg} flex items-center justify-center mx-auto mb-4`}>
        <span className="text-2xl">{theme.icon}</span>
      </div>
      <h3 className="text-lg font-semibold mb-2">
        No {displayName} resources found
      </h3>
      <p className="text-muted-foreground mb-4">
        Get started by connecting your {displayName} account or create your first resource.
      </p>
      <Button>
        <Plus className="w-4 h-4 mr-2" />
        Add {displayName} Resource
      </Button>
    </div>
  );
};