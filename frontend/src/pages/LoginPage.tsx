import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertTriangle, LoaderCircle, LogIn } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import AuthShell from '../components/layout/AuthShell'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); setError(''); setLoading(true)
    try { await login(email, password); window.location.href = '/dashboard' }
    catch (err: any) { setError(err.message || 'Invalid credentials') }
    finally { setLoading(false) }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to open your live monitoring workspace.">
      <form onSubmit={handleSubmit} className="space-y-5">
        {error ? (
          <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5 rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm text-danger">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />{error}
          </motion.div>
        ) : null}
        <div><label htmlFor="email" className="label">Email address</label><input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="input" placeholder="you@company.com" /></div>
        <div><label htmlFor="password" className="label">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="input" placeholder="••••••••" /></div>
        <button type="submit" disabled={loading} className="btn btn-primary mt-2 w-full py-3">
          {loading ? <><LoaderCircle className="h-4 w-4 animate-spin" />Signing in</> : <><LogIn className="h-4 w-4" />Sign in</>}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-content-tertiary">New to AI MON? <Link to="/register" className="font-semibold text-content-primary underline decoration-border/30 underline-offset-4 hover:decoration-border/80">Create an account</Link></p>
    </AuthShell>
  )
}
