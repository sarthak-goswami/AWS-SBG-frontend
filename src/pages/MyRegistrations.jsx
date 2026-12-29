
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, ArrowRight } from 'lucide-react'

import Container from '../components/common/Container'
import Button from '../components/common/Button'
import { Loader, ErrorNotice } from '../components/common/Status'
import { getMyRegistrations } from '../services/api'
import { formatDate } from '../utils/helpers'

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchRegistrations = async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getMyRegistrations()
      setRegistrations(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRegistrations()
  }, [])

  return (
    <Container className="py-12">
      <div className="mb-10">
        <p className="text-sm font-medium text-aws">YOUR ACTIVITY</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          My Registrations
        </h1>
        <p className="mt-2 text-muted">
          Keep track of the events you've signed up for.
        </p>
      </div>

      {loading && <Loader />}

      {!loading && error && (
        <ErrorNotice message={error} onRetry={fetchRegistrations} />
      )}

      {!loading && !error && registrations.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-panel p-10 text-center">
          <CalendarDays className="mx-auto h-10 w-10 text-muted" />

          <h2 className="mt-4 text-xl font-semibold">
            No registrations yet
          </h2>

          <p className="mt-2 text-muted">
            Explore upcoming events and register for something interesting.
          </p>

          <Button to="/events" className="mt-6">
            Explore Events
          </Button>
        </div>
      )}

      {!loading && !error && registrations.length > 0 && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {registrations.length} registration(s)
          </p>

          {registrations.map((registration) => {
            const event = registration.event

            if (!event) return null

            const statusStyles = {
              registered: 'bg-green-500/10 text-green-400',
              cancelled: 'bg-red-500/10 text-red-400',
              attended: 'bg-sky-500/10 text-sky-400'
            }

            return (
              <div
                key={registration._id}
                className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-panel p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold">
                      {event.title}
                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[registration.status] ||
                        'bg-white/10 text-muted'
                      }`}
                    >
                      {registration.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {formatDate(event.date)}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {event.venue}
                    </span>
                  </div>
                </div>

                <Button
                  to={`/events/${event.slug || event._id}`}
                  variant="outline"
                  className="shrink-0"
                >
                  View Event <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </Container>
  )
}
