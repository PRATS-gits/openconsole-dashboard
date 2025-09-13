/**
 * Provider Breadcrumb - Phase 6c Implementation
 * Enhanced breadcrumb with provider context
 */

import { useLocation } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

// Provider theme configuration
const providerThemes = {
  aws: { icon: '🟠' },
  gcp: { icon: '🔵' },
  azure: { icon: '🔷' }
};

// Route name mapping
const getPageName = (pathname: string): string => {
  const routes: Record<string, string> = {
    '/': 'Dashboard',
    '/resources': 'Resources',
    '/monitoring': 'Monitoring',
    '/security': 'Security',
    '/costs': 'Costs',
    '/automation': 'Automation',
    '/workflows': 'Workflows',
    '/settings': 'Settings'
  };
  return routes[pathname] || 'Page';
};

interface ProviderBreadcrumbProps {
  className?: string;
}

export const ProviderBreadcrumb = ({ className = "" }: ProviderBreadcrumbProps) => {
  const { provider, displayName } = useCloudProviderReadonly();
  const location = useLocation();
  const theme = providerThemes[provider];
  
  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <span className="flex items-center gap-1">
            <span>{theme.icon}</span>
            {displayName}
          </span>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{getPageName(location.pathname)}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};