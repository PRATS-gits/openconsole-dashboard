import { Link, useLocation, useNavigate } from "react-router-dom"
import { cn } from "../../utils/cn"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FiHome,
  FiActivity,
  FiSettings,
  FiLock,
  FiDollarSign,
  FiShuffle,
  FiTool,
} from "react-icons/fi"
import { RiMenu5Fill,RiCloseLargeLine } from "react-icons/ri"
import { HiServerStack } from "react-icons/hi2"

const navItems = [
  { path: "/", label: "Dashboard", icon: <FiHome /> },
  { path: "/resources", label: "Resources", icon: <HiServerStack /> },
  { path: "/monitoring", label: "Monitoring", icon: <FiActivity /> },
  { path: "/automation", label: "Automation", icon: <FiTool /> },
  { path: "/workflows", label: "Workflows", icon: <FiShuffle /> },
  { path: "/costs", label: "Costs", icon: <FiDollarSign /> },
  { path: "/security", label: "Security", icon: <FiLock /> },
  { path: "/settings", label: "Settings", icon: <FiSettings /> },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile top bar with animated hamburger */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-card border-b border-border shadow-md z-50 flex items-center justify-between py-3 backdrop-blur-3xl">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 rounded-md hover:bg-muted transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={isOpen ? "open" : "closed"}
            variants={{
              closed: { rotate: 0 },
              open: { rotate: 180 },
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {isOpen ? (
              <motion.div
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                ✕
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                ☰
              </motion.div>
            )}
          </motion.div>
        </motion.button>
        <span className="font-semibold text-lg">OpenConsole</span>
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? 256 : 50, // 64px → 256px
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 h-full bg-card border-r border-border shadow-lg z-40 flex flex-col",
          "lg:relative"
        )}
      >
        <div className="p-4 flex flex-col h-full">

          {/* Desktop toggle button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden lg:block mb-6 py-2 rounded-md hover:bg-muted transition-colors self-start"
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={isOpen ? "open" : "closed"}
              variants={{
                closed: { rotate: 0 },
                open: { rotate: 180 },
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {isOpen ? <RiCloseLargeLine /> : <RiMenu5Fill className="w-5 h-5"/>}
            </motion.div>
          </motion.button>

          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm cursor-pointer"
              onClick={() => navigate("/")} // Navigate to home on logo click
            >
              OC
            </motion.div>
            <AnimatePresence>
              {isOpen && (
                <motion.span
                  key="logo-text"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="font-semibold hidden lg:inline"
                >
                  OpenConsole
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Nav links */}
          <nav className="space-y-8 flex-1 ">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)} // close sidebar on mobile
                className={cn(
                  "flex items-center gap-3  rounded-full text-sm font-medium transition-colors",
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                )}
              >
                <motion.span
                  className="text-lg"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  {item.icon}
                </motion.span>
                <AnimatePresence>
                  {isOpen && (
                    <motion.span
                      key={item.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            ))}
          </nav>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-30 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
