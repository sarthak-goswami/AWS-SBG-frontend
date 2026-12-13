import { useEffect, useState } from 'react'

// Runs an async loader and exposes { data, loading, error, reload }.
export default function useFetch(loader, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: null }))
    loader()
      .then((data) => { if (!cancelled) setState({ data, loading: false, error: null }) })
      .catch((e) => { if (!cancelled) setState({ data: null, loading: false, error: e.message, status: e.status }) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick])
  return { ...state, reload: () => setTick((t) => t + 1) }
}
