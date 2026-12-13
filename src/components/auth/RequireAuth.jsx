import { Navigate, useLocation } from 'react-router-dom'
import Container from '../common/Container'
import { Loader } from '../common/Status'
import { useAuth } from '../../context/AuthContext'

// Redirects to /login when signed out; shows a message when the role is not allowed.
export default function RequireAuth({ roles, deniedMessage = 'You do not have permission to view this page.', children }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Container className="py-16"><Loader /></Container>
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (roles && !roles.includes(user.role)) return <Container className="py-16"><p className="text-muted">{deniedMessage}</p></Container>
  return children
}
