import React, { useState, useEffect } from "react";
import { CloudResource } from "@/entities/CloudResource";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Lock, 
  Key,
  Eye,
  Scan
} from "lucide-react";
import ProviderSwitcher from "../components/dashboard/ProviderSwitcher";

const complianceFrameworks = [
  { name: 'SOC 2', status: 'compliant', score: 95 },
  { name: 'GDPR', status: 'warning', score: 78 },
  { name: 'HIPAA', status: 'non_compliant', score: 45 },
  { name: 'PCI DSS', status: 'compliant', score: 92 }
];

const securityChecks = [
  { name: 'Encryption at Rest', passed: true, critical: true },
  { name: 'Encryption in Transit', passed: true, critical: true },
  { name: 'Multi-Factor Authentication', passed: false, critical: true },
  { name: 'Access Logging', passed: true, critical: false },
  { name: 'Regular Backups', passed: true, critical: false },
  { name: 'Vulnerability Scanning', passed: false, critical: false }
];

export default function Security() {
  const [resources, setResources] = useState([]);
  const [activeProvider, setActiveProvider] = useState('aws');
  const [scanningInProgress, setScanningInProgress] = useState(false);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    const data = await CloudResource.list('-created_date');
    setResources(data);
  };

  const getResourceCounts = () => {
    const counts = { aws: 0, gcp: 0, azure: 0 };
    resources.forEach(resource => {
      counts[resource.provider]++;
    });
    return counts;
  };

  const getSecurityScore = () => {
    const totalChecks = securityChecks.length;
    const passedChecks = securityChecks.filter(check => check.passed).length;
    return Math.round((passedChecks / totalChecks) * 100);
  };

  const runSecurityScan = () => {
    setScanningInProgress(true);
    setTimeout(() => {
      setScanningInProgress(false);
    }, 5000);
  };

  const securityScore = getSecurityScore();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Security Dashboard</h1>
            <p className="text-gray-600">Monitor compliance and security posture</p>
          </div>
          <Button 
            onClick={runSecurityScan}
            disabled={scanningInProgress}
            className="bg-red-600 hover:bg-red-700"
          >
            <Scan className="w-4 h-4 mr-2" />
            {scanningInProgress ? 'Scanning...' : 'Run Security Scan'}
          </Button>
        </div>

        {/* Provider Switcher */}
        <ProviderSwitcher 
          activeProvider={activeProvider}
          onProviderChange={setActiveProvider}
          resourceCounts={getResourceCounts()}
        />

        {/* Security Score */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Overall Security Score</h3>
                <p className="text-sm text-gray-600">Based on security checks and compliance</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-1">{securityScore}</div>
                <div className="text-sm text-gray-500">/ 100</div>
              </div>
            </div>
            <Progress value={securityScore} className="mt-4 h-3" />
          </CardContent>
        </Card>

        {/* Compliance & Security Checks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Compliance Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {complianceFrameworks.map((framework) => (
                <div key={framework.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {framework.status === 'compliant' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : framework.status === 'warning' ? (
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                    <span className="font-medium">{framework.name}</span>
                  </div>
                  <div className="text-right">
                    <Badge 
                      className={
                        framework.status === 'compliant' ? 'bg-green-100 text-green-800' :
                        framework.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }
                    >
                      {framework.status.replace('_', ' ')}
                    </Badge>
                    <p className="text-sm text-gray-500 mt-1">{framework.score}%</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Security Checks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {securityChecks.map((check) => (
                <div key={check.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {check.passed ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <div>
                      <span className="font-medium text-sm">{check.name}</span>
                      {check.critical && (
                        <Badge variant="outline" className="ml-2 text-xs bg-red-50 text-red-600">
                          Critical
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Badge 
                    variant={check.passed ? "outline" : "destructive"}
                    className={check.passed ? "text-green-600" : ""}
                  >
                    {check.passed ? 'Pass' : 'Fail'}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Security Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="w-5 h-5" />
              Security Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  priority: 'high',
                  title: 'Enable Multi-Factor Authentication',
                  description: 'Add an extra layer of security to your cloud accounts'
                },
                {
                  priority: 'medium', 
                  title: 'Update Security Groups',
                  description: 'Review and tighten network access rules'
                },
                {
                  priority: 'low',
                  title: 'Schedule Vulnerability Scans',
                  description: 'Set up automated security assessments'
                }
              ].map((rec, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      rec.priority === 'high' ? 'bg-red-500' :
                      rec.priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`} />
                    <div>
                      <p className="font-medium">{rec.title}</p>
                      <p className="text-sm text-gray-500">{rec.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Review
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}