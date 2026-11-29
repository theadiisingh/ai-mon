import { Link, useLocation } from 'react-router-dom'
import { CircleGauge, LayoutDashboard, Plus, Radar } from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { path: '/apis/new', label: 'New monitor', icon: Plus },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="relative z-20 hidden w-[224px] shrink-0 flex-col border-r border-border/10 bg-surface-800/30 px-4 py-5 backdrop-blur-dense lg:flex">
      <div className="px-1 pb-8">
        <Link to="/dashboard" className="group flex items-center gap-3" aria-label="AI MON dashboard">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-content-inverse shadow-[0_12px_28px_rgba(9,9,11,.18)] transition-transform duration-240 group-hover:scale-[1.04]">
            <Radar className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="text-base font-bold tracking-[-0.04em] text-content-primary">AI MON</span>
            <p className="mt-0.5 text-xs text-content-tertiary">Control surface</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1" aria-label="Primary navigation">
        <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-content-tertiary">Workspace</div>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link key={item.path} to={item.path} className={`sidebar-link mb-1 ${isActive ? 'active' : ''}`}>
              <Icon className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="liquid-glass rounded-2xl p-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-content-inverse">
            <CircleGauge className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-content-primary">Live monitoring</p>
            <p className="truncate text-xs text-content-tertiary">60 sec cadence</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
