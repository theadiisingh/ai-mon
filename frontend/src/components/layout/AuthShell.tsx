import { ReactNode } from 'react'
import { Activity, Radar, ShieldCheck } from 'lucide-react'
import AmbientBackdrop from './AmbientBackdrop'
import ThemeToggle from './ThemeToggle'

interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
}

export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="app-stage flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-10">
      <AmbientBackdrop />
      <div className="liquid-glass relative z-10 grid w-full max-w-[1080px] overflow-hidden rounded-[34px] lg:min-h-[680px] lg:grid-cols-[1.08fr_.92fr]">
        <aside className="contrast-panel glass-reflection m-3 hidden flex-col justify-between rounded-[27px] p-9 lg:flex">
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-black"><Radar className="h-5 w-5" /></div>
            <div><p className="font-semibold tracking-[-0.03em] text-white">AI MON</p><p className="text-xs text-zinc-500">Intelligent operations</p></div>
          </div>

          <div className="relative z-10 py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Always watching</p>
            <h2 className="mt-4 max-w-md text-4xl font-medium leading-[1.08] tracking-[-0.06em] text-white">Clarity for every service you operate.</h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">Monitor availability, investigate latency and understand failures from one quiet control surface.</p>
            <div className="mt-9 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"><Activity className="h-4 w-4 text-zinc-300" /><p className="mt-5 font-mono text-xl text-white">24/7</p><p className="mt-1 text-xs text-zinc-500">Continuous checks</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"><ShieldCheck className="h-4 w-4 text-zinc-300" /><p className="mt-5 font-mono text-xl text-white">Live</p><p className="mt-1 text-xs text-zinc-500">Operational insight</p></div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-zinc-600">Private workspace · Secure authentication</p>
        </aside>

        <main className="flex min-h-[640px] flex-col p-5 sm:p-9 lg:p-10">
          <div className="flex items-center justify-between lg:justify-end">
            <div className="flex items-center gap-2 lg:hidden"><Radar className="h-5 w-5 text-content-primary" /><span className="font-semibold tracking-[-0.03em]">AI MON</span></div>
            <ThemeToggle />
          </div>
          <div className="my-auto mx-auto w-full max-w-[390px] py-8">
            <p className="eyebrow">Secure workspace</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-content-primary">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-content-tertiary">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
