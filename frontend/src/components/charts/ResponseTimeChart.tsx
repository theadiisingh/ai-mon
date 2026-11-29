import { useEffect, useRef } from 'react'
import { ChartNoAxesCombined } from 'lucide-react'
import { TimeSeriesPoint } from '../../types/monitoring'

interface ResponseTimeChartProps { data: TimeSeriesPoint[]; loading?: boolean }

export default function ResponseTimeChart({ data, loading }: ResponseTimeChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || data.length === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const left = 48, top = 24, right = 20, bottom = 34
    const width = canvas.width - left - right
    const height = canvas.height - top - bottom
    const values = data.map((point) => point.value)
    const maxValue = Math.max(...values, 100)

    ctx.strokeStyle = 'rgba(255,255,255,.10)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 5])
    for (let index = 0; index <= 4; index += 1) {
      const y = top + (height / 4) * index
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(canvas.width - right, y); ctx.stroke()
    }
    ctx.setLineDash([])

    const points = data.map((point, index) => ({
      x: left + (width / Math.max(data.length - 1, 1)) * index,
      y: top + height - (point.value / maxValue) * height,
    }))

    ctx.beginPath()
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y)
      else {
        const previous = points[index - 1]
        const controlX = (previous.x + point.x) / 2
        ctx.bezierCurveTo(controlX, previous.y, controlX, point.y, point.x, point.y)
      }
    })
    ctx.strokeStyle = '#f5f5f7'; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke()

    const gradient = ctx.createLinearGradient(0, top, 0, top + height)
    gradient.addColorStop(0, 'rgba(255,255,255,.24)'); gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.lineTo(left + width, top + height); ctx.lineTo(left, top + height); ctx.closePath(); ctx.fillStyle = gradient; ctx.fill()

    const last = points[points.length - 1]
    ctx.beginPath(); ctx.arc(last.x, last.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#09090b'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke()

    ctx.fillStyle = '#a1a1aa'; ctx.font = '500 11px Manrope, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'
    for (let index = 0; index <= 4; index += 1) {
      ctx.fillText(`${Math.round(maxValue - (maxValue / 4) * index)}ms`, left - 10, top + (height / 4) * index)
    }
  }, [data])

  if (loading) return <div className="contrast-panel flex h-[300px] items-center justify-center p-5"><div className="h-[210px] w-full animate-pulse rounded-xl bg-white/5" /></div>

  if (data.length === 0) {
    return (
      <div className="contrast-panel flex h-[300px] flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10"><ChartNoAxesCombined className="h-5 w-5 text-zinc-300" /></div>
        <p className="text-sm font-semibold text-white">No latency history yet</p>
        <p className="mt-1 text-xs text-zinc-500">The first health check will start this graph.</p>
      </div>
    )
  }

  return (
    <div className="contrast-panel h-[300px] p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Performance</p><h3 className="mt-1 text-sm font-semibold text-white">Response time history</h3></div><span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-zinc-300">24h</span></div>
      <div className="relative h-[210px] w-full"><canvas ref={canvasRef} width={640} height={210} className="h-full w-full" /></div>
    </div>
  )
}
