
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Users } from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import Badge from '../components/common/Badge'
import { Loader, ErrorNotice } from '../components/common/Status'
import { EVENT_STAFF } from '../utils/constants'
import { useAuth } from '../context/AuthContext'
import {
  getEvent,
  getEventRegistrationStatus,
  registerForEvent,
  cancelEventRegistration
} from '../services/api'

import useFetch from '../hooks/useFetch'
import { formatDate } from '../utils/helpers'

export default function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  
  const { user, loading: authLoading } = useAuth()
  const canManageParticipants = user && EVENT_STAFF.includes(user.role)

  const {
    data: event,
    loading,
    error,
    status,
    reload
  } = useFetch(() => getEvent(id), [id])

  const [registration, setRegistration] = useState(null)
  const [registrationLoading, setRegistrationLoading] = useState(false)
  const [registrationBusy, setRegistrationBusy] = useState(false)
  const [registrationError, setRegistrationError] = useState('')
  const [registrationMessage, setRegistrationMessage] = useState('')

  // Fetch the current user's registration status.
  useEffect(() => {
    if (!event?.id || authLoading) return

    if (!user) {
      setRegistration(null)
      setRegistrationLoading(false)
      return
    }

    let active = true

    setRegistrationLoading(true)
    setRegistrationError('')

    getEventRegistrationStatus(event.id)
      .then((data) => {
        if (active) setRegistration(data)
      })
      .catch((err) => {
        if (active) setRegistrationError(err.message)
      })
      .finally(() => {
        if (active) setRegistrationLoading(false)
      })

    return () => {
      active = false
    }
  }, [event?.id, user, authLoading])

  // Register for the event.
  const handleRegister = async () => {
    if (!user) {
      navigate('/login', {
        state: { from: location.pathname }
      })
      return
    }

    setRegistrationBusy(true)
    setRegistrationError('')
    setRegistrationMessage('')

    try {
      await registerForEvent(event.id)

      setRegistration({
        isRegistered: true,
        status: 'registered'
      })

      setRegistrationMessage('You have successfully registered for this event!')
    } catch (err) {
      setRegistrationError(err.message)
    } finally {
      setRegistrationBusy(false)
    }
  }

  // Cancel the current registration.
  const handleCancel = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel your registration?'
    )

    if (!confirmed) return

    setRegistrationBusy(true)
    setRegistrationError('')
    setRegistrationMessage('')

    try {
      await cancelEventRegistration(event.id)

      setRegistration({
        isRegistered: false,
        status: 'cancelled'
      })

      setRegistrationMessage('Your registration has been cancelled.')
    } catch (err) {
      setRegistrationError(err.message)
    } finally {
      setRegistrationBusy(false)
    }
  }

  if (loading) {
    return (
      <Container className="py-16">
        <Loader />
      </Container>
    )
  }

  if (status === 404) {
    return (
      <Container className="py-16">
        <p>That event does not exist.</p>
        <Link className="text-sky" to="/events">
          Back to events
        </Link>
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-16">
        <ErrorNotice message={error} onRetry={reload} />
      </Container>
    )
  }

  const isRegistered = registration?.isRegistered
  const hasAttended = registration?.status === 'attended'

  return (
    <Container className="max-w-3xl py-12">
      <Link
        to="/events"
        className="text-sm text-muted hover:text-fg"
      >
        Back to events
      </Link>

      <div className="mt-6">
        <Badge>{event.category}</Badge>
      </div>

      <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        {event.title}
      </h1>

      <p className="mt-2 text-muted">
        {formatDate(event.date)} at {event.location}
      </p>

      <p className="mt-6 text-lg">
        {event.description}
      </p>

      <div className="mt-8 space-y-4">

        {/* Registration loading */}
        {(authLoading || registrationLoading) && (
          <p className="text-sm text-muted">
            Checking registration status...
          </p>
        )}

        {canManageParticipants && (
  <Button
    to={`/events/${event.id}/participants`}
    variant="outline"
  >
    <Users size={16} className="mr-2" />
    Manage Participants
  </Button>
)}

        {/* Already registered */}
        {!authLoading && !registrationLoading && isRegistered && (
          <div className="space-y-3">
            <p className="font-medium text-green-500">
              {hasAttended
                ? 'You have attended this event.'
                : 'You are registered for this event.'}
            </p>

            {!hasAttended && (
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={registrationBusy}
              >
                {registrationBusy
                  ? 'Please wait...'
                  : 'Cancel Registration'}
              </Button>
            )}
          </div>
        )}

        {/* Not registered */}
        {!authLoading &&
          !registrationLoading &&
          !isRegistered && (
            <div className="space-y-2">
              <Button
                onClick={handleRegister}
                disabled={registrationBusy}
              >
                {registrationBusy
                  ? 'Please wait...'
                  : 'Register for the event'}
              </Button>

              {!user && (
                <p className="text-sm text-muted">
                  You need to log in before registering.
                </p>
              )}
            </div>
          )}

        {/* Feedback */}
        {registrationMessage && (
          <p className="text-sm text-green-500" role="status">
            {registrationMessage}
          </p>
        )}

        {registrationError && (
          <p className="text-sm text-red-400" role="alert">
            {registrationError}
          </p>
        )}
      </div>
    </Container>
  )
}
