import Container from '../components/common/Container'
import Button from '../components/common/Button'
export default function NotFound() {
  return <Container className="py-24"><h1 className="font-display text-4xl font-bold">Page not found</h1><p className="mt-3 text-muted">The link may be old or mistyped.</p><Button to="/" className="mt-6">Go home</Button></Container>
}
