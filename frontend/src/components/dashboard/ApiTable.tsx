import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, Plus } from 'lucide-react'
import { ApiEndpoint } from '../../types/api'
import StatusBadge from './StatusBadge'
import { formatDateTime, formatDuration, formatPercentage } from '../../utils/formatters'

interface ApiTableProps { apis: ApiEndpoint[] }

export default function ApiTable({ apis }: ApiTableProps) {
  if (apis.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card flex flex-col items-center justify-center p-10 text-center sm:p-14">
        <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-[22px] bg-primary text-content-inverse shadow-[0_18px_45px_rgba(9,9,11,.18)]">
          <Activity className="h-6 w-6" />
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface-800 bg-surface-200 text-content-primary"><Plus className="h-3 w-3" /></span>
        </div>
        <h3 className="text-xl font-semibold tracking-[-0.04em] text-content-primary">Your workspace is quiet</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-content-tertiary">Add a service to begin tracking uptime, latency and health-check history.</p>
        <Link to="/apis/new" className="btn btn-primary mt-6"><Plus className="h-4 w-4" />Add your first endpoint</Link>
      </motion.div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="border-b border-border/10 bg-surface-800/30">
            <tr>
              <th className="table-header">Endpoint</th><th className="table-header">Method</th><th className="table-header">Status</th>
              <th className="table-header">Uptime</th><th className="table-header">Response</th><th className="table-header">Last check</th>
              <th className="table-header"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/10">
            {apis.map((api, index) => (
              <motion.tr key={api.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.035 }} className="group transition-colors duration-240 hover:bg-surface-800/30">
                <td className="table-cell min-w-[240px]">
                  <p className="font-semibold text-content-primary">{api.name}</p>
                  <p className="mt-1 max-w-[300px] truncate font-mono text-xs text-content-tertiary">{api.url}</p>
                </td>
                <td className="table-cell"><span className="inline-flex rounded-full border border-border/10 bg-surface-200/60 px-2.5 py-1 font-mono text-xs font-semibold text-content-secondary">{api.method}</span></td>
                <td className="table-cell"><StatusBadge status={!api.status ? 'unknown' : api.status === 'DOWN' ? 'down' : 'up'} /></td>
                <td className="table-cell whitespace-nowrap font-mono text-xs font-semibold text-content-primary">{formatPercentage(api.uptime_percentage)}</td>
                <td className="table-cell whitespace-nowrap font-mono text-xs">{api.avg_response_time ? formatDuration(api.avg_response_time) : '—'}</td>
                <td className="table-cell whitespace-nowrap text-xs">{api.last_checked_at ? formatDateTime(api.last_checked_at) : 'Not checked'}</td>
                <td className="table-cell text-right"><Link to={`/apis/${api.id}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-content-inverse transition-transform duration-240 group-hover:scale-105" aria-label={`Open ${api.name}`}><ArrowUpRight className="h-4 w-4" /></Link></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
