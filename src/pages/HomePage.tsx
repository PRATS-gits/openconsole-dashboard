import { Button } from "../components/ui/button"

export function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your OpenConsole Dashboard. Monitor and manage your cloud infrastructure.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">☁️</span>
            <h3 className="font-semibold">Resources</h3>
          </div>
          <p className="text-2xl font-bold">24</p>
          <p className="text-sm text-muted-foreground">Active resources</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">📈</span>
            <h3 className="font-semibold">Performance</h3>
          </div>
          <p className="text-2xl font-bold">98.5%</p>
          <p className="text-sm text-muted-foreground">Uptime</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">��</span>
            <h3 className="font-semibold">Costs</h3>
          </div>
          <p className="text-2xl font-bold">$1,234</p>
          <p className="text-sm text-muted-foreground">This month</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🔒</span>
            <h3 className="font-semibold">Security</h3>
          </div>
          <p className="text-2xl font-bold">100%</p>
          <p className="text-sm text-muted-foreground">Compliance</p>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4 flex-wrap">
          <Button>
            Create Resource
          </Button>
          <Button variant="outline">
            View Reports
          </Button>
          <Button variant="outline">
            Manage Users
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <span className="text-lg">✅</span>
            <div>
              <p className="font-medium">EC2 Instance launched</p>
              <p className="text-sm text-muted-foreground">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <span className="text-lg">📊</span>
            <div>
              <p className="font-medium">Weekly report generated</p>
              <p className="text-sm text-muted-foreground">1 hour ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <span className="text-lg">🔄</span>
            <div>
              <p className="font-medium">Workflow executed</p>
              <p className="text-sm text-muted-foreground">3 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
