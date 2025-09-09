import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

// Mock data for cost trends (replace with real data)
const costTrendData = [
  { month: 'Jan', AWS: 4000, Azure: 2400, GCP: 1600, total: 8000 },
  { month: 'Feb', AWS: 3000, Azure: 1398, GCP: 2200, total: 6598 },
  { month: 'Mar', AWS: 2000, Azure: 3800, GCP: 2290, total: 8090 },
  { month: 'Apr', AWS: 2780, Azure: 3908, GCP: 2000, total: 8688 },
  { month: 'May', AWS: 1890, Azure: 4800, GCP: 2181, total: 8871 },
  { month: 'Jun', AWS: 2390, Azure: 3800, GCP: 2500, total: 8690 },
  { month: 'Jul', AWS: 3490, Azure: 4300, GCP: 2100, total: 9890 },
];

const providerBreakdown = [
  { name: 'AWS', value: 45.2, amount: 11250, color: '#FF8042' },
  { name: 'Azure', value: 32.1, amount: 8025, color: '#00C49F' },
  { name: 'GCP', value: 22.7, amount: 5675, color: '#FFBB28' },
];

const COLORS = ['#FF8042', '#00C49F', '#FFBB28'];

interface CostTrendChartProps {
  className?: string;
}

const CostTrendChart: React.FC<CostTrendChartProps> = ({ className = '' }) => {
  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;
  
  const formatTooltipValue = (value: number, name: string) => {
    return [`$${value.toLocaleString()}`, name];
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
              {`${entry.dataKey}: $${entry.value.toLocaleString()}`}
            </p>
          ))}
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 border-t pt-1 mt-1">
            Total: {formatCurrency(payload.reduce((sum: number, entry: any) => sum + entry.value, 0))}
          </p>
        </motion.div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
        >
          <p className="font-medium text-gray-900 dark:text-gray-100">{data.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {data.value}% ({formatCurrency(data.amount)})
          </p>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Monthly Cost Trends */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Monthly Cost Trends
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Cloud provider spending over the last 7 months
          </p>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={costTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis 
                dataKey="month" 
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={formatCurrency}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="AWS"
                stackId="1"
                stroke="#FF8042"
                fill="#FF8042"
                fillOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="Azure"
                stackId="1"
                stroke="#00C49F"
                fill="#00C49F"
                fillOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="GCP"
                stackId="1"
                stroke="#FFBB28"
                fill="#FFBB28"
                fillOpacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Provider Cost Breakdown */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Provider Cost Breakdown
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Current month distribution by cloud provider
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="h-64 w-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={providerBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {providerBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 space-y-3">
            {providerBreakdown.map((provider, index) => (
              <motion.div
                key={provider.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: provider.color }}
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {provider.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {provider.value}% of total spend
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    {formatCurrency(provider.amount)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Cost Optimization Recommendations */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
            💡 Cost Optimization Opportunities
          </h3>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Potential savings identified by our AI analysis
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">$2,450</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Potential Monthly Savings</p>
              <p className="text-xs text-gray-500 mt-1">Right-sizing EC2 instances</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">23%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Optimization Score</p>
              <p className="text-xs text-gray-500 mt-1">Reserved instance utilization</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">8</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Idle Resources</p>
              <p className="text-xs text-gray-500 mt-1">Candidates for termination</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default CostTrendChart;
