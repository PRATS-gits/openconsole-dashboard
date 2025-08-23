import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Shield, 
  Key, 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Users, 
  Settings,
  Eye,
  Copy,
  UserCheck,
  Lock,
  Unlock,
  Crown,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { roles, permissions, users } from '@/data/admin-data';
import type { Role, Permission } from '@/types/admin';

const roleColors = {
  'super_admin': 'bg-purple-100 text-purple-800 border-purple-200',
  'admin': 'bg-blue-100 text-blue-800 border-blue-200',
  'editor': 'bg-green-100 text-green-800 border-green-200',
  'viewer': 'bg-gray-100 text-gray-800 border-gray-200',
  'guest': 'bg-orange-100 text-orange-800 border-orange-200'
};

const permissionCategories = {
  'user-management': { name: 'User Management', icon: Users, color: 'text-blue-600' },
  'system-admin': { name: 'System Administration', icon: Settings, color: 'text-purple-600' },
  'resource-management': { name: 'Resource Management', icon: Shield, color: 'text-green-600' },
  'monitoring': { name: 'Monitoring & Analytics', icon: Eye, color: 'text-orange-600' },
  'security': { name: 'Security & Audit', icon: Lock, color: 'text-red-600' }
};

export default function RolesPermissionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState('roles');

  // Filter roles based on search
  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get permissions by category
  const permissionsByCategory = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  // Get user count for each role
  const getUserCountForRole = (roleId: string) => {
    return users.filter(user => user.role === roleId).length;
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <Shield className="h-8 w-8" />
          Roles & Permissions
        </h1>
        <p className="text-muted-foreground">
          Manage user roles and access control permissions
        </p>
      </div>

      <div className="space-y-6">
        {/* Role Statistics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{roles.length}</div>
                  <div className="text-xs text-muted-foreground">Total Roles</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{permissions.length}</div>
                  <div className="text-xs text-muted-foreground">Permissions</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold">{users.length}</div>
                  <div className="text-xs text-muted-foreground">Assigned Users</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold">
                    {users.filter(u => u.role === 'super_admin' || u.role === 'admin').length}
                  </div>
                  <div className="text-xs text-muted-foreground">Admin Users</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="roles">Role Management</TabsTrigger>
            <TabsTrigger value="permissions">Permission Matrix</TabsTrigger>
          </TabsList>

          {/* Roles Tab */}
          <TabsContent value="roles" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Role Management
                    </CardTitle>
                    <CardDescription>
                      Create and manage user roles with specific permissions
                    </CardDescription>
                  </div>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Role
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search roles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Roles Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Role</TableHead>
                        <TableHead>Users</TableHead>
                        <TableHead>Permissions</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[50px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRoles.map((role) => (
                        <TableRow key={role.id}>
                          <TableCell>
                            <div>
                              <div className="flex items-center gap-2">
                                <Badge className={roleColors[role.id as keyof typeof roleColors]}>
                                  {role.name}
                                </Badge>
                                {role.isDefault && (
                                  <Badge variant="outline" className="text-xs">
                                    Default
                                  </Badge>
                                )}
                              </div>
                              <div className="text-sm text-muted-foreground mt-1">
                                {role.description}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{getUserCountForRole(role.id)}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {role.permissions.length} permissions
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={role.isActive ? 'default' : 'secondary'}>
                              {role.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem 
                                  className="gap-2"
                                  onClick={() => setSelectedRole(role)}
                                >
                                  <Eye className="h-4 w-4" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="gap-2">
                                  <Edit className="h-4 w-4" />
                                  Edit Role
                                </DropdownMenuItem>
                                <DropdownMenuItem className="gap-2">
                                  <Copy className="h-4 w-4" />
                                  Duplicate Role
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="gap-2">
                                  {role.isActive ? (
                                    <>
                                      <XCircle className="h-4 w-4" />
                                      Deactivate
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle className="h-4 w-4" />
                                      Activate
                                    </>
                                  )}
                                </DropdownMenuItem>
                                {!role.isDefault && (
                                  <>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="gap-2 text-red-600">
                                      <Trash2 className="h-4 w-4" />
                                      Delete Role
                                    </DropdownMenuItem>
                                  </>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Role Details */}
            {selectedRole && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {selectedRole.name} - Permissions
                  </CardTitle>
                  <CardDescription>
                    {selectedRole.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    {Object.entries(permissionsByCategory).map(([category, categoryPermissions]) => {
                      const categoryInfo = permissionCategories[category as keyof typeof permissionCategories];
                      const Icon = categoryInfo?.icon || Shield;
                      
                      return (
                        <div key={category} className="space-y-3">
                          <div className="flex items-center gap-2 font-medium">
                            <Icon className={`h-4 w-4 ${categoryInfo?.color || 'text-muted-foreground'}`} />
                            {categoryInfo?.name || category}
                          </div>
                          <div className="space-y-2 pl-6">
                            {categoryPermissions.map((permission) => (
                              <div key={permission.id} className="flex items-center gap-2">
                                <Checkbox 
                                  checked={selectedRole.permissions.some(p => p.id === permission.id)}
                                  disabled
                                />
                                <div>
                                  <div className="text-sm font-medium">{permission.name}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {permission.description}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Permission Matrix Tab */}
          <TabsContent value="permissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Permission Matrix
                </CardTitle>
                <CardDescription>
                  Overview of permissions across all roles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(permissionsByCategory).map(([category, categoryPermissions]) => {
                    const categoryInfo = permissionCategories[category as keyof typeof permissionCategories];
                    const Icon = categoryInfo?.icon || Shield;
                    
                    return (
                      <div key={category}>
                        <div className="flex items-center gap-2 font-medium mb-4">
                          <Icon className={`h-5 w-5 ${categoryInfo?.color || 'text-muted-foreground'}`} />
                          {categoryInfo?.name || category}
                        </div>
                        
                        <div className="border rounded-lg overflow-hidden">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-[300px]">Permission</TableHead>
                                {roles.map(role => (
                                  <TableHead key={role.id} className="text-center">
                                    <Badge className={roleColors[role.id as keyof typeof roleColors]}>
                                      {role.name}
                                    </Badge>
                                  </TableHead>
                                ))}
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {categoryPermissions.map((permission) => (
                                <TableRow key={permission.id}>
                                  <TableCell>
                                    <div>
                                      <div className="font-medium">{permission.name}</div>
                                      <div className="text-sm text-muted-foreground">
                                        {permission.description}
                                      </div>
                                    </div>
                                  </TableCell>
                                  {roles.map(role => (
                                    <TableCell key={role.id} className="text-center">
                                      {role.permissions.some(p => p.id === permission.id) ? (
                                        <CheckCircle className="h-5 w-5 text-green-600 mx-auto" />
                                      ) : (
                                        <XCircle className="h-5 w-5 text-gray-300 mx-auto" />
                                      )}
                                    </TableCell>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}