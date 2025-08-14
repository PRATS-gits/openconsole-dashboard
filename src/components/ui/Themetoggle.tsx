import { useTheme } from "@/lib/theme";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button onClick={toggleTheme} variant="ghost" size="icon">
      {theme === "light" ? <Moon /> : <Sun />}
    </Button>
  );
}
