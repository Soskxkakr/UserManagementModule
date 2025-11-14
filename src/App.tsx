import { Routes, Route } from 'react-router-dom'
import { Users, UserPlus, BarChart3 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Pages
import UserListPage from '@/pages/UserListPage'
import UserFormPage from '@/pages/UserFormPage'
import AnalyticsPage from '@/pages/AnalyticsPage'

function App() {
  const location = useLocation()

  const navigation = [
    { name: 'Users', href: '/users', icon: Users },
    { name: 'Analytics', href: '/users/analytics', icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link to="/users" className="flex items-center space-x-2">
                <Users className="h-6 w-6" />
                <span className="text-xl font-bold">User Management</span>
              </Link>
              
              <nav className="flex items-center space-x-4">
                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={cn(
                        "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        location.pathname === item.href
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <Button asChild variant="outline">
                <Link to="/users/new">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add User
                </Link>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<UserListPage />} />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/new" element={<UserFormPage />} />
          <Route path="/users/:id" element={<UserFormPage />} />
          <Route path="/users/analytics" element={<AnalyticsPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App