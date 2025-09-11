"use client"

import { useState } from "react"
import * as Popover from "@radix-ui/react-popover"
import { User, Settings, LogOut } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface UserData {
  name: string
  email: string
  avatar: string
  role?: string
}

export interface UserAccountAvatarProps {
  user?: UserData
  onProfileEdit?: (user: UserData) => void
  onSettingsClick?: () => void
  onLogout?: () => void
  className?: string
}

const defaultUser: UserData = {
  name: "Admin User",
  email: "admin@openconsole.dev",
  avatar: "https://github.com/shadcn.png",
  role: "Administrator"
}

export default function UserAccountAvatar({
  user = defaultUser,
  onProfileEdit,
  onSettingsClick,
  onLogout,
  className = "",
}: UserAccountAvatarProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [userData, setUserData] = useState<UserData>(user)

  const handleSectionClick = (section: string) => {
    setActiveSection(activeSection === section ? null : section)
  }

  const handleProfileSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const updatedUser = {
      ...userData,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    }
    setUserData(updatedUser)
    if (onProfileEdit) onProfileEdit(updatedUser)
    setActiveSection(null)
  }

  const renderEditProfile = () => (
    <form onSubmit={handleProfileSave} className="flex flex-col gap-3 p-4">
      <div className="text-sm font-medium text-foreground">Edit Profile</div>
      
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="text-xs font-medium text-muted-foreground"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          defaultValue={userData.name}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          placeholder="Enter your name"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-xs font-medium text-muted-foreground"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={userData.email}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          placeholder="Enter your email"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Save Changes
      </button>
    </form>
  )

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "flex cursor-pointer items-center gap-3 rounded-full p-1 hover:bg-accent transition-colors",
            className
          )}
        >
          <img
            src={userData.avatar}
            alt={userData.name}
            width={32}
            height={32}
            className="rounded-full ring-2 ring-background"
          />
          <div className="hidden md:block text-left">
            <div className="text-sm font-medium">{userData.name}</div>
            {userData.role && (
              <div className="text-xs text-muted-foreground">{userData.role}</div>
            )}
          </div>
        </motion.button>
      </Popover.Trigger>
      
      <Popover.Portal>
        <Popover.Content
          className="w-64 overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-lg"
          sideOffset={5}
          align="end"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            {/* User Info Header */}
            <div className="border-b p-4">
              <div className="flex items-center gap-3">
                <img
                  src={userData.avatar}
                  alt={userData.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <div className="font-medium">{userData.name}</div>
                  <div className="text-sm text-muted-foreground">{userData.email}</div>
                  {userData.role && (
                    <div className="text-xs text-muted-foreground">{userData.role}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col">
              <button
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-accent text-left transition-colors"
                onClick={() => handleSectionClick("profile")}
              >
                <User size={16} />
                Edit Profile
              </button>
              
              <AnimatePresence initial={false}>
                {activeSection === "profile" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t"
                  >
                    {renderEditProfile()}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-accent text-left transition-colors"
                onClick={onSettingsClick}
              >
                <Settings size={16} />
                Settings
              </button>

              <div className="border-t">
                <button
                  className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-accent text-left transition-colors text-destructive w-full"
                  onClick={onLogout}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          </motion.div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
