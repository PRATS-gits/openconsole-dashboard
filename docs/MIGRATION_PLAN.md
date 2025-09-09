# OpenConsole Dashboard - Astro to Vite+React Migration Plan

> **Created:** September 9, 2025  
> **Migration Target:** Vite + React + TypeScript + Tailwind CSS + Shadcn/UI  
> **Status:** 🎯 **READY FOR EXECUTION**  
> **Estimated Duration:** 6-8 hours (with systematic approach)

## 📋 Migration Overview

### **Migration Goals**
- **From:** Astro 5.12.9 with React Islands → **To:** Pure Vite + React SPA
- **Preserve:** All UI components, Tailwind configuration, TypeScript setup
- **Enhance:** Modern React Router v7, optimized build system, better DX
- **Maintain:** base44/ folder (advanced components), existing functionality

### **Latest Technology Stack (September 2025)**
- **Vite:** 6.x (Latest stable with enhanced HMR)
- **React:** 19.1.1 (Already latest)
- **TypeScript:** 5.6+ (Latest stable)
- **Tailwind CSS:** 4.1.11 (Latest with native CSS support)
- **React Router:** 7.x (Latest with enhanced data loading)
- **Shadcn/UI:** Latest registry with Vite integration

## 🚨 Pre-Migration Safety Checklist

### **CRITICAL: Complete This First**
- [ ] **Create Backup Branch:** `git checkout -b astro-backup && git push origin astro-backup`
- [ ] **Document Environment:** Save Node.js/npm versions to `MIGRATION_ENVIRONMENT.txt`
- [ ] **Test Current Build:** Verify `npm run dev` and `npm run build` work
- [ ] **Commit All Changes:** Ensure clean working directory
- [ ] **Read Backup Documentation:** Review `ASTRO_TO_VITE_MIGRATION_BACKUP.md`

## 🎯 Migration Phases

---

## **Phase 1: Environment Setup & New Vite Project** ⏱️ 30 minutes

### **Step 1.1: Create Clean Vite+React Project**
```bash
# In parent directory, create new Vite project
npm create vite@latest openconsole-vite-temp -- --template react-ts
cd openconsole-vite-temp
npm install

# Test the scaffolded project
npm run dev
```

### **Step 1.2: Install Required Dependencies**
```bash
# Core UI and utility libraries
npm install @radix-ui/react-avatar @radix-ui/react-collapsible @radix-ui/react-context-menu
npm install @radix-ui/react-dropdown-menu @radix-ui/react-icons @radix-ui/react-scroll-area
npm install @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slot
npm install @radix-ui/react-tabs @radix-ui/react-use-controllable-state

# Advanced components and interactions
npm install @tanstack/react-table @xyflow/react @dnd-kit/core @dnd-kit/modifiers
npm install @dnd-kit/sortable @dnd-kit/utilities @hello-pangea/dnd

# Charts and visualization
npm install chart.js react-chartjs-2 recharts @tremor/react

# Utilities and state management
npm install jotai framer-motion class-variance-authority clsx tailwind-merge
npm install cmdk date-fns lodash.throttle react-hook-form react-day-picker
npm install sonner tunnel-rat react-spring @uidotdev/usehooks

# Dev dependencies
npm install -D @types/lodash.throttle @types/node
```

### **Step 1.3: Setup Tailwind CSS (Latest v4 Method)**
```bash
# Install Tailwind CSS v4
npm install tailwindcss @tailwindcss/vite

# Configure Vite for Tailwind
# Update vite.config.ts (instructions in step 1.4)
```

### **Step 1.4: Configure Vite + TypeScript + Path Aliases**

**File: `vite.config.ts`**
```typescript
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['@radix-ui/react-dropdown-menu', '@radix-ui/react-avatar'],
          'chart-vendor': ['chart.js', 'react-chartjs-2', 'recharts'],
        },
      },
    },
  },
})
```

**File: `tsconfig.json`**
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**File: `tsconfig.app.json`**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

### **Step 1.5: Setup Shadcn/UI**
```bash
# Initialize Shadcn/UI
npx shadcn@latest init

# Configure when prompted:
# Style: New York
# Base color: Stone (to match existing)
# CSS variables: Yes
# TypeScript: Yes
# Import alias: @/components
# Tailwind config: tailwind.config.js
```

