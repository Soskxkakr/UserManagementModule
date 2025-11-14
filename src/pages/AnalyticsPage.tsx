import { useMemo } from 'react'
import { useUsers } from '@/hooks/useUsers'
import { formatDate } from '@/lib/utils'
import { BarChart3, Users, UserCheck, UserX, TrendingUp } from 'lucide-react'

export default function AnalyticsPage() {
  const { data: users = [], isLoading, error } = useUsers()

  const analytics = useMemo(() => {
    if (!users.length) return null

    // Role distribution
    const roleStats = users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Status distribution
    const statusStats = users.reduce((acc, user) => {
      const status = user.active ? 'Active' : 'Inactive'
      acc[status] = (acc[status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Registration trends (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const monthlyRegistrations = users
      .filter(user => new Date(user.createdAt) >= sixMonthsAgo)
      .reduce((acc, user) => {
        const month = new Date(user.createdAt).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short' 
        })
        acc[month] = (acc[month] || 0) + 1
        return acc
      }, {} as Record<string, number>)

    return {
      total: users.length,
      active: statusStats.Active || 0,
      inactive: statusStats.Inactive || 0,
      roleStats,
      statusStats,
      monthlyRegistrations,
    }
  }, [users])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading analytics...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-destructive">
          Error loading analytics: {error.message}
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-muted-foreground">No data available</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          User statistics and insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold">{analytics.total}</p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Users</p>
              <p className="text-2xl font-bold text-green-600">{analytics.active}</p>
            </div>
            <UserCheck className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Inactive Users</p>
              <p className="text-2xl font-bold text-gray-600">{analytics.inactive}</p>
            </div>
            <UserX className="h-8 w-8 text-gray-600" />
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Rate</p>
              <p className="text-2xl font-bold">
                {Math.round((analytics.active / analytics.total) * 100)}%
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Role Distribution */}
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Users by Role
          </h3>
          <div className="space-y-4">
            {Object.entries(analytics.roleStats).map(([role, count]) => {
              const percentage = Math.round((count / analytics.total) * 100)
              return (
                <div key={role} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{role}</span>
                    <span className="text-muted-foreground">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        role === 'Admin' ? 'bg-red-500' :
                        role === 'User' ? 'bg-blue-500' :
                        'bg-gray-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Users by Status
          </h3>
          <div className="space-y-4">
            {Object.entries(analytics.statusStats).map(([status, count]) => {
              const percentage = Math.round((count / analytics.total) * 100)
              return (
                <div key={status} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{status}</span>
                    <span className="text-muted-foreground">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        status === 'Active' ? 'bg-green-500' : 'bg-gray-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Registration Trends */}
      <div className="bg-card p-6 rounded-lg border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Registration Trends (Last 6 Months)
        </h3>
        <div className="space-y-4">
          {Object.entries(analytics.monthlyRegistrations).length > 0 ? (
            Object.entries(analytics.monthlyRegistrations).map(([month, count]) => (
              <div key={month} className="flex items-center justify-between">
                <span className="font-medium">{month}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ 
                        width: `${Math.min((count / Math.max(...Object.values(analytics.monthlyRegistrations))) * 100, 100)}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No registrations in the last 6 months
            </p>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card p-6 rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
        <div className="space-y-3">
          {users
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5)
            .map((user) => (
              <div key={user.id} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{user.role}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}