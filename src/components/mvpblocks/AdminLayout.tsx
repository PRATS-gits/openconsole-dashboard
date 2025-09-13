'use client';

import { useState } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '@/components/ui/admin-sidebar';
import { DashboardHeader } from '@/components/ui/dashboard-header';
import { RouteTransitionProvider } from '@/components/animations/PageTransitions';

interface CloudProvider {
  id: string;
  name: string;
  icon: string;
  resourceCount: number;
}

export default function AdminLayout() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<CloudProvider>({
    id: 'aws',
    name: 'AWS',
    icon: '🟠',
    resourceCount: 23,
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh action
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleExport = () => {
    // Handle export functionality
    console.log('Export triggered');
  };

  const handleProviderChange = (provider: CloudProvider) => {
    setSelectedProvider(provider);
    console.log('Provider changed to:', provider.name);
  };

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        {/* Dashboard Header */}
        <DashboardHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRefresh={handleRefresh}
          onExport={handleExport}
          isRefreshing={isRefreshing}
          selectedProvider={selectedProvider}
          onProviderChange={handleProviderChange}
        />
        
        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-2 p-2 pt-0 sm:gap-4 sm:p-4">
          <div className="min-h-[calc(100vh-8rem)] flex-1 rounded-lg p-3 sm:rounded-xl sm:p-4 md:p-6">
            <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6">
              {/* Page content with smooth transitions */}
              <RouteTransitionProvider 
                variant="slide" 
                enableTransitions={true}
                className="space-y-4 sm:space-y-6"
              >
                <Outlet />
              </RouteTransitionProvider>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}