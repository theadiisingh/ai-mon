import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertTriangle, LoaderCircle, UserPlus } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import AuthShell from '../components/layout/AuthShell'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }))
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); setError('')
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return }
    if (formData.password.length < 8) { setError('Password must be at least 8 characters'); return }
    setLoading(true)
    try { await register(formData.email, formData.username, formData.password); navigate('/dashboard') }
    catch (err: any) { setError(err.message || 'Registration failed') }
    finally { setLoading(false) }
  }

  return (
    <AuthShell title="Create your workspace" subtitle="Set up an operator account and start monitoring in a minute.">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error ? <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5 rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm text-danger"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />{error}</motion.div> : null}
        <div><label htmlFor="username" className="label">Username</label><input id="username" name="username" type="text" autoComplete="username" required value={formData.username} onChange={handleChange} className="input" placeholder="operator" /></div>
        <div><label htmlFor="email" className="label">Email address</label><input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="input" placeholder="you@company.com" /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="password" className="label">Password</label><input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} value={formData.password} onChange={handleChange} className="input" placeholder="8+ characters" /></div>
          <div><label htmlFor="confirmPassword" className="label">Confirm</label><input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} value={formData.confirmPassword} onChange={handleChange} className="input" placeholder="Repeat password" /></div>
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary mt-3 w-full py-3">{loading ? <><LoaderCircle className="h-4 w-4 animate-spin" />Creating account</> : <><UserPlus className="h-4 w-4" />Create account</>}</button>
      </form>
      <p className="mt-7 text-center text-sm text-content-tertiary">Already registered? <Link to="/login" className="font-semibold text-content-primary underline decoration-border/30 underline-offset-4 hover:decoration-border/80">Sign in</Link></p>
    </AuthShell>
  )
}
