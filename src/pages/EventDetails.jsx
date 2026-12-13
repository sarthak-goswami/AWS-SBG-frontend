import { Link, useParams } from 'react-router-dom'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import Badge from '../components/common/Badge'
import { Loader, ErrorNotice } from '../components/common/Status'
import { getEvent } from '../services/api'
import useFetch from '../hooks/useFetch'
import { formatDate, isUpcoming } from '../utils/helpers'

export default function EventDetails() {
  const { id } = useParams()
  const { data: event, loading, error, status, reload } = useFetch(() => getEvent(id), [id])
  if (loading) return <Container className="py-16"><Loader /></Container>
  if (status === 404) return <Container className="py-16"><p>That event does not exist.</p><Link className="text-sky" to="/events">Back to events</Link></Container>
  if (error) return <Container className="py-16"><ErrorNotice message={error} onRetry={reload} /></Container>
  return (
    <Container className="max-w-3xl py-12">
      <Link to="/events" className="text-sm text-muted hover:text-fg">Back to events</Link>
      <div className="mt-6"><Badge>{event.category}</Badge></div>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{event.title}</h1>
      <p className="mt-2 text-muted">{formatDate(event.date)} at {event.location}</p>
      <p className="mt-6 text-lg">{event.description}</p>
      {/* <Link to={event.registrationLink}>Register for the event</Link> */}
      <div className="mt-8">{isUpcoming(event.date) ? <Button to={event.registrationLink}>Register for the event</Button> : <p className="text-muted">This event has ended.</p>}</div>
    </Container>
  )
}
