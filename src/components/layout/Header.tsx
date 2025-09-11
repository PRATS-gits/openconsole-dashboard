import { IoSunny, IoMoon } from "react-icons/io5"
import { Button } from "../ui/button"
import { useTheme } from "../ui/theme-provider"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { FaUserAlt } from "react-icons/fa"

export function Header() {
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  return (
    <header className="flex items-center justify-between border-b px-6 py-2 transition-colors duration-500">
      {/* Logo */}
      <div
        className="flex items-center gap-4 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <motion.h1
          className="text-xl font-semibold"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          OpenConsole
        </motion.h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Theme toggle button */}
        <Button
          variant={"ghost"}
          size="lg"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative flex items-center justify-center rounded-full w-10 h-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "dark" ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
                className="text-2xl "
              >
                <IoSunny />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
                className="text-2xl"
              >
                <IoMoon />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>

        {/* User avatar */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2"
        >
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <FaUserAlt />
          </div>
          <span className="text-sm font-medium">Admin User</span>
        </motion.div>
      </div>
    </header>
  )
}