---

## **Phase 2: File Structure Migration** ⏱️ 45 minutes

### **Step 2.1: Copy Core Files from Astro Project**

**Create directory structure:**
```bash
mkdir -p src/{components,lib,types,data,styles,hooks}
mkdir -p src/components/{ui,admin,dashboard,monitoring,workflows,settings,tables,charts,layout,animations,resources}
mkdir -p src/pages/{admin,resources}
```

**Copy files (maintain structure):**
```bash
# From Astro project root, copy to Vite project:
cp -r src/components/* vite-project/src/components/
cp -r src/lib/* vite-project/src/lib/
cp -r src/types/* vite-project/src/types/
cp -r src/data/* vite-project/src/data/
cp -r src/styles/* vite-project/src/styles/
cp -r base44/ vite-project/base44/  # CRITICAL: Preserve base44
```

### **Step 2.2: Copy and Update Configuration Files**

**Copy Tailwind config:**
```bash
cp tailwind.config.mjs vite-project/tailwind.config.mjs
```

**Copy components.json:**
```bash
cp components.json vite-project/components.json
```

### **Step 2.3: Update Import Statements**

**Global find/replace in all copied files:**
```bash
# Remove Astro-specific imports (these won't exist in React)
# Replace: import Layout from '../layouts/Layout.astro'
# With: // Layout will be handled by React Router

# Update any relative paths that may have changed
```

---

## **Phase 3: React Router v7 Setup** ⏱️ 45 minutes

### **Step 3.1: Install React Router v7**
```bash
npm install react-router@latest react-router-dom@latest
npm install -D @types/react-router @types/react-router-dom
```

### **Step 3.2: Create Router Configuration**

**File: `src/router.tsx`**
```typescript
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/components/layout/RootLayout';
import ErrorBoundary from '@/components/layout/ErrorBoundary';

// Import page components (to be created)
import Dashboard from '@/pages/Dashboard';
import Resources from '@/pages/Resources';
import ResourcesCompute from '@/pages/resources/Compute';
import ResourcesStorage from '@/pages/resources/Storage';
import ResourcesDatabase from '@/pages/resources/Database';
import ResourcesNetwork from '@/pages/resources/Network';
import ResourcesTable from '@/pages/resources/Table';
import Monitoring from '@/pages/Monitoring';
import Workflows from '@/pages/Workflows';
import Security from '@/pages/Security';
import Automation from '@/pages/Automation';
import Costs from '@/pages/Costs';
import Settings from '@/pages/Settings';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminAccounts from '@/pages/admin/Accounts';
import AdminRoles from '@/pages/admin/Roles';
import AdminSecurity from '@/pages/admin/Security';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'resources', element: <Resources /> },
      { path: 'resources/compute', element: <ResourcesCompute /> },
      { path: 'resources/storage', element: <ResourcesStorage /> },
      { path: 'resources/database', element: <ResourcesDatabase /> },
      { path: 'resources/network', element: <ResourcesNetwork /> },
      { path: 'resources/table', element: <ResourcesTable /> },
      { path: 'monitoring', element: <Monitoring /> },
      { path: 'workflows', element: <Workflows /> },
      { path: 'security', element: <Security /> },
      { path: 'automation', element: <Automation /> },
      { path: 'costs', element: <Costs /> },
      { path: 'settings', element: <Settings /> },
      { path: 'admin', element: <AdminDashboard /> },
      { path: 'admin/accounts', element: <AdminAccounts /> },
      { path: 'admin/roles', element: <AdminRoles /> },
      { path: 'admin/security', element: <AdminSecurity /> },
    ],
  },
]);
```

### **Step 3.3: Create Root Layout Component**

**File: `src/components/layout/RootLayout.tsx`**
```typescript
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import DashboardLayout from '@/components/dashboard/Layout';
import AdminLayout from '@/components/admin/AdminLayout';
import { ThemeProvider } from '@/lib/theme';

export default function RootLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  return (
    <ThemeProvider defaultTheme="dark" storageKey="openconsole-ui-theme">
      {isAdminRoute ? (
        <AdminLayout>
          <Outlet />
        </AdminLayout>
      ) : (
        <DashboardLayout activePage={location.pathname}>
          <Outlet />
        </DashboardLayout>
      )}
    </ThemeProvider>
  );
}
```

