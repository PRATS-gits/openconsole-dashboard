import { BrowserRouter, Routes, Route } from "react-router-dom"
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
          <Route path="/" element={<AdminLayout />}>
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
        </Routes>
      </BrowserRouter>
    </VercelThemeProvider>
  )
}

export default App
