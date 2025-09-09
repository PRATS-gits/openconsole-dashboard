
import React, { useState, useEffect } from "react";
import { CloudResource, User } from "@/entities/all";
import { Badge } from "@/components/ui/badge";
import ProviderSwitcher from "../components/dashboard/ProviderSwitcher";
import OverviewCards from "../components/dashboard/OverviewCards";
import QuickActions from "../components/dashboard/QuickActions";
import ResourcesList from "../components/dashboard/ResourcesList";
import CostOverview from "../components/dashboard/CostOverview";

export default function Dashboard() {
  const [resources, setResources] = useState([]);
  const [activeProvider, setActiveProvider] = useState('aws');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [resourceData, userData] = await Promise.all([
        CloudResource.list('-created_date'),
        User.me()
      ]);
      setResources(resourceData);
      setUser(userData);
      setActiveProvider(userData.preferred_provider || 'aws');
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setLoading(false);
  };

  const handleProviderChange = async (provider) => {
    setActiveProvider(provider);
    if (user) {
      await User.updateMyUserData({ preferred_provider: provider });
    }
  };

  const getResourceCounts = () => {
    const counts = { aws: 0, gcp: 0, azure: 0 };
    resources.forEach(resource => {
      counts[resource.provider]++;
    });
    return counts;
  };

  const handleResourceAction = (resource, action) => {
    console.log(`${action} action triggered for ${resource.name}`);
    // Here you would implement actual cloud provider actions
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="grid grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg" />
              ))}
            </div>
            <div className="h-64 bg-gray-200 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cloud Dashboard</h1>
            <p className="text-gray-600">Manage your multi-cloud infrastructure from one place</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              {user?.role} access
            </Badge>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-500">Live monitoring</span>
          </div>
        </div>

        {/* Provider Switcher */}
        <ProviderSwitcher 
          activeProvider={activeProvider}
          onProviderChange={handleProviderChange}
          resourceCounts={getResourceCounts()}
        />

        {/* Overview Cards */}
        <OverviewCards 
          resources={resources}
          activeProvider={activeProvider}
        />

        {/* Quick Actions & Cost Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <QuickActions activeProvider={activeProvider} />
          </div>
          <div className="lg:col-span-2">
            <CostOverview 
              resources={resources}
              activeProvider={activeProvider}
            />
          </div>
        </div>

        {/* Recent Resources */}
        <ResourcesList 
          resources={resources}
          activeProvider={activeProvider}
          onResourceAction={handleResourceAction}
        />
      </div>
    </div>
  );
}
