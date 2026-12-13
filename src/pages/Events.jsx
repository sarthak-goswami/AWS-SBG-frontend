import { Search } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import EventCard from '../components/events/EventCard'
import { Loader, ErrorNotice } from '../components/common/Status'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import { EVENT_STAFF } from '../utils/constants'
import useEvents from '../hooks/useEvents'
export default function Events() {
  const { filtered, categories, query, setQuery, category, setCategory, loading, error, reload } = useEvents()
  const { user } = useAuth()
  return (
    <Container className="py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionHeading title="Events" text="Workshops, study groups and hackathons." />
        {user && EVENT_STAFF.includes(user.role) && <Button to="/events/new">Create event</Button>}
      </div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted" aria-hidden />
          <input className="field pl-9" type="search" placeholder="Search events" aria-label="Search events" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
              className={`min-h-10 rounded-md border px-3 text-sm ${category === c ? 'border-aws text-aws' : 'border-white/10 text-muted hover:text-fg'}`}>{c}</button>
          ))}
        </div>
      </div>
      {loading ? <Loader /> : error ? <ErrorNotice message={error} onRetry={reload} /> : filtered.length ? filtered.map((e) => <EventCard key={e.id} event={e} />)
        : <p className="border-t border-white/10 py-8 text-muted">No events match. Clear the search or pick another category.</p>}
    </Container>
  )
}
