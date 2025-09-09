/**
 * User Entity - Base44 Compatible User Management System
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Role-based access control (admin, manager, viewer)
 * - User preferences (theme, preferred_provider)
 * - Authentication state management
 * - Base44 API compatibility layer
 */

export interface UserRole {
  id: string;
  name: 'admin' | 'manager' | 'viewer';
  permissions: string[];
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  preferred_provider: 'aws' | 'gcp' | 'azure';
  notifications_enabled: boolean;
  dashboard_layout: 'compact' | 'standard' | 'detailed';
}

export interface UserEntity {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'manager' | 'viewer';
  preferences: UserPreferences;
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
  last_login: Date;
  is_active: boolean;
}

// Mock user data for development
const mockUsers: UserEntity[] = [
  {
    id: 'user-1',
    email: 'admin@openconsole.dev',
    full_name: 'OpenConsole Admin',
    role: 'admin',
    preferences: {
      theme: 'light',
      preferred_provider: 'aws',
      notifications_enabled: true,
      dashboard_layout: 'standard'
    },
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2025-09-04'),
    last_login: new Date('2025-09-04'),
    is_active: true
  },
  {
    id: 'user-2',
    email: 'manager@openconsole.dev',
    full_name: 'Cloud Manager',
    role: 'manager',
    preferences: {
      theme: 'dark',
      preferred_provider: 'gcp',
      notifications_enabled: true,
      dashboard_layout: 'detailed'
    },
    created_at: new Date('2024-02-01'),
    updated_at: new Date('2025-09-04'),
    last_login: new Date('2025-09-04'),
    is_active: true
  },
  {
    id: 'user-3',
    email: 'viewer@openconsole.dev',
    full_name: 'Cloud Viewer',
    role: 'viewer',
    preferences: {
      theme: 'light',
      preferred_provider: 'azure',
      notifications_enabled: false,
      dashboard_layout: 'compact'
    },
    created_at: new Date('2024-03-01'),
    updated_at: new Date('2025-09-04'),
    last_login: new Date('2025-09-04'),
    is_active: true
  }
];

// Base44 compatible User class
export class User {
  /**
   * Get current authenticated user
   * Base44 API: User.me()
   */
  static async me(): Promise<UserEntity> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // For demo purposes, return the admin user
    // In production, this would check authentication state
    const currentUser = mockUsers[0]; // Admin user
    
    if (!currentUser) {
      throw new Error('User not authenticated');
    }
    
    return currentUser;
  }

  /**
   * Update current user data
   * Base44 API: User.updateMyUserData(data)
   */
  static async updateMyUserData(updates: Partial<UserPreferences>): Promise<UserEntity> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const currentUser = await User.me();
    const updatedUser: UserEntity = {
      ...currentUser,
      preferences: {
        ...currentUser.preferences,
        ...updates
      },
      updated_at: new Date()
    };

    // In production, this would make an API call
    console.log('User preferences updated:', updates);
    
    return updatedUser;
  }

  /**
   * Logout current user
   * Base44 API: User.logout()
   */
  static async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // In production, this would clear authentication state
    console.log('User logged out');
    
    // Redirect to login page (for demo purposes, just log)
    if (typeof window !== 'undefined') {
      // In a real app, redirect to authentication page
      console.log('Redirecting to login page...');
    }
  }

  /**
   * Check if user has specific permission
   */
  static hasPermission(user: UserEntity, permission: string): boolean {
    const rolePermissions = {
      admin: ['read', 'write', 'delete', 'manage_users', 'manage_system'],
      manager: ['read', 'write', 'manage_resources'],
      viewer: ['read']
    };

    return rolePermissions[user.role]?.includes(permission) ?? false;
  }

  /**
   * Get all users (admin only)
   */
  static async list(): Promise<UserEntity[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const currentUser = await User.me();
    if (currentUser.role !== 'admin') {
      throw new Error('Insufficient permissions');
    }
    
    return mockUsers;
  }
}

// Export for compatibility
export default User;
