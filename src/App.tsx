import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { MainLayout } from "./components/layout/MainLayout"
import { HomePage } from "./pages/HomePage"

// Placeholder components for other routes
const ResourcesPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Resources</h1><p>Coming soon...</p></div>
const MonitoringPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Monitoring</h1><p>Coming soon...</p></div>
const AutomationPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Automation</h1><p>Coming soon...</p></div>
const WorkflowsPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Workflows</h1><p>Coming soon...</p></div>
const CostsPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Costs</h1><p>Coming soon...</p></div>
const SecurityPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Security</h1><p>Coming soon...</p></div>
const SettingsPage = () => <div className="text-center py-8"><h1 className="text-2xl font-bold">Settings</h1><p>Coming soon...</p></div>

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="openconsole-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="monitoring" element={<MonitoringPage />} />
            <Route path="automation" element={<AutomationPage />} />
            <Route path="workflows" element={<WorkflowsPage />} />
            <Route path="costs" element={<CostsPage />} />
            <Route path="security" element={<SecurityPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
