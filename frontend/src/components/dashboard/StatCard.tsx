import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  trend?: { value: number; isPositive: boolean }
  color?: 'primary' | 'success' | 'warning' | 'danger'
}

export default function StatCard({ title, value, subtitle, icon, trend, color = 'primary' }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState<string | number>(value)

  useEffect(() => {
    if (typeof value !== 'number' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value)
      return
    }
    const start = performance.now()
    const duration = 650
    let frame = 0
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setDisplayValue(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value])

  const styles = {
    primary: { accent: 'text-content-primary', icon: 'bg-primary text-content-inverse' },
    success: { accent: 'text-success', icon: 'bg-success/10 text-success' },
    warning: { accent: 'text-warning', icon: 'bg-warning/10 text-warning' },
    danger: { accent: 'text-danger', icon: 'bg-danger/10 text-danger' },
  }
  const style = styles[color]

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }} className="card card-hover flex min-h-[146px] h-full flex-col justify-between p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-semibold text-content-secondary">{title}</p>
        {icon ? <div className={`flex h-9 w-9 items-center justify-center rounded-full ${style.icon}`}>{icon}</div> : null}
      </div>
      <div className="mt-6">
        <div className="flex items-end gap-2">
          <p className="stat-value text-2xl text-content-primary sm:text-3xl">{typeof value === 'number' ? displayValue : value}</p>
          {trend ? <span className={`mb-1 text-xs font-semibold ${trend.isPositive ? 'text-success' : 'text-danger'}`}>{trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%</span> : null}
        </div>
        {subtitle ? <p className="mt-1.5 text-xs text-content-tertiary">{subtitle}</p> : null}
      </div>
    </motion.div>
  )
}
