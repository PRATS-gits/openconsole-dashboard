import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon, 
  User as UserIcon,
  Bell,
  Shield,
  Cloud,
  Save,
  Key
} from "lucide-react";

export default function Settings() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
      setFormData({
        full_name: userData.full_name || '',
        email: userData.email || '',
        preferred_provider: userData.preferred_provider || 'aws',
        theme: userData.theme || 'light',
        provider_access: userData.provider_access || ['aws', 'gcp', 'azure']
      });
    } catch (error) {
      console.error("Error loading user data");
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await User.updateMyUserData(formData);
      window.location.reload(); // Refresh to apply theme changes
    } catch (error) {
      console.error("Error saving settings");
    }
    setSaving(false);
  };

  const handleProviderAccessChange = (provider, enabled) => {
    setFormData(prev => ({
      ...prev,
      provider_access: enabled 
        ? [...prev.provider_access, provider]
        : prev.provider_access.filter(p => p !== provider)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="grid gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
            <p className="text-gray-600">Manage your account and preferences</p>
          </div>
          <Button 
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>

        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              User Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  value={formData.email}
                  disabled
                  placeholder="Email address"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Account Role</p>
                <p className="text-sm text-gray-500">Your current permission level</p>
              </div>
              <Badge className={
                user?.role === 'admin' ? 'bg-red-100 text-red-800' :
                user?.role === 'manager' ? 'bg-blue-100 text-blue-800' :
                'bg-green-100 text-green-800'
              }>
                {user?.role}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Cloud Provider Access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="w-5 h-5" />
              Cloud Provider Access
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Preferred Provider</Label>
              <Select
                value={formData.preferred_provider}
                onValueChange={(value) => setFormData(prev => ({ ...prev, preferred_provider: value }))}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aws">Amazon Web Services</SelectItem>
                  <SelectItem value="gcp">Google Cloud Platform</SelectItem>
                  <SelectItem value="azure">Microsoft Azure</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Provider Permissions</Label>
              {['aws', 'gcp', 'azure'].map(provider => (
                <div key={provider} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      provider === 'aws' ? 'bg-orange-500' :
                      provider === 'gcp' ? 'bg-blue-500' : 'bg-cyan-500'
                    }`} />
                    <div>
                      <p className="font-medium">
                        {provider === 'aws' ? 'Amazon Web Services' :
                         provider === 'gcp' ? 'Google Cloud Platform' : 'Microsoft Azure'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formData.provider_access?.includes(provider) ? 'Full access enabled' : 'Access disabled'}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.provider_access?.includes(provider)}
                    onCheckedChange={(enabled) => handleProviderAccessChange(provider, enabled)}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-gray-500">Toggle between light and dark theme</p>
              </div>
              <Switch
                checked={formData.theme === 'dark'}
                onCheckedChange={(enabled) => setFormData(prev => ({ ...prev, theme: enabled ? 'dark' : 'light' }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security & Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-500">Receive alerts and updates via email</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Security Alerts</p>
                <p className="text-sm text-gray-500">Get notified of security issues</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Key className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-900">API Keys</p>
                  <p className="text-sm text-blue-700">Manage your cloud provider API keys</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700">
                Manage Keys
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}