import { Button } from "../ui/button"
import { useTheme } from "../ui/theme-provider"

export function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">OpenConsole Dashboard</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "🌞" : "🌙"}
        </Button>
        
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            👤
          </div>
          <span className="text-sm font-medium">Admin User</span>
        </div>
      </div>
    </header>
  )
}
