/**
 * Provider Transition Loader - Phase 6b Implementation
 * Loading states for provider switching with smooth UX
 */

import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

interface ProviderTransitionLoaderProps {
  className?: string;
}

export const ProviderTransitionLoader = ({ className = "" }: ProviderTransitionLoaderProps) => {
  const { displayName } = useCloudProviderReadonly();
  
  return (
    <div className={`flex items-center justify-center py-8 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
        <span className="text-sm text-muted-foreground">
          Loading {displayName} resources...
        </span>
      </div>
    </div>
  );
};