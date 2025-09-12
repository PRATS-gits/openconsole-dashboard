/**
 * Enhanced Header Component - Professional navbar with ProviderSwitcher integration
 * Phase 3: UI/UX Integration - Modern navbar with cloud provider selection
 *
 * @description Advanced header component using navbar-14 with integrated ProviderSwitcher
 * for seamless cloud provider management and professional user experience
 */

import { Navbar14 } from "@/components/ui/shadcn-io/navbar-14";
import type { CloudProvider } from "@/types/cloudProvider";

// Enhanced User type with role-based access
interface User {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

interface HeaderProps {
  user: User | null;
  isOpen: boolean;
  onToggle: () => void;
  onLogout: () => void;
  // Cloud provider props
  resourceCounts?: Record<CloudProvider, number>;
  onProviderChange?: (provider: CloudProvider) => void;
}

export function Header({ 
  user: _user, 
  isOpen: _isOpen, 
  onToggle: _onToggle, 
  onLogout: _onLogout,
  resourceCounts = { aws: 0, gcp: 0, azure: 0 },
  onProviderChange 
}: HeaderProps) {
  // Mock notifications for navbar-14
  const mockNotifications = [
    {
      id: '1',
      title: 'Resource Alert',
      message: 'High CPU usage detected on EC2 instance',
      time: '5 min ago',
      unread: true,
    },
    {
      id: '2',
      title: 'Security Update',
      message: 'Security group rules updated successfully',
      time: '1 hour ago',
      unread: false,
    }
  ];

  // Handler functions for navbar-14
  const handleLayoutClick = () => {
    // TODO: Implement layout switching functionality
    console.log('Layout click');
  };

  const handleAddClick = () => {
    // TODO: Implement add new resource functionality
    console.log('Add click');
  };

  const handleInfoItemClick = (item: string) => {
    // TODO: Implement info menu actions
    console.log('Info item click:', item);
  };

  const handleNotificationClick = (notificationId: string) => {
    // TODO: Implement notification actions
    console.log('Notification click:', notificationId);
  };

  const handleSettingsItemClick = (item: string) => {
    // TODO: Implement settings menu actions
    console.log('Settings item click:', item);
  };

  return (
    <Navbar14
      searchPlaceholder="Search resources, services, or documentation..."
      showTestMode={false}
      notifications={mockNotifications}
      resourceCounts={resourceCounts}
      onLayoutClick={handleLayoutClick}
      onAddClick={handleAddClick}
      onInfoItemClick={handleInfoItemClick}
      onNotificationClick={handleNotificationClick}
      onSettingsItemClick={handleSettingsItemClick}
      onProviderChange={onProviderChange}
      className="border-border"
    />
  );
}