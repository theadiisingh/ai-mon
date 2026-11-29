import { motion } from 'framer-motion'

type StatusType = 'success' | 'failure' | 'error' | 'timeout' | 'active' | 'inactive' | 'up' | 'down' | 'unknown' | 'checking'
interface StatusBadgeProps { status: StatusType }

const configs: Record<StatusType, { label: string; classes: string; dot: string; pulse?: boolean }> = {
  success: { label: 'Healthy', classes: 'bg-success/10 text-success', dot: 'bg-success', pulse: true },
  up: { label: 'Up', classes: 'bg-success/10 text-success', dot: 'bg-success', pulse: true },
  active: { label: 'Active', classes: 'bg-success/10 text-success', dot: 'bg-success', pulse: true },
  failure: { label: 'Failed', classes: 'bg-danger/10 text-danger', dot: 'bg-danger' },
  down: { label: 'Down', classes: 'bg-danger/10 text-danger', dot: 'bg-danger' },
  error: { label: 'Error', classes: 'bg-danger/10 text-danger', dot: 'bg-danger' },
  timeout: { label: 'Timeout', classes: 'bg-warning/10 text-warning', dot: 'bg-warning' },
  checking: { label: 'Checking', classes: 'bg-surface-300/70 text-content-secondary', dot: 'bg-content-secondary', pulse: true },
  inactive: { label: 'Inactive', classes: 'bg-surface-300/70 text-content-tertiary', dot: 'bg-content-tertiary' },
  unknown: { label: 'Unknown', classes: 'bg-surface-300/70 text-content-tertiary', dot: 'bg-content-tertiary' },
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = configs[status]
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold ${config.classes}`}>
      <motion.span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} animate={config.pulse ? { opacity: [1, .45, 1] } : undefined} transition={{ duration: 2, repeat: Infinity }} />
      {config.label}
    </span>
  )
}
