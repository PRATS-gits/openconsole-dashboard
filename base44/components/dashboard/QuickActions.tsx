import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Shield, 
  DollarSign, 
  Download,
  Plus,
  Scan,
  TrendingUp
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const quickActions = [
  {
    id: 'deploy',
    title: 'Deploy Resource',
    description: 'Launch new instances or services',
    icon: Rocket,
    color: 'bg-blue-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    id: 'backup',
    title: 'Create Backup',
    description: 'Backup critical resources',
    icon: Download,
    color: 'bg-green-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600'
  },
  {
    id: 'costs',
    title: 'View Costs',
    description: 'Analyze spending patterns',
    icon: DollarSign,
    color: 'bg-purple-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  },
  {
    id: 'security',
    title: 'Security Scan',
    description: 'Run compliance checks',
    icon: Scan,
    color: 'bg-red-500',
    bgColor: 'bg-red-50',
    textColor: 'text-red-600'
  }
];

export default function QuickActions({ activeProvider }) {
  const [loadingAction, setLoadingAction] = useState(null);

  const handleAction = async (actionId) => {
    setLoadingAction(actionId);
    // Simulate action loading
    setTimeout(() => {
      setLoadingAction(null);
    }, 2000);
  };

  const getProviderColor = () => {
    switch (activeProvider) {
      case 'aws': return 'border-orange-200';
      case 'gcp': return 'border-blue-200';
      case 'azure': return 'border-cyan-200';
      default: return 'border-gray-200';
    }
  };

  return (
    <Card className={`border-2 ${getProviderColor()}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          <Badge variant="outline" className="text-xs">
            {activeProvider.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <div
              key={action.id}
              className={`p-4 rounded-lg ${action.bgColor} border border-opacity-20 hover:shadow-md transition-all duration-200 cursor-pointer group`}
              onClick={() => handleAction(action.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${action.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
                  <action.icon className={`w-5 h-5 ${action.textColor}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${action.textColor} mb-1`}>{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                  {loadingAction === action.id && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-3 h-3 border-2 border-current border-r-transparent rounded-full animate-spin" />
                      <span className="text-xs text-gray-500">Processing...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}