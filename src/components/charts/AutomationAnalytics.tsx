import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

// Mock data for automation analytics
const executionData = [
  { week: 'Week 1', successful: 45, failed: 3, total: 48 },
  { week: 'Week 2', successful: 52, failed: 2, total: 54 },
  { week: 'Week 3', successful: 38, failed: 5, total: 43 },
  { week: 'Week 4', successful: 47, failed: 1, total: 48 },
  { week: 'Week 5', successful: 55, failed: 2, total: 57 },
  { week: 'Week 6', successful: 49, failed: 4, total: 53 },
  { week: 'Week 7', successful: 58, failed: 1, total: 59 },
];

const timeSavingsData = [
  { month: 'Jan', hours: 120, cost: 4800 },
  { month: 'Feb', hours: 145, cost: 5800 },
  { month: 'Mar', hours: 167, cost: 6680 },
  { month: 'Apr', hours: 189, cost: 7560 },
  { month: 'May', hours: 234, cost: 9360 },
  { month: 'Jun', hours: 247, cost: 9880 },
];

const workflowTypes = [
  { name: 'Deployment', executions: 145, color: '#0088FE' },
  { name: 'Backup', executions: 89, color: '#00C49F' },
  { name: 'Monitoring', executions: 67, color: '#FFBB28' },
  { name: 'Security', executions: 34, color: '#FF8042' },
  { name: 'Cleanup', executions: 23, color: '#8884D8' },
];

const recentExecutions = [
  { 
    id: 'WF-001', 
    name: 'Daily Backup Automation', 
    status: 'completed', 
    duration: '2m 45s', 
    time: '2 hours ago',
    savings: '$125'
  },
  { 
    id: 'WF-002', 
    name: 'Security Patch Deployment', 
    status: 'running', 
    duration: '5m 12s', 
    time: 'Running',
    savings: '$340'
  },
  { 
    id: 'WF-003', 
    name: 'Resource Cleanup', 
    status: 'failed', 
    duration: '1m 23s', 
    time: '4 hours ago',
    savings: '$0'
  },
  { 
    id: 'WF-004', 
    name: 'Performance Monitoring', 
    status: 'completed', 
    duration: '3m 56s', 
    time: '6 hours ago',
    savings: '$89'
  },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

interface AutomationAnalyticsProps {
  className?: string;
}

const AutomationAnalytics: React.FC<AutomationAnalyticsProps> = ({ className = '' }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'running': return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20';
      case 'failed': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✅';
      case 'running': return '🔄';
      case 'failed': return '❌';
      default: return '⏸️';
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
        >
          <p className="font-medium text-gray-900 dark:text-gray-100">{`${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}`}
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Execution Success Rate */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Workflow Execution Success Rate
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Weekly automation execution statistics
          </p>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={executionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis 
                dataKey="week" 
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="successful" fill="#00C49F" name="Successful" />
              <Bar dataKey="failed" fill="#FF8042" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 grid grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">98.7%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">358</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Executions</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">353</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Successful</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">5</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Failed</p>
          </div>
        </div>
      </motion.div>

      {/* Time and Cost Savings */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Time & Cost Savings Trends
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Cumulative automation benefits over 6 months
          </p>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeSavingsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis 
                dataKey="month" 
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                yAxisId="hours"
                orientation="left"
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                yAxisId="cost"
                orientation="right"
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'hours' ? `${value} hours` : `$${value}`,
                  name === 'hours' ? 'Time Saved' : 'Cost Saved'
                ]}
              />
              <Line
                yAxisId="hours"
                type="monotone"
                dataKey="hours"
                stroke="#0088FE"
                strokeWidth={3}
                dot={{ fill: '#0088FE', strokeWidth: 2, r: 6 }}
                name="hours"
              />
              <Line
                yAxisId="cost"
                type="monotone"
                dataKey="cost"
                stroke="#00C49F"
                strokeWidth={3}
                dot={{ fill: '#00C49F', strokeWidth: 2, r: 6 }}
                name="cost"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Workflow Type Distribution */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Workflow Type Distribution
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Executions by workflow category this month
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="h-64 w-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={workflowTypes}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="executions"
                  label={({ name, executions }) => `${name}: ${executions}`}
                >
                  {workflowTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 space-y-3">
            {workflowTypes.map((workflow, index) => (
              <motion.div
                key={workflow.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: workflow.color }}
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {workflow.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Workflow Category
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    {workflow.executions}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">executions</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Recent Execution History */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            🚀 Recent Execution History
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Latest workflow executions and their performance
          </p>
        </div>
        
        <div className="space-y-3">
          {recentExecutions.map((execution, index) => (
            <motion.div
              key={execution.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-2xl">
                  {getStatusIcon(execution.status)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {execution.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ID: {execution.id} • Duration: {execution.duration}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    {execution.savings}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">saved</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(execution.status)}`}>
                    {execution.status}
                  </span>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {execution.time}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-6 rounded-lg border border-green-200 dark:border-green-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
            📊 Performance Highlights
          </h3>
          <p className="text-sm text-green-700 dark:text-green-300">
            Key automation performance indicators
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-4">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">247h</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Time Saved</p>
              <p className="text-xs text-gray-500 mt-1">This month</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">$9,880</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Cost Savings</p>
              <p className="text-xs text-gray-500 mt-1">This month</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">34</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Workflows</p>
              <p className="text-xs text-gray-500 mt-1">Currently running</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">2.3m</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Execution</p>
              <p className="text-xs text-gray-500 mt-1">Duration</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AutomationAnalytics;
