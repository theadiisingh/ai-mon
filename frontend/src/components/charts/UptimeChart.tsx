import { CircleGauge } from 'lucide-react'
import { Uptime } from '../../types/monitoring'

interface UptimeChartProps { uptime: Uptime | null; loading?: boolean }

export default function UptimeChart({ uptime, loading }: UptimeChartProps) {
  if (loading) return <div className="card flex h-[300px] items-center justify-center p-5"><div className="h-32 w-32 animate-pulse rounded-full bg-surface-400/25" /></div>

  if (!uptime) {
    return (
      <div className="card flex h-[300px] flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-content-inverse"><CircleGauge className="h-5 w-5" /></div>
        <p className="text-sm font-semibold text-content-primary">No uptime data yet</p>
        <p className="mt-1 text-xs text-content-tertiary">Metrics appear after monitoring begins.</p>
      </div>
    )
  }

  const percentage = uptime.uptime_percentage
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  const color = percentage >= 99 ? '#2D7D5F' : percentage >= 95 ? '#A66B21' : '#A64545'

  return (
    <div className="card flex h-[300px] flex-col p-5 sm:p-6">
      <div><p className="eyebrow">Reliability</p><h3 className="mt-1 text-sm font-semibold text-content-primary">Uptime · last 24 hours</h3></div>
      <div className="flex flex-1 items-center justify-between gap-5">
        <div className="relative h-36 w-36 shrink-0">
          <svg className="h-full w-full -rotate-90" aria-label={`${percentage.toFixed(1)} percent uptime`} role="img">
            <circle cx="72" cy="72" r={radius} stroke="rgb(var(--surface-400) / .28)" strokeWidth="9" fill="none" />
            <circle cx="72" cy="72" r={radius} stroke={color} strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-700" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="font-mono text-2xl font-semibold tracking-[-0.06em] text-content-primary">{percentage.toFixed(1)}%</span><span className="mt-1 text-xs text-content-tertiary">uptime</span></div>
        </div>
        <dl className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center justify-between gap-4"><dt className="text-xs text-content-tertiary">Checks</dt><dd className="font-mono text-sm font-semibold text-content-primary">{uptime.total_checks}</dd></div>
          <div className="flex items-center justify-between gap-4"><dt className="text-xs text-content-tertiary">Successful</dt><dd className="font-mono text-sm font-semibold text-success">{uptime.successful_checks}</dd></div>
          <div className="flex items-center justify-between gap-4"><dt className="text-xs text-content-tertiary">Failed</dt><dd className="font-mono text-sm font-semibold text-danger">{uptime.failed_checks ?? 0}</dd></div>
        </dl>
      </div>
    </div>
  )
}
