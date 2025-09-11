import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Sidebar } from "./Sidebar"

export function MainLayout() {
  return (
    <div className="flex min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="relative top-0 left-0 ">
        <Sidebar />
      </div>
      <div className="flex-1">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
