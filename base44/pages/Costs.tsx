import React, { useState, useEffect } from "react";
import { CloudResource } from "@/entities/CloudResource"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Download,
  AlertCircle
} from "lucide-react";
import ProviderSwitcher from "../components/dashboard/ProviderSwitcher";

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Costs() {
  const [resources, setResources] = useState([]);
  const [activeProvider, setActiveProvider] = useState('aws');
  const [timeFrame, setTimeFrame] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    setLoading(true);
    const data = await CloudResource.list('-created_date');
    setResources(data);
    setLoading(false);
  };

  const getResourceCounts = () => {
    const counts = { aws: 0, gcp: 0, azure: 0 };
    resources.forEach(resource => {
      counts[resource.provider]++;
    });
    return counts;
  };

  const getTotalCostByProvider = () => {
    const costs = { aws: 0, gcp: 0, azure: 0 };
    resources.forEach(resource => {
      costs[resource.provider] += resource.cost_per_month || 0;
    });
    return costs;
  };

  const getCostByType = () => {
    const costs = { compute: 0, storage: 0, database: 0, network: 0 };
    resources.filter(r => r.provider === activeProvider).forEach(resource => {
      costs[resource.type] += resource.cost_per_month || 0;
    });
    
    return Object.entries(costs).map(([type, cost]) => ({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      cost,
      percentage: costs.compute + costs.storage + costs.database + costs.network ? 
        ((cost / (costs.compute + costs.storage + costs.database + costs.network)) * 100).toFixed(1) : 0
    }));
  };

  const getTopExpensive = () => {
    return resources
      .filter(r => r.provider === activeProvider)
      .sort((a, b) => (b.cost_per_month || 0) - (a.cost_per_month || 0))
      .slice(0, 5);
  };

  const totalCosts = getTotalCostByProvider();
  const currentProviderCost = totalCosts[activeProvider];
  const costByType = getCostByType();
  const topExpensive = getTopExpensive();

  // Generate trend data
  const trendData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (11 - i));
    return {
      month: month.toLocaleDateString('en-US', { month: 'short' }),
      [activeProvider]: Math.round(currentProviderCost * (0.8 + Math.random() * 0.4))
    };
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cost Analysis</h1>
            <p className="text-gray-600">Track and optimize your cloud spending</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeFrame} onValueChange={setTimeFrame}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Provider Switcher */}
        <ProviderSwitcher 
          activeProvider={activeProvider}
          onProviderChange={setActiveProvider}
          resourceCounts={getResourceCounts()}
        />

        {/* Cost Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Monthly Cost</p>
                  <p className="text-2xl font-bold">${currentProviderCost.toFixed(2)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-600">12% vs last month</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Daily Average</p>
                  <p className="text-2xl font-bold">${(currentProviderCost / 30).toFixed(2)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingDown className="w-3 h-3 text-red-500" />
                    <span className="text-xs text-red-600">5% vs yesterday</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <AlertCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Budget Status</p>
                  <p className="text-2xl font-bold">78%</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs text-gray-600">of $2,500 limit</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Cost Trend (12 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Bar 
                      dataKey={activeProvider} 
                      fill={activeProvider === 'aws' ? '#f97316' : activeProvider === 'gcp' ? '#3b82f6' : '#06b6d4'}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cost by Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costByType}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="cost"
                      nameKey="type"
                    >
                      {costByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {costByType.map((type, index) => (
                  <div key={type.type} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span>{type.type}</span>
                    </div>
                    <span className="font-medium">{type.percentage}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Most Expensive Resources */}
        <Card>
          <CardHeader>
            <CardTitle>Most Expensive Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topExpensive.map((resource, index) => (
                <div key={resource.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                      #{index + 1}
                    </Badge>
                    <div>
                      <p className="font-medium">{resource.name}</p>
                      <p className="text-sm text-gray-500">{resource.type} • {resource.region}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${resource.cost_per_month}</p>
                    <p className="text-xs text-gray-500">per month</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}