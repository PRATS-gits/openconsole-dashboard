import { Link, useLocation } from "react-router-dom"
import { cn } from "../../utils/cn"

const navItems = [
  { path: "/", label: "Dashboard", icon: "📊" },
  { path: "/resources", label: "Resources", icon: "☁️" },
  { path: "/monitoring", label: "Monitoring", icon: "📈" },
  { path: "/automation", label: "Automation", icon: "⚙️" },
  { path: "/workflows", label: "Workflows", icon: "🔄" },
  { path: "/costs", label: "Costs", icon: "💰" },
  { path: "/security", label: "Security", icon: "🔒" },
  { path: "/settings", label: "Settings", icon: "⚙️" },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 border-r bg-muted/20">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm">
            OC
          </div>
          <span className="font-semibold">OpenConsole</span>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
