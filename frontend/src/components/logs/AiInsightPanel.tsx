import { BrainCircuit, Loader2, Sparkles } from 'lucide-react'
import { AIInsight } from '../../types/monitoring'
import { formatDateTime } from '../../utils/formatters'

interface AiInsightPanelProps {
  insights: AIInsight[]
  onAnalyze: () => void
  analyzing: boolean
}

function toList(value: string | null): string[] {
  if (!value) return []
  try {
    const parsed: unknown = JSON.parse(value)
    if (Array.isArray(parsed)) return parsed.map(String)
  } catch {
    // Older records can contain plain text instead of JSON.
  }
  return [value]
}

export default function AiInsightPanel({ insights, onAnalyze, analyzing }: AiInsightPanelProps) {
  const latest = insights[0]
  const causes = toList(latest?.possible_causes ?? null)
  const steps = toList(latest?.suggested_steps ?? null)

  return (
    <section className="card overflow-hidden">
      <div className="card-header flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-4 w-4 text-primary" />
          <div>
            <h2 className="text-sm font-semibold text-content-primary">AI analysis</h2>
            <p className="text-xs text-content-tertiary">Failure causes and recommended actions</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary gap-2 text-xs" onClick={onAnalyze} disabled={analyzing}>
          {analyzing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          {analyzing ? 'Analyzing' : 'Analyze now'}
        </button>
      </div>

      {!latest ? (
        <div className="card-body py-8 text-center">
          <p className="text-sm text-content-secondary">No analysis has been generated for this endpoint.</p>
          <p className="mt-1 text-xs text-content-tertiary">Run an analysis after health-check data is available.</p>
        </div>
      ) : (
        <div className="card-body space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-content-primary">{latest.title}</span>
            <span className="rounded-full border border-border/10 bg-surface-200/60 px-2.5 py-1 text-xs uppercase tracking-wide text-content-tertiary">
              {latest.severity}
            </span>
            <span className="text-xs text-content-tertiary">{formatDateTime(latest.created_at)}</span>
          </div>
          <p className="text-sm leading-6 text-content-secondary">{latest.summary}</p>
          <div className="grid gap-5 md:grid-cols-2">
            {causes.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-content-tertiary">Possible causes</h3>
                <ul className="space-y-2 text-sm text-content-secondary">
                  {causes.map((cause, index) => <li key={index}>• {cause}</li>)}
                </ul>
              </div>
            )}
            {steps.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-content-tertiary">Suggested steps</h3>
                <ol className="space-y-2 text-sm text-content-secondary">
                  {steps.map((step, index) => <li key={index}>{index + 1}. {step}</li>)}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