### **Step 3.4: Update Main App Component**

**File: `src/App.tsx`**
```typescript
import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/router';
import '@/styles/global.css';

function App() {
  return <RouterProvider router={router} />;
}

export default App;
```

---

## **Phase 4: Page Component Migration** ⏱️ 90 minutes

### **Step 4.1: Convert Astro Pages to React Components**

**For each page in src/pages/, create corresponding React component:**

**Example: `src/pages/Dashboard.tsx`** (converted from dashboard.astro)
```typescript
import React from 'react';
import { Helmet } from 'react-helmet-async';
// Import dashboard components that were inside the Astro file

export default function Dashboard() {
  return (
    <>
      <Helmet>
        <title>Dashboard - OpenConsole</title>
        <meta name="description" content="Multi-cloud dashboard overview" />
      </Helmet>
      
      <div className="space-y-6">
        {/* Dashboard content - extract from .astro file */}
      </div>
    </>
  );
}
```

### **Step 4.2: Page Migration Checklist**

**For each page, systematically:**
1. [ ] **Dashboard** (`dashboard.astro` → `Dashboard.tsx`)
2. [ ] **Resources** (`resources.astro` → `Resources.tsx`)  
3. [ ] **Resources/Compute** (`resources/compute.astro` → `resources/Compute.tsx`)
4. [ ] **Resources/Storage** (`resources/storage.astro` → `resources/Storage.tsx`)
5. [ ] **Resources/Database** (`resources/database.astro` → `resources/Database.tsx`)
6. [ ] **Resources/Network** (`resources/network.astro` → `resources/Network.tsx`)
7. [ ] **Resources/Table** (`resources/table.astro` → `resources/Table.tsx`)
8. [ ] **Monitoring** (`monitoring.astro` → `Monitoring.tsx`)
9. [ ] **Workflows** (`workflows.astro` → `Workflows.tsx`)
10. [ ] **Security** (`security.astro` → `Security.tsx`)
11. [ ] **Automation** (`automation.astro` → `Automation.tsx`)
12. [ ] **Costs** (`costs.astro` → `Costs.tsx`)
13. [ ] **Settings** (`settings.astro` → `Settings.tsx`)

**Admin Pages:**
14. [ ] **Admin Dashboard** (`admin/index.astro` → `admin/Dashboard.tsx`)
15. [ ] **Admin Accounts** (`admin/accounts.astro` → `admin/Accounts.tsx`)
16. [ ] **Admin Roles** (`admin/roles.astro` → `admin/Roles.tsx`)
17. [ ] **Admin Security** (`admin/security.astro` → `admin/Security.tsx`)

### **Step 4.3: Extract Client-Side Scripts**

**For each .astro file with `<script>` tags:**
1. Extract script content to `useEffect` hooks
2. Convert DOM queries to React refs
3. Replace `document.getElementById` with `useRef`
4. Move React component mounting to proper component structure

---

## **Phase 5: Component Updates & Integration** ⏱️ 60 minutes

### **Step 5.1: Update Layout Components**

**Update `src/components/dashboard/Layout.tsx`:**
- Remove Astro-specific code
- Ensure proper React Router integration
- Update navigation links to use `Link` from `react-router-dom`

**Update `src/components/admin/AdminLayout.tsx`:**
- Ensure React Router compatibility
- Update navigation to use `useLocation` and `Link`

### **Step 5.2: Component Compatibility Check**

**Verify all components work with Vite:**
- [ ] No Astro-specific imports
- [ ] All paths use `@/` aliases correctly
- [ ] TypeScript types are compatible
- [ ] No missing dependencies

### **Step 5.3: Integrate Base44 Components**

**Plan for base44/ integration:**
```typescript
// Example: Using base44 components in new structure
import { WorkflowCanvas } from '../../base44/components/workflows/WorkflowCanvas';
import { ResourceTable } from '../../base44/components/resources/ResourceTable';

// Integrate smoothly with existing React structure
```

