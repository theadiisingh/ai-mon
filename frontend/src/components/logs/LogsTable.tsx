import { AlertTriangle, CheckCircle2, Clock3, XCircle } from 'lucide-react'
import { MonitoringLog } from '../../types/monitoring'
import { formatDateTime, formatDuration, getStatusColor } from '../../utils/formatters'

interface LogsTableProps {
  logs: MonitoringLog[]
}

const statusIcon = {
  success: CheckCircle2,
  failure: XCircle,
  error: AlertTriangle,
  timeout: Clock3,
}

export default function LogsTable({ logs }: LogsTableProps) {
  if (logs.length === 0) {
    return (
      <div className="card px-6 py-10 text-center">
        <p className="text-sm text-content-secondary">No health checks have been recorded yet.</p>
        <p className="mt-1 text-xs text-content-tertiary">Activity will appear after the monitor performs its first check.</p>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-surface-800/40">
            <tr>
              <th className="table-header">Status</th>
              <th className="table-header">HTTP</th>
              <th className="table-header">Response time</th>
              <th className="table-header">Checked</th>
              <th className="table-header">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {logs.map((log) => {
              const StatusIcon = statusIcon[log.status]
              return (
                <tr key={log.id} className="hover:bg-white/[0.02]">
                  <td className="table-cell">
                    <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-xs capitalize ${getStatusColor(log.status)}`}>
                      <StatusIcon className="h-3.5 w-3.5" />
                      {log.status}
                    </span>
                  </td>
                  <td className="table-cell font-mono">{log.status_code ?? '-'}</td>
                  <td className="table-cell font-mono">
                    {log.response_time == null ? '-' : formatDuration(log.response_time)}
                  </td>
                  <td className="table-cell whitespace-nowrap">{formatDateTime(log.checked_at)}</td>
                  <td className="table-cell max-w-xs truncate text-content-tertiary" title={log.error_message || undefined}>
                    {log.is_anomaly ? 'Anomaly detected' : log.error_message || 'Normal check'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
