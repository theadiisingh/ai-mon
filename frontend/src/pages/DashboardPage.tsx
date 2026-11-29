import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion, Variants } from 'framer-motion'
import { Activity, AlertCircle, ArrowUpRight, Clock3, Plus, RefreshCw, Server } from 'lucide-react'
import { apiApi } from '../api/apiApi'
import { metricsApi } from '../api/metricsApi'
import ApiTable from '../components/dashboard/ApiTable'
import StatCard from '../components/dashboard/StatCard'
import { formatPercentage } from '../utils/formatters'
import { useAuth } from '../hooks/useAuth'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
}

export default function DashboardPage() {
  const { isAuthenticated, loading: authLoading } = useAuth()
  const { data: apisData, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['apis'],
    queryFn: async () => (await apiApi.list()).data,
    enabled: isAuthenticated && !authLoading,
  })
  const { data: metricsData } = useQuery({
    queryKey: ['metrics', 'overview', 'all'],
    queryFn: async () => (await metricsApi.getMetrics(undefined, 24)).data,
    enabled: isAuthenticated && !authLoading,
  })

  const apis = apisData?.items || []
  const totalApis = apis.length
  const activeApis = apis.filter((api) => api.is_active).length
  const downApis = apis.filter((api) => api.status === 'DOWN').length
  const avgUptime = metricsData?.uptime_percentage ?? 0
  const avgResponseTime = metricsData?.avg_response_time ?? 0
  const totalChecks = metricsData?.total_checks ?? 0
  const successfulChecks = metricsData?.successful_checks ?? 0

  if (authLoading || (isLoading && !apisData)) {
    return (
      <div className="space-y-5 py-2">
        <div className="skeleton h-16 w-full" />
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="skeleton h-[320px] lg:col-span-7" />
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="skeleton h-36" /><div className="skeleton h-36" /><div className="skeleton h-36 sm:col-span-2" />
          </div>
        </div>
        <div className="skeleton h-72 w-full" />
      </div>
    )
  }

  if (isError) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred while loading your APIs'
    const isAuthError = /401|Unauthorized|credentials/i.test(errorMessage)
    return (
      <div className="card mx-auto mt-14 max-w-xl p-10 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-danger/10">
          <AlertCircle className="h-5 w-5 text-danger" />
        </div>
        <h1 className="text-xl font-semibold tracking-[-0.03em] text-content-primary">{isAuthError ? 'Session expired' : 'Workspace unavailable'}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-content-tertiary">{isAuthError ? 'Sign in again to continue monitoring your services.' : errorMessage}</p>
        <div className="mt-6 flex justify-center gap-2">
          {isAuthError ? <Link to="/login" className="btn btn-primary">Sign in</Link> : null}
          <button type="button" onClick={() => refetch()} className="btn btn-secondary">Retry</button>
        </div>
      </div>
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6 pb-2">
      <motion.header variants={itemVariants} className="flex flex-col gap-5 py-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Command centre</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.055em] text-content-primary sm:text-4xl">System overview</h1>
          <p className="mt-2 max-w-xl text-sm text-content-tertiary">A quiet, real-time view of availability, performance and every monitored service.</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => refetch()} disabled={isFetching} className="btn btn-secondary" title="Refresh data">
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            {isFetching ? 'Syncing' : 'Sync'}
          </button>
          <Link to="/apis/new" className="btn btn-primary"><Plus className="h-4 w-4" />Add endpoint</Link>
        </div>
      </motion.header>

      <motion.section variants={containerVariants} className="grid gap-4 lg:grid-cols-12" aria-label="Monitoring summary">
        <motion.div variants={itemVariants} className="contrast-panel glass-reflection min-h-[320px] p-6 sm:p-8 lg:col-span-7">
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">24 hour availability</p>
                <div className="mt-3 flex items-end gap-3">
                  <span className="font-mono text-4xl font-semibold tracking-[-0.07em] sm:text-5xl">{formatPercentage(avgUptime, 1)}</span>
                  <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-zinc-200 backdrop-blur-xl">
                    <span className={`h-1.5 w-1.5 rounded-full ${downApis > 0 ? 'bg-danger-light' : 'bg-success-light'}`} />
                    {downApis > 0 ? `${downApis} degraded` : 'Nominal'}
                  </span>
                </div>
              </div>
              <Link to="/apis/new" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-black" aria-label="Add endpoint">
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <svg className="my-6 h-24 w-full" viewBox="0 0 640 120" fill="none" role="img" aria-label="Stylized availability trend">
              <path d="M0 84C48 84 58 48 104 48C150 48 163 90 211 90C259 90 273 30 324 30C375 30 390 70 438 70C486 70 501 42 548 42C590 42 607 62 640 62" stroke="rgba(255,255,255,.18)" strokeWidth="14" strokeLinecap="round" />
              <path d="M0 84C48 84 58 48 104 48C150 48 163 90 211 90C259 90 273 30 324 30C375 30 390 70 438 70C486 70 501 42 548 42C590 42 607 62 640 62" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
              <div><p className="text-xs text-zinc-500">Total checks</p><p className="mt-1 font-mono text-lg text-white">{totalChecks}</p></div>
              <div><p className="text-xs text-zinc-500">Successful</p><p className="mt-1 font-mono text-lg text-white">{successfulChecks}</p></div>
              <div><p className="text-xs text-zinc-500">Active</p><p className="mt-1 font-mono text-lg text-white">{activeApis}</p></div>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          <motion.div variants={itemVariants}><StatCard title="Endpoints" value={totalApis} subtitle="Connected services" icon={<Server className="h-4 w-4" />} /></motion.div>
          <motion.div variants={itemVariants}><StatCard title="Active" value={activeApis} subtitle="Currently scheduled" icon={<Activity className="h-4 w-4" />} color="success" /></motion.div>
          <motion.div variants={itemVariants} className="sm:col-span-2">
            <StatCard title="Average response" value={`${avgResponseTime.toFixed(0)} ms`} subtitle="Across the trailing 24 hours" icon={<Clock3 className="h-4 w-4" />} />
          </motion.div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants}>
        <div className="mb-3 flex items-end justify-between gap-4 px-1">
          <div><p className="eyebrow">Service registry</p><h2 className="mt-1 text-xl font-semibold tracking-[-0.035em] text-content-primary">Monitored endpoints</h2></div>
          <p className="hidden text-sm text-content-tertiary sm:block">{totalApis} {totalApis === 1 ? 'service' : 'services'}</p>
        </div>
        <ApiTable apis={apis} />
      </motion.section>
    </motion.div>
  )
}
