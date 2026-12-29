
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, Download, ArrowLeft, Users } from 'lucide-react'

import Container from '../components/common/Container'
import Button from '../components/common/Button'
import { Loader, ErrorNotice } from '../components/common/Status'
import { getEventRegistrations } from '../services/api'
import { formatDate } from '../utils/helpers'

const getParticipant = (registration) => registration.user || {}

const escapeCSV = (value) => {
  const text = String(value ?? '')
  return `"${text.replace(/"/g, '""')}"`
}

const downloadCSV = (rows, eventTitle) => {
  const headers = [
    'Name',
    'Email',
    'Roll Number',
    'Branch',
    'Year',
    'Registration Status',
    'Registered At'
  ]

  const csvRows = rows.map((registration) => {
    const user = getParticipant(registration)

    return [
      user.name,
      user.email,
      user.rollNo,
      user.branch,
      user.year,
      registration.status,
      registration.registeredAt
        ? new Date(registration.registeredAt).toLocaleString()
        : ''
    ].map(escapeCSV).join(',')
  })

  const csv = [headers.map(escapeCSV).join(','), ...csvRows].join('\n')
  const blob = new Blob(['\uFEFF' + csv], {
    type: 'text/csv;charset=utf-8;'
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${eventTitle.trim().replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-participants.csv`

  document.body.appendChild(link)
  link.click()
  link.remove()

  URL.revokeObjectURL(url)
}

export default function EventParticipants() {
  const { id } = useParams()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [branch, setBranch] = useState('all')
  const [year, setYear] = useState('all')
  const [status, setStatus] = useState('all')

  const fetchParticipants = async () => {
    setLoading(true)
    setError('')

    try {
      const result = await getEventRegistrations(id)
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchParticipants()
  }, [id])

  const registrations = data?.registrations || []

  const branches = useMemo(
    () => [...new Set(
      registrations.map((r) => getParticipant(r).branch).filter(Boolean)
    )].sort(),
    [registrations]
  )

  const years = useMemo(
    () => [...new Set(
      registrations.map((r) => getParticipant(r).year).filter(Boolean)
    )].sort(),
    [registrations]
  )

  const filteredRegistrations = useMemo(() => {
    const query = search.trim().toLowerCase()

    return registrations.filter((registration) => {
      const user = getParticipant(registration)

      const matchesSearch = [
        user.name,
        user.email,
        user.rollNo
      ].some((value) => String(value || '').toLowerCase().includes(query))

      const matchesBranch =
        branch === 'all' || user.branch === branch

      const matchesYear =
        year === 'all' || user.year === year

      const matchesStatus =
        status === 'all' || registration.status === status

      return matchesSearch && matchesBranch && matchesYear && matchesStatus
    })
  }, [registrations, search, branch, year, status])

  const activeCount = registrations.filter(
    (r) => r.status === 'registered'
  ).length

  const attendedCount = registrations.filter(
    (r) => r.status === 'attended'
  ).length

  if (loading) {
    return (
      <Container className="py-16">
        <Loader />
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-16">
        <ErrorNotice message={error} onRetry={fetchParticipants} />
      </Container>
    )
  }

  if (!data) return null

  return (
    <Container className="py-12">
      <Link
        to={`/events/${id}`}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft size={16} />
        Back to event
      </Link>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-aws">EVENT MANAGEMENT</p>
          <h1 className="mt-2 font-display text-3xl font-bold">
            Participants
          </h1>
          <p className="mt-2 text-muted">
            {data.event?.title}
            {data.event?.date && ` · ${formatDate(data.event.date)}`}
          </p>
        </div>

        <Button
          onClick={() => downloadCSV(filteredRegistrations, data.event?.title || 'event')}
          disabled={filteredRegistrations.length === 0}
        >
          <Download size={17} className="mr-2" />
          Export CSV ({filteredRegistrations.length})
        </Button>
      </div>

      {/* Statistics */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-panel p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total participants</p>
            <Users className="text-aws" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold">{data.total}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-panel p-5">
          <p className="text-sm text-muted">Active registrations</p>
          <p className="mt-3 text-3xl font-bold">{activeCount}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-panel p-5">
          <p className="text-sm text-muted">Attended</p>
          <p className="mt-3 text-3xl font-bold">{attendedCount}</p>
        </div>
      </div>

      {/* Search and filters */}
      <div className="mt-8 rounded-xl border border-white/10 bg-panel p-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or roll number..."
            className="min-h-11 w-full rounded-md border border-white/10 bg-ink pl-10 pr-4 text-sm outline-none focus:border-sky"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="min-h-11 rounded-md border border-white/10 bg-ink px-3 text-sm"
          >
            <option value="all">All branches</option>
            {branches.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="min-h-11 rounded-md border border-white/10 bg-ink px-3 text-sm"
          >
            <option value="all">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="min-h-11 rounded-md border border-white/10 bg-ink px-3 text-sm"
          >
            <option value="all">All statuses</option>
            <option value="registered">Registered</option>
            <option value="cancelled">Cancelled</option>
            <option value="attended">Attended</option>
          </select>
        </div>
      </div>

      {/* Participants table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-panel text-muted">
            <tr>
              <th className="px-5 py-4 font-medium">Participant</th>
              <th className="px-5 py-4 font-medium">Roll number</th>
              <th className="px-5 py-4 font-medium">Branch</th>
              <th className="px-5 py-4 font-medium">Year</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Registered on</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/10">
            {filteredRegistrations.map((registration) => {
              const user = getParticipant(registration)

              return (
                <tr key={registration._id} className="hover:bg-panel/60">
                  <td className="px-5 py-4">
                    <p className="font-medium">{user.name || 'Unknown'}</p>
                    <p className="mt-1 text-xs text-muted">{user.email}</p>
                  </td>

                  <td className="px-5 py-4">{user.rollNo || '-'}</td>
                  <td className="px-5 py-4">{user.branch || '-'}</td>
                  <td className="px-5 py-4">{user.year || '-'}</td>
                  <td className="px-5 py-4 capitalize">{registration.status}</td>
                  <td className="px-5 py-4 text-muted">
                    {registration.registeredAt
                      ? new Date(registration.registeredAt).toLocaleDateString()
                      : '-'}
                  </td>
                </tr>
              )
            })}

            {filteredRegistrations.length === 0 && (
              <tr>
                <td colSpan="6" className="px-5 py-12 text-center text-muted">
                  No participants match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-sm text-muted">
        Showing {filteredRegistrations.length} of {registrations.length} records.
      </p>
    </Container>
  )
}
