import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, LogOut, Plus, User } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const section = location.pathname === '/apis/new'
    ? 'New monitor'
    : location.pathname.startsWith('/apis/') ? 'Endpoint detail' : 'Overview'

  return (
    <header className="sticky top-0 z-30 px-4 pb-2 pt-4 sm:px-6 lg:px-8 lg:pt-5">
      <div className="liquid-glass mx-auto flex h-[62px] max-w-[1320px] items-center justify-between rounded-full px-3 pl-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden h-2 w-2 rounded-full bg-success sm:block" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-content-primary">{section}</p>
            <p className="hidden text-xs text-content-tertiary sm:block">Live telemetry workspace</p>
          </div>
          <div className="ml-1 flex items-center gap-1 lg:hidden">
            <Link to="/dashboard" className="icon-button h-9 w-9" aria-label="Dashboard"><LayoutDashboard className="h-4 w-4" /></Link>
            <Link to="/apis/new" className="icon-button h-9 w-9" aria-label="Add endpoint"><Plus className="h-4 w-4" /></Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="ml-1 hidden items-center gap-2.5 rounded-full border border-border/10 bg-surface-800/40 py-1.5 pl-1.5 pr-3 sm:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-content-inverse">
              <User className="h-3.5 w-3.5" />
            </div>
            <div className="max-w-[150px] leading-tight">
              <p className="truncate text-xs font-semibold text-content-primary">{user?.username}</p>
              <p className="truncate text-[11px] text-content-tertiary">{user?.email}</p>
            </div>
          </div>
          <button type="button" onClick={logout} className="icon-button" title="Sign out" aria-label="Sign out">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
