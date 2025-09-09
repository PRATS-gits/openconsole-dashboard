import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, 
  Play, 
  Pause, 
  Settings, 
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  DollarSign
} from "lucide-react";

const automationWorkflows = [
  {
    id: 1,
    name: 'Auto-Scaling Policy',
    description: 'Automatically scale resources based on CPU usage',
    enabled: true,
    lastRun: '2 hours ago',
    status: 'active',
    provider: 'aws',
    category: 'performance'
  },
  {
    id: 2,
    name: 'Daily Backup Scheduler',
    description: 'Create backups of critical databases every day at 2 AM',
    enabled: true,
    lastRun: '6 hours ago', 
    status: 'completed',
    provider: 'gcp',
    category: 'backup'
  },
  {
    id: 3,
    name: 'Cost Optimization',
    description: 'Stop unused instances during off-hours',
    enabled: false,
    lastRun: '1 day ago',
    status: 'paused',
    provider: 'azure',
    category: 'cost'
  },
  {
    id: 4,
    name: 'Security Compliance Check',
    description: 'Weekly security scan and compliance verification',
    enabled: true,
    lastRun: '12 hours ago',
    status: 'active', 
    provider: 'aws',
    category: 'security'
  }
];

export default function Automation() {
  const [user, setUser] = useState(null);
  const [workflows, setWorkflows] = useState(automationWorkflows);
  const [activeProvider, setActiveProvider] = useState('aws');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      console.error("Error loading user data");
    }
  };

  const toggleWorkflow = (workflowId) => {
    setWorkflows(prev => prev.map(workflow => 
      workflow.id === workflowId 
        ? { ...workflow, enabled: !workflow.enabled, status: !workflow.enabled ? 'active' : 'paused' }
        : workflow
    ));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'paused':
        return <Pause className="w-4 h-4 text-gray-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-gray-100 text-gray-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'performance':
        return 'bg-blue-100 text-blue-800';
      case 'backup':
        return 'bg-green-100 text-green-800';
      case 'cost':
        return 'bg-purple-100 text-purple-800';
      case 'security':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const activeWorkflows = workflows.filter(w => w.enabled).length;
  const providerWorkflows = workflows.filter(w => w.provider === activeProvider);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Automation</h1>
            <p className="text-gray-600">Automate your cloud operations and workflows</p>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </Button>
        </div>

        {/* Automation Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Active Workflows</p>
                  <p className="text-2xl font-bold">{activeWorkflows}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Play className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Executions Today</p>
                  <p className="text-2xl font-bold">47</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Success Rate</p>
                  <p className="text-2xl font-bold">98.2%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Cost Savings</p>
                  <p className="text-2xl font-bold">$1,247</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Provider Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Filter by provider:</span>
              <div className="flex gap-2">
                {['aws', 'gcp', 'azure'].map(provider => (
                  <Button
                    key={provider}
                    variant={activeProvider === provider ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveProvider(provider)}
                    className={
                      activeProvider === provider 
                        ? (provider === 'aws' ? 'bg-orange-500 hover:bg-orange-600' :
                           provider === 'gcp' ? 'bg-blue-500 hover:bg-blue-600' :
                           'bg-cyan-500 hover:bg-cyan-600')
                        : ''
                    }
                  >
                    {provider.toUpperCase()}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Workflows */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Automation Workflows
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {providerWorkflows.map((workflow) => (
                <div key={workflow.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(workflow.status)}
                      <div>
                        <h3 className="font-semibold">{workflow.name}</h3>
                        <p className="text-sm text-gray-500">{workflow.description}</p>
                      </div>
                    </div>
                    <Switch 
                      checked={workflow.enabled}
                      onCheckedChange={() => toggleWorkflow(workflow.id)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(workflow.status)}>
                        {workflow.status}
                      </Badge>
                      <Badge className={getCategoryColor(workflow.category)}>
                        {workflow.category}
                      </Badge>
                      <span className="text-xs text-gray-500">Last run: {workflow.lastRun}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Executions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Executions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { workflow: 'Auto-Scaling Policy', time: '2 minutes ago', status: 'success', duration: '1.2s' },
                { workflow: 'Daily Backup Scheduler', time: '1 hour ago', status: 'success', duration: '45s' },
                { workflow: 'Cost Optimization', time: '3 hours ago', status: 'failed', duration: '2.1s' },
                { workflow: 'Security Compliance Check', time: '6 hours ago', status: 'success', duration: '12s' }
              ].map((execution, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {execution.status === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    <div>
                      <p className="font-medium text-sm">{execution.workflow}</p>
                      <p className="text-xs text-gray-500">{execution.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      className={execution.status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                    >
                      {execution.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">{execution.duration}</p>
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