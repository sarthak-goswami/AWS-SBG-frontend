import { Link } from 'react-router-dom'
import { navLinks } from '../../data/navigation'
import Container from '../common/Container'
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-panel py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:justify-between">
        <p className="max-w-sm text-sm text-muted">AWS Student Builder Group, Hindu College of Engineering, Sonipat. A student-led community learning cloud by building.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {[...navLinks, { to: '/join', label: 'Join us' }].map((l) => <li key={l.to}><Link className="text-muted hover:text-fg" to={l.to}>{l.label}</Link></li>)}
        </ul>
      </Container>
    </footer>
  )
}
