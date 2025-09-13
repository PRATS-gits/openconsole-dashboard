/**
 * Provider Quick Actions - Phase 6c Implementation
 * Provider-specific quick actions in header
 */

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Server,
  HardDrive,
  Activity,
  Database,
  Network,
} from 'lucide-react';
import { useCloudProviderReadonly } from '@/hooks/useCloudProvider';

interface QuickAction {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

// Provider-specific actions configuration
const providerActions: Record<string, QuickAction[]> = {
  aws: [
    { label: 'Launch EC2', icon: Server, action: () => console.log('Launch EC2') },
    { label: 'Create S3 Bucket', icon: HardDrive, action: () => console.log('Create S3') },
    { label: 'Setup RDS', icon: Database, action: () => console.log('Setup RDS') }
  ],
  gcp: [
    { label: 'Deploy Function', icon: Activity, action: () => console.log('Deploy Function') },
    { label: 'Create Storage', icon: Database, action: () => console.log('Create Storage') },
    { label: 'Setup Compute', icon: Server, action: () => console.log('Setup Compute') }
  ],
  azure: [
    { label: 'Create VM', icon: Server, action: () => console.log('Create VM') },
    { label: 'Setup Network', icon: Network, action: () => console.log('Setup Network') },
    { label: 'Create Storage', icon: HardDrive, action: () => console.log('Create Storage') }
  ]
};

// Provider theme configuration
const providerThemes = {
  aws: { icon: '🟠' },
  gcp: { icon: '🔵' },
  azure: { icon: '🔷' }
};

interface ProviderQuickActionsProps {
  className?: string;
}

export const ProviderQuickActions = ({ className = "" }: ProviderQuickActionsProps) => {
  const { provider } = useCloudProviderReadonly();
  const theme = providerThemes[provider];
  const actions = providerActions[provider];
  
  if (!actions || actions.length === 0) return null;
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className={className}>
          <span>{theme.icon}</span>
          Quick Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {actions.map((action) => (
          <DropdownMenuItem key={action.label} onClick={action.action}>
            <action.icon className="w-4 h-4 mr-2" />
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};