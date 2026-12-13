import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from || '/'
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return setError('Enter your email and password.')
    setBusy(true); setError('')
    try { await login(form.email.trim(), form.password); navigate(from, { replace: true }) }
    catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <Container className="max-w-md py-12">
      <SectionHeading title="Log in" text="Use the email and password you registered with." />
      <form onSubmit={submit} noValidate className="space-y-5">
        <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" className="field" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
        <Button type="submit" disabled={busy}>{busy ? 'Logging in...' : 'Log in'}</Button>
        <p className="text-sm text-muted">No account yet? <Link className="text-sky hover:underline" to="/join">Join the group</Link></p>
      </form>
    </Container>
  )
}