---

## **Phase 6: Styling & Asset Migration** ⏱️ 30 minutes

### **Step 6.1: Update Global Styles**

**File: `src/index.css`** (main entry point)
```css
@import "tailwindcss";

/* Import existing global styles */
@import "./styles/global.css";
```

### **Step 6.2: Copy Static Assets**
```bash
cp -r public/* vite-project/public/
```

### **Step 6.3: Update Asset References**

**In all components, update:**
- Remove `/` prefix from asset paths (Vite handles this automatically)
- Update any hardcoded asset references

---

## **Phase 7: Testing & Optimization** ⏱️ 45 minutes

### **Step 7.1: Development Server Test**
```bash
npm run dev
# Test all routes, ensure no console errors
```

### **Step 7.2: Build Test**
```bash
npm run build
npm run preview
# Test production build
```

### **Step 7.3: Performance Optimization**

**Update `vite.config.ts` for optimal performance:**
- Code splitting configuration
- Bundle analysis
- Proper chunk splitting

### **Step 7.4: Final Cleanup**
```bash
# Remove old Astro files (only after confirming everything works)
rm -rf src/layouts/
rm -rf src/pages/*.astro
```

---

## **Phase 8: Project Replacement** ⏱️ 15 minutes

### **Step 8.1: Replace Original Project**
```bash
# In parent directory
rm -rf openconsole-dashboard-old  # Rename original
mv openconsole-dashboard openconsole-dashboard-old
mv openconsole-vite-temp openconsole-dashboard
cd openconsole-dashboard
```

### **Step 8.2: Update Package.json**
```json
{
  "name": "openconsole-dashboard",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  }
}
```

### **Step 8.3: Final Git Setup**
```bash
git init
git add .
git commit -m "feat: migrate from Astro to Vite+React

- Migrated from Astro 5.12.9 to Vite 6.x + React 19.1.1
- Preserved all UI components and functionality  
- Integrated React Router v7 for navigation
- Maintained Tailwind CSS 4.1.11 and Shadcn/UI setup
- Kept base44/ folder with advanced components
- Updated TypeScript configuration for Vite
- Optimized build configuration for performance"

git remote add origin [your-repository-url]
git push -u origin main
```

---

## **🎯 Post-Migration Enhancements** (Optional)

### **Modern React Features to Add:**
1. **React 19 Features:**
   - Use Transitions for better UX
   - Implement React Server Components where beneficial
   - Add Concurrent Rendering optimizations

2. **Vite Optimizations:**
   - Add PWA capabilities with `vite-plugin-pwa`
   - Implement bundle analysis with `rollup-plugin-analyzer`
   - Add development proxy for API integration

3. **Enhanced Developer Experience:**
   - Add Storybook for component development
   - Implement Vitest for testing
   - Add Playwright for E2E testing

---

## **🛡️ Migration Safety Checkpoints**

### **After Each Phase:**
- [ ] Commit changes with descriptive message
- [ ] Test development server (`npm run dev`)
- [ ] Verify no TypeScript errors
- [ ] Check that routes are working

### **Emergency Rollback:**
```bash
# If migration fails at any point:
git checkout astro-backup
npm install
npm run dev  # Should restore to original working state
```

---

## **📊 Success Metrics**

### **Migration Complete When:**
- [ ] All 17 pages load without errors
- [ ] Navigation works correctly
- [ ] Admin system functions properly
- [ ] All UI components render correctly
- [ ] Build process completes successfully
- [ ] Performance is equal or better than Astro version
- [ ] base44/ components are accessible and functional

### **Performance Targets:**
- **Dev Server Start:** < 2 seconds
- **Hot Reload:** < 100ms  
- **Build Time:** < 30 seconds
- **Bundle Size:** < 2MB (gzipped)

---

## **🚀 Ready to Begin?**

**Prerequisites Completed?**
- [ ] Backup created and verified
- [ ] Environment documented
- [ ] Git repository clean
- [ ] Team notification sent (if applicable)

**Proceed with Phase 1 when ready!**

*Estimated total time: 6-8 hours*  
*Recommended: Execute in phases with breaks between major milestones*
