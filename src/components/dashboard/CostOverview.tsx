import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface Resource {
  id: string;
  name: string;
  type: string;
  provider: string;
  cost?: { monthly: number; currency: string };
}

interface CostOverviewProps {
  resources: Resource[];
  activeProvider: string;
}

// Sample cost data for the last 7 days
const costData: Array<{ day: string; aws: number; gcp: number; azure: number }> = [
  { day: 'Mon', aws: 120, gcp: 80, azure: 95 },
  { day: 'Tue', aws: 135, gcp: 75, azure: 110 },
  { day: 'Wed', aws: 110, gcp: 90, azure: 105 },
  { day: 'Thu', aws: 145, gcp: 85, azure: 120 },
  { day: 'Fri', aws: 160, gcp: 95, azure: 130 },
  { day: 'Sat', aws: 140, gcp: 70, azure: 115 },
  { day: 'Sun', aws: 125, gcp: 88, azure: 108 }
];

export default function CostOverview({ resources, activeProvider }: CostOverviewProps) {
  const calculateTotalCost = (): number => {
    return resources
      .filter(r => r.provider === activeProvider)
      .reduce((sum, r) => sum + (r.cost?.monthly || 0), 0);
  };

  const getProviderTrend = () => {
    const lastTwoDays = costData.slice(-2);
    const current = Number(lastTwoDays[1]?.[activeProvider as keyof typeof lastTwoDays[1]] || 0);
    const previous = Number(lastTwoDays[0]?.[activeProvider as keyof typeof lastTwoDays[0]] || 0);
    const change = current - previous;
    const percentage = previous ? (change / previous) * 100 : 0;
    
    return { change, percentage };
  };

  const { change, percentage } = getProviderTrend();
  const totalCost = calculateTotalCost();

  // Get cost breakdown by type
  const getCostByType = () => {
    const types = ['compute', 'storage', 'database', 'network'];
    return types.map(type => {
      const typeCost = resources
        .filter(r => r.provider === activeProvider && r.type === type)
        .reduce((sum, r) => sum + (r.cost?.monthly || 0), 0);
      const percentage = totalCost ? (typeCost / totalCost) * 100 : 0;
      
      return {
        type,
        cost: typeCost,
        percentage
      };
    }).filter(item => item.cost > 0);
  };

  const costByType = getCostByType();

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Cost Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">${totalCost.toFixed(2)}</p>
                <p className="text-sm text-gray-500">Monthly cost for {activeProvider.toUpperCase()}</p>
              </div>
              <div className="flex items-center gap-2">
                {percentage > 0 ? (
                  <TrendingUp className="w-4 h-4 text-red-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-green-500" />
                )}
                <span className={`text-sm font-medium ${percentage > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {Math.abs(percentage).toFixed(1)}%
                </span>
              </div>
            </div>
            
            {/* Daily Cost Trend - Simplified */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Daily Trend (Last 7 Days)</p>
              <div className="grid grid-cols-7 gap-2">
                {costData.map((day, index) => {
                  const cost = Number(day[activeProvider as keyof typeof day]);
                  const maxCost = Math.max(...costData.map(d => Number(d[activeProvider as keyof typeof d])));
                  const height = (cost / maxCost) * 100;
                  
                  return (
                    <div key={day.day} className="flex flex-col items-center">
                      <div className="w-full bg-gray-200 rounded-sm h-16 flex items-end">
                        <div 
                          className={`w-full rounded-sm ${
                            activeProvider === 'aws' ? 'bg-orange-500' : 
                            activeProvider === 'gcp' ? 'bg-blue-500' : 'bg-cyan-500'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{day.day}</span>
                      <span className="text-xs font-medium">${cost}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cost by Resource Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {costByType.length > 0 ? (
              costByType.map(({ type, cost, percentage }) => (
                <div key={type} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        type === 'compute' ? 'bg-blue-500' :
                        type === 'storage' ? 'bg-green-500' :
                        type === 'database' ? 'bg-purple-500' : 'bg-orange-500'
                      }`} />
                      <span className="text-sm font-medium capitalize">{type}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">${cost.toFixed(2)}</p>
                      <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>No cost data available</p>
                <p className="text-sm">Resources with cost information will appear here</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
