import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { EnhancedLayout } from "./components/layout/EnhancedLayout"
import { HomePage } from "./pages/HomePage"
import ResourcesPage from "./pages/ResourcesPage"
import MonitoringPage from "./pages/MonitoringPage"
import SecurityPage from "./pages/SecurityPage"
import CostsPage from "./pages/CostsPage"
import AutomationPage from "./pages/AutomationPage"
import WorkflowsPage from "./pages/WorkflowsPage"
import SettingsPage from "./pages/SettingsPage"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="openconsole-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EnhancedLayout />}>
            <Route index element={<HomePage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="monitoring" element={<MonitoringPage />} />
            <Route path="security" element={<SecurityPage />} />
            <Route path="costs" element={<CostsPage />} />
            <Route path="automation" element={<AutomationPage />} />
            <Route path="workflows" element={<WorkflowsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
