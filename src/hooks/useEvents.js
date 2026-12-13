import { useMemo, useState } from 'react'
import { getEvents } from '../services/api'
import useFetch from './useFetch'

// Events come from the API; search and category filtering stay client-side, exactly as before.
export default function useEvents() {
  const { data, loading, error, reload } = useFetch(getEvents)
  const events = useMemo(() => data ?? [], [data])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(() => ['All', ...new Set(events.map((e) => e.category))], [events])
  const filtered = useMemo(() => events.filter((e) =>
    (category === 'All' || e.category === category) &&
    (e.title + e.description).toLowerCase().includes(query.trim().toLowerCase())
  ), [events, query, category])
  return { events, filtered, categories, query, setQuery, category, setCategory, loading, error, reload }
}
