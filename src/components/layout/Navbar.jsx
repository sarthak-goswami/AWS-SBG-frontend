import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Cloud, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Container from '../common/Container'
import Button from '../common/Button'

const linkCls = ({ isActive }) =>
  `border-b-2 py-1.5 text-sm transition-colors ${isActive ? 'border-aws text-fg' : 'border-transparent text-muted hover:text-fg'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-t-2 border-white/10 border-t-aws bg-ink/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-md bg-aws text-ink"><Cloud className="h-5 w-5" aria-hidden /></span>AWS SBG <span className="hidden font-medium text-muted sm:inline">HCE Sonipat</span></Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>)}
          <Button to="/join" className="min-h-10">Join us</Button>
        </nav>
        <button className="p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-panel px-4 py-3 md:hidden" aria-label="Mobile">
          {[...navLinks, { to: '/join', label: 'Join us' }].map((l) =>
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
        </nav>
      )}
    </header>
  )
}
