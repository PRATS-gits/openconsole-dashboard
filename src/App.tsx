import { BrowserRouter, Routes, Route } from "react-router-dom"
import { SignIn, SignUp, SignedIn, SignedOut, RedirectToSignIn, UserButton } from '@clerk/clerk-react';
import { VercelThemeProvider } from "./components/ui/theme-provider"
import AdminLayout from "./components/mvpblocks/AdminLayout"
import { HomePage } from "./pages/HomePage"
import ResourcesPage from "./pages/ResourcesPage"
import MonitoringPage from "./pages/MonitoringPage"
import SecurityPage from "./pages/SecurityPage"
import CostsPage from "./pages/CostsPage"
import AutomationPage from "./pages/AutomationPage"
import WorkflowsPage from "./pages/WorkflowsPage"
import SettingsPage from "./pages/SettingsPage"
import VercelThemeShowcase from "./components/ui/vercel-theme-showcase"

function App() {
  return (
    <VercelThemeProvider 
      defaultTheme="dark" 
      defaultAccent="blue"
      storageKey="openconsole-theme"
    >
      <BrowserRouter>
        <Routes>
          {/* Clerk Auth Routes */}
          <Route path="/sign-in" element={<SignIn routing="path" path="/sign-in" />} />
          <Route path="/sign-up" element={<SignUp routing="path" path="/sign-up" />} />
          {/* Protected App Routes */}
          <Route path="/" element={
            <SignedIn>
              <AdminLayout />
            </SignedIn>
          }>
            <Route index element={<HomePage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="monitoring" element={<MonitoringPage />} />
            <Route path="security" element={<SecurityPage />} />
            <Route path="costs" element={<CostsPage />} />
            <Route path="automation" element={<AutomationPage />} />
            <Route path="workflows" element={<WorkflowsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="theme-demo" element={<VercelThemeShowcase />} />
          </Route>
          {/* Redirect all other routes to sign-in if not authenticated */}
          <Route path="*" element={<SignedOut><RedirectToSignIn /></SignedOut>} />
        </Routes>
      </BrowserRouter>
    </VercelThemeProvider>
  )
}

export default App
