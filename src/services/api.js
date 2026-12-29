// Single place that talks to the backend. UI code imports these functions and never calls fetch directly.
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1').replace(/\/$/, '')
const HINT = 'sbg:has-session' // non-secret flag: "this browser logged in before", so we only try to restore a session when it might work

let accessToken = null // kept in memory only; the refresh token lives in an HttpOnly cookie the browser manages
let refreshing = null  // shared promise: two simultaneous refreshes would look like token theft to the server

export class ApiError extends Error {
  constructor(status, message, errors = [], code) { super(message); this.status = status; this.errors = errors; this.code = code }
}

export const hasSessionHint = () => { try { return localStorage.getItem(HINT) === '1' } catch { return false } }
const setHint = (on) => { try { on ? localStorage.setItem(HINT, '1') : localStorage.removeItem(HINT) } catch { /* storage unavailable */ } }

async function send(path, { method = 'GET', body } = {}) {
  let res
  try {
    res = await fetch(BASE + path, {
      method,
      credentials: 'include', // required so the refresh cookie is sent and stored
      headers: { ...(body && { 'Content-Type': 'application/json' }), ...(accessToken && { Authorization: `Bearer ${accessToken}` }) },
      body: body && JSON.stringify(body)
    })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again.')
  }
  const json = await res.json().catch(() => null)
  return { res, json }
}

async function request(path, opts) {
  let { res, json } = await send(path, opts)
  if (res.status === 401 && json?.code === 'TOKEN_EXPIRED') {
    await refreshSession()
    ;({ res, json } = await send(path, opts))
  }
  if (!res.ok) throw new ApiError(res.status, json?.message || 'Something went wrong', json?.errors, json?.code)
  return json
}

const startSession = ({ user, accessToken: token }) => { accessToken = token; setHint(true); return user }

export function refreshSession() {
  refreshing ??= send('/auth/refresh', { method: 'POST' })
    .then(({ res, json }) => {
      if (!res.ok) { accessToken = null; setHint(false); throw new ApiError(res.status, json?.message || 'Session expired') }
      return startSession(json.data)
    })
    .finally(() => { refreshing = null })
  return refreshing
}

// ---- auth ----
export const register = (data) => request('/auth/register', { method: 'POST', body: data }).then((j) => j.data.user)
export const login = (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }).then((j) => startSession(j.data))
export async function logout() {
  try { await request('/auth/logout', { method: 'POST' }) } finally { accessToken = null; setHint(false) }
}

// ---- adapters: backend shape -> the shape the UI components already use ----
export const normalizeEvent = (e) => ({
  id: e._id, slug: e.slug, title: e.title, category: e.category,
  date: String(e.date).slice(0, 10), location: e.venue,
  startTime: e.startTime, endTime: e.endTime, speaker: e.speaker,
  registrationLink: e.registrationLink, description: e.description
})
export const normalizeProject = (p) => ({
  id: p._id, slug: p.slug, title: p.title, category: p.category,
  description: p.shortDescription || p.description, tags: p.technologies || [],
  contributors: (p.contributors || []).map((c) => c.name),
  github: p.githubUrl || '', demo: p.liveDemoUrl || ''
})

// ---- content (the backend caps one page at 50 items) ----
export const getEvents = () => request('/events?limit=50&sort=date').then((j) => j.data.map(normalizeEvent))
export const getEvent = (idOrSlug) => request(`/events/${encodeURIComponent(idOrSlug)}`).then((j) => normalizeEvent(j.data))
export const getProjects = () => request('/projects?limit=50').then((j) => j.data.map(normalizeProject))

// ---- creating content (the backend enforces who may do this) ----
export const createEvent = (data) => request('/events', { method: 'POST', body: data }).then((j) => normalizeEvent(j.data))
export const setEventStatus = (id, status) => request(`/events/${id}/status`, { method: 'PATCH', body: { status } })
export const createProject = (data) => request('/projects', { method: 'POST', body: data }).then((j) => normalizeProject(j.data))
export const setProjectStatus = (id, status) => request(`/projects/${id}/status`, { method: 'PATCH', body: { status } })


// ---- event registrations ----

export const registerForEvent = (eventId) =>
  request(`/registrations/${encodeURIComponent(eventId)}`, {
    method: 'POST'
  }).then((j) => j.data)

export const cancelEventRegistration = (eventId) =>
  request(`/registrations/${encodeURIComponent(eventId)}`, {
    method: 'DELETE'
  }).then((j) => j.data)

export const getEventRegistrationStatus = (eventId) =>
  request(`/registrations/status/${encodeURIComponent(eventId)}`)
    .then((j) => j.data)

export const getMyRegistrations = () =>
  request('/registrations/my').then((j) => j.data)

// ---- event participant management ----
export const getEventRegistrations = (eventId) =>
  request(`/registrations/event/${encodeURIComponent(eventId)}`)
    .then((j) => j.data)