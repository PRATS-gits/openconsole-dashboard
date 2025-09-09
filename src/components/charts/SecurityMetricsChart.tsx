import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, RadialBarChart, RadialBar } from 'recharts';
import { motion } from 'framer-motion';

// Mock data for security metrics
const securityTrendData = [
  { date: '01/08', score: 98.5, threats: 3, vulnerabilities: 12 },
  { date: '01/15', score: 97.8, threats: 5, vulnerabilities: 15 },
  { date: '01/22', score: 98.2, threats: 2, vulnerabilities: 11 },
  { date: '01/29', score: 98.7, threats: 1, vulnerabilities: 8 },
  { date: '02/05', score: 98.3, threats: 4, vulnerabilities: 14 },
  { date: '02/12', score: 98.9, threats: 2, vulnerabilities: 7 },
  { date: '02/19', score: 98.5, threats: 2, vulnerabilities: 14 },
];

const complianceData = [
  { framework: 'SOC 2', score: 98.5, color: '#00C49F' },
  { framework: 'ISO 27001', score: 95.2, color: '#0088FE' },
  { framework: 'PCI DSS', score: 99.1, color: '#FFBB28' },
  { framework: 'HIPAA', score: 97.8, color: '#FF8042' },
];

const threatCategories = [
  { category: 'Malware', incidents: 3, severity: 'High', trend: '+15%' },
  { category: 'Phishing', incidents: 7, severity: 'Medium', trend: '-23%' },
  { category: 'DDoS', incidents: 1, severity: 'Critical', trend: '-50%' },
  { category: 'Data Breach', incidents: 0, severity: 'Critical', trend: '0%' },
  { category: 'Insider Threat', incidents: 2, severity: 'Medium', trend: '+100%' },
];

interface SecurityMetricsChartProps {
  className?: string;
}

const SecurityMetricsChart: React.FC<SecurityMetricsChartProps> = ({ className = '' }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'High': return 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/20';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      default: return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
    }
  };

  const getTrendColor = (trend: string) => {
    if (trend.startsWith('+')) return 'text-red-600 dark:text-red-400';
    if (trend.startsWith('-')) return 'text-green-600 dark:text-green-400';
    return 'text-gray-600 dark:text-gray-400';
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
              {`${entry.dataKey}: ${entry.value}${entry.dataKey === 'score' ? '%' : ''}`}
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Security Score Trend */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Security Score Trends
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Overall security posture over the last 8 weeks
          </p>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={securityTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                domain={['dataMin - 1', 'dataMax + 1']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#00C49F"
                strokeWidth={3}
                dot={{ fill: '#00C49F', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: '#00C49F', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">98.5%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Score</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">+0.2%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Change</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">2</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Active Threats</p>
          </div>
        </div>
      </motion.div>

      {/* Compliance Framework Status */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Compliance Framework Status
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Current compliance scores across security frameworks
          </p>
        </div>
        
        <div className="space-y-4">
          {complianceData.map((framework, index) => (
            <motion.div
              key={framework.framework}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: framework.color }}
                />
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {framework.framework}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Compliance Score
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {framework.score}%
                </p>
                <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-1">
                  <motion.div 
                    className="h-2 rounded-full"
                    style={{ backgroundColor: framework.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${framework.score}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Threat Intelligence */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            🛡️ Threat Intelligence Dashboard
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Security incident analysis by threat category
          </p>
        </div>
        
        <div className="grid gap-4">
          {threatCategories.map((threat, index) => (
            <motion.div
              key={threat.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {threat.incidents}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">incidents</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {threat.category}
                  </p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(threat.severity)}`}>
                    {threat.severity}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${getTrendColor(threat.trend)}`}>
                  {threat.trend}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">vs last month</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Security Alerts Timeline */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-6 rounded-lg border border-red-200 dark:border-red-700"
      >
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-100">
            🚨 Recent Security Alerts
          </h3>
          <p className="text-sm text-red-700 dark:text-red-300">
            Critical security events requiring attention
          </p>
        </div>
        
        <div className="space-y-3">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border-l-4 border-red-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  Unusual login activity detected
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Multiple failed login attempts from IP: 192.168.1.100
                </p>
                <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
              </div>
              <span className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 px-2 py-1 rounded-full text-xs font-medium">
                High Risk
              </span>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border-l-4 border-yellow-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  SSL certificate expiring soon
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Certificate for api.company.com expires in 7 days
                </p>
                <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
              </div>
              <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 px-2 py-1 rounded-full text-xs font-medium">
                Medium Risk
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SecurityMetricsChart;
