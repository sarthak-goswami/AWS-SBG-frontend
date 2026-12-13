import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Cloud, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Container from '../common/Container'
import Button from '../common/Button'
import { useAuth } from '../../context/AuthContext'

const linkCls = ({ isActive }) =>
  `border-b-2 py-1.5 text-sm transition-colors ${isActive ? 'border-aws text-fg' : 'border-transparent text-muted hover:text-fg'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, loading, logout } = useAuth()
  return (
    <header className="sticky top-0 z-40 border-b border-t-2 border-white/10 border-t-aws bg-ink/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-md bg-aws text-ink"><Cloud className="h-5 w-5" aria-hidden /></span>AWS SBG <span className="hidden font-medium text-muted sm:inline">HCE Sonipat</span></Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>)}
          {!loading && (user ? (
            <>
              <span className="text-sm text-muted">{user.name.split(' ')[0]}</span>
              <Button variant="outline" className="min-h-10" onClick={logout}>Log out</Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkCls}>Log in</NavLink>
              <Button to="/join" className="min-h-10">Join us</Button>
            </>
          ))}
        </nav>
        <button className="p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-panel px-4 py-3 md:hidden" aria-label="Mobile">
          {[...navLinks, ...(user ? [] : [{ to: '/login', label: 'Log in' }, { to: '/join', label: 'Join us' }])].map((l) =>
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
          {user && <button className="py-1.5 text-left text-sm text-muted hover:text-fg" onClick={() => { setOpen(false); logout() }}>Log out ({user.name.split(' ')[0]})</button>}
        </nav>
      )}
    </header>
  )
}
