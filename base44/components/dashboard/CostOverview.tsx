import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

// Sample cost data for the last 7 days
const costData = [
  { day: 'Mon', aws: 120, gcp: 80, azure: 95 },
  { day: 'Tue', aws: 135, gcp: 75, azure: 110 },
  { day: 'Wed', aws: 110, gcp: 90, azure: 105 },
  { day: 'Thu', aws: 145, gcp: 85, azure: 120 },
  { day: 'Fri', aws: 160, gcp: 95, azure: 130 },
  { day: 'Sat', aws: 140, gcp: 70, azure: 115 },
  { day: 'Sun', aws: 125, gcp: 88, azure: 108 }
];

export default function CostOverview({ resources, activeProvider }) {
  const calculateTotalCost = () => {
    return resources
      .filter(r => r.provider === activeProvider)
      .reduce((sum, r) => sum + (r.cost_per_month || 0), 0);
  };

  const getProviderTrend = () => {
    const lastTwoDays = costData.slice(-2);
    const current = lastTwoDays[1]?.[activeProvider] || 0;
    const previous = lastTwoDays[0]?.[activeProvider] || 0;
    const change = current - previous;
    const percentage = previous ? (change / previous) * 100 : 0;
    
    return { change, percentage };
  };

  const { change, percentage } = getProviderTrend();
  const totalCost = calculateTotalCost();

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
            
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Line 
                    type="monotone" 
                    dataKey={activeProvider} 
                    stroke={activeProvider === 'aws' ? '#f97316' : activeProvider === 'gcp' ? '#3b82f6' : '#06b6d4'}
                    strokeWidth={3}
                    dot={{ fill: activeProvider === 'aws' ? '#f97316' : activeProvider === 'gcp' ? '#3b82f6' : '#06b6d4' }}
                  />
                </LineChart>
              </ResponsiveContainer>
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
            {['compute', 'storage', 'database', 'network'].map(type => {
              const typeCost = resources
                .filter(r => r.provider === activeProvider && r.type === type)
                .reduce((sum, r) => sum + (r.cost_per_month || 0), 0);
              const percentage = totalCost ? (typeCost / totalCost) * 100 : 0;
              
              return (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      type === 'compute' ? 'bg-blue-500' :
                      type === 'storage' ? 'bg-green-500' :
                      type === 'database' ? 'bg-purple-500' : 'bg-orange-500'
                    }`} />
                    <span className="text-sm font-medium capitalize">{type}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">${typeCost.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}