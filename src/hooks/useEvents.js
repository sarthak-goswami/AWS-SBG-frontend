import { useMemo, useState } from 'react'
import { initialEvents } from '../data/events'
// Swap initialEvents for an API call here later; the UI only sees this hook.
export default function useEvents() {
  const [events] = useState(initialEvents)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(() => ['All', ...new Set(events.map((e) => e.category))], [events])
  const filtered = useMemo(() => events.filter((e) =>
    (category === 'All' || e.category === category) &&
    (e.title + e.description).toLowerCase().includes(query.trim().toLowerCase())
  ), [events, query, category])
  return { events, filtered, categories, query, setQuery, category, setCategory }
}
