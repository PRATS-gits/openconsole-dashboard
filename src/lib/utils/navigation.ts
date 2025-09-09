/**
 * Navigation Utilities - Base44 Compatible Routing System
 * OpenConsole Dashboard - Multi-Cloud Management Platform
 * 
 * Features:
 * - Base44 createPageUrl compatibility
 * - Astro routing integration
 * - Dynamic page URL generation
 * - Route validation and management
 */

// Page mapping for Astro file-based routing
const pageRoutes = {
  'Dashboard': '/',
  'Resources': '/resources',
  'Workflows': '/workflows', 
  'Monitoring': '/monitoring',
  'Security': '/security',
  'Automation': '/automation',
  'Costs': '/costs',
  'Settings': '/settings',
  'WorkflowBuilder': '/workflows/builder',
  
  // Admin routes
  'AdminDashboard': '/admin',
  'UserAccounts': '/admin/accounts',
  'RolesPermissions': '/admin/roles',
  'SecurityAudit': '/admin/security',
  'SystemSettings': '/admin/system',
  
  // Resource sub-routes
  'ResourcesCompute': '/resources/compute',
  'ResourcesStorage': '/resources/storage',
  'ResourcesDatabases': '/resources/databases',
  'ResourcesNetwork': '/resources/network',
  'ResourcesTable': '/resources/table'
};

/**
 * Create page URL - Base44 API compatibility
 * Converts page names to Astro routes
 */
export function createPageUrl(pageName: string): string {
  const route = pageRoutes[pageName as keyof typeof pageRoutes];
  
  if (!route) {
    console.warn(`Unknown page name: ${pageName}`);
    return '/'; // Default to dashboard
  }
  
  return route;
}

/**
 * Get current page name from pathname
 */
export function getCurrentPageName(pathname: string): string {
  // Remove trailing slash for consistency
  const normalizedPath = pathname.endsWith('/') && pathname !== '/' 
    ? pathname.slice(0, -1) 
    : pathname;
    
  // Find matching page name
  for (const [pageName, route] of Object.entries(pageRoutes)) {
    if (route === normalizedPath) {
      return pageName;
    }
  }
  
  // Default to Dashboard for unknown routes
  return 'Dashboard';
}

/**
 * Check if current path matches route
 */
export function isActivePage(currentPath: string, targetRoute: string): boolean {
  const normalizedCurrent = currentPath.endsWith('/') && currentPath !== '/' 
    ? currentPath.slice(0, -1) 
    : currentPath;
  const normalizedTarget = targetRoute.endsWith('/') && targetRoute !== '/' 
    ? targetRoute.slice(0, -1) 
    : targetRoute;
    
  return normalizedCurrent === normalizedTarget;
}

/**
 * Check if current path starts with route (for nested routes)
 */
export function isActiveSection(currentPath: string, sectionRoute: string): boolean {
  const normalizedCurrent = currentPath.endsWith('/') && currentPath !== '/' 
    ? currentPath.slice(0, -1) 
    : currentPath;
  const normalizedSection = sectionRoute.endsWith('/') && sectionRoute !== '/' 
    ? sectionRoute.slice(0, -1) 
    : sectionRoute;
    
  return normalizedCurrent.startsWith(normalizedSection);
}

/**
 * Get breadcrumb navigation for current path
 */
export function getBreadcrumbs(pathname: string): Array<{name: string, url: string}> {
  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs: Array<{name: string, url: string}> = [
    { name: 'Dashboard', url: '/' }
  ];
  
  let currentPath = '';
  
  for (const segment of segments) {
    currentPath += `/${segment}`;
    const pageName = getCurrentPageName(currentPath);
    
    if (pageName !== 'Dashboard') {
      breadcrumbs.push({
        name: pageName,
        url: currentPath
      });
    }
  }
  
  return breadcrumbs;
}

/**
 * Validate if route exists
 */
export function isValidRoute(route: string): boolean {
  return Object.values(pageRoutes).includes(route);
}

/**
 * Get all available routes
 */
export function getAllRoutes(): typeof pageRoutes {
  return pageRoutes;
}

/**
 * Navigate to page (client-side navigation utility)
 */
export function navigateToPage(pageName: string): void {
  const url = createPageUrl(pageName);
  
  if (typeof window !== 'undefined') {
    window.location.href = url;
  }
}

/**
 * Get route parameters from pathname
 */
export function getRouteParams(pathname: string): Record<string, string> {
  const segments = pathname.split('/').filter(Boolean);
  const params: Record<string, string> = {};
  
  // Handle dynamic routes like /resources/[id]
  if (segments.length > 2) {
    params.id = segments[segments.length - 1];
  }
  
  return params;
}

export default {
  createPageUrl,
  getCurrentPageName,
  isActivePage,
  isActiveSection,
  getBreadcrumbs,
  isValidRoute,
  getAllRoutes,
  navigateToPage,
  getRouteParams
};
