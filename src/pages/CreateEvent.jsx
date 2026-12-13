import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import Field from '../components/common/Field'
import { createEvent, setEventStatus } from '../services/api'
import { EVENT_CATEGORIES } from '../utils/constants'
import { clean, splitList, isHttpUrl, mapServerErrors } from '../utils/helpers'

const empty = { title: '', category: '', date: '', startTime: '', endTime: '', venue: '', speaker: '', registrationLink: '', shortDescription: '', description: '', tags: '', publishNow: false }

function validate(f) {
  const e = {}
  if (f.title.trim().length < 3) e.title = 'Title needs at least 3 characters.'
  if (!f.category) e.category = 'Select a category.'
  if (!f.date) e.date = 'Pick the event date.'
  if (!f.startTime) e.startTime = 'Pick a start time.'
  if (f.endTime && f.startTime && f.endTime <= f.startTime) e.endTime = 'End time must be after the start time.'
  if (f.venue.trim().length < 2) e.venue = 'Enter the venue.'
  if (f.registrationLink && !isHttpUrl(f.registrationLink.trim())) e.registrationLink = 'Enter a full link starting with http:// or https://'
  if (f.description.trim().length < 10) e.description = 'Description needs at least 10 characters.'
  return e
}

export default function CreateEvent() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(null)
  const bind = (k) => ({ value: form[k], onChange: (e) => setForm((f) => ({ ...f, [k]: e.target.value })), error: errors[k] })

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found); setFormError('')
    if (Object.keys(found).length) return
    setBusy(true)
    let created
    try {
      created = await createEvent(clean({
        title: form.title.trim(), category: form.category, date: form.date, startTime: form.startTime, endTime: form.endTime,
        venue: form.venue.trim(), speaker: form.speaker.trim(), registrationLink: form.registrationLink.trim(),
        shortDescription: form.shortDescription.trim(), description: form.description.trim(), tags: splitList(form.tags)
      }))
    } catch (ex) {
      const mapped = mapServerErrors(ex.errors)
      setErrors(mapped)
      if (!Object.keys(mapped).length) setFormError(ex.message)
      setBusy(false); return
    }
    let published = false, note = ''
    if (form.publishNow) {
      try { await setEventStatus(created.id, 'published'); published = true }
      catch (ex) { note = `The event was saved as a draft, but publishing failed: ${ex.message}` }
    }
    setDone({ id: created.id, title: created.title, published, note })
    setBusy(false)
  }

  if (done) return (
    <Container className="max-w-xl py-16"><div role="status">
      <h1 className="font-display text-3xl font-bold">Event created</h1>
      <p className="mt-3 text-muted">{done.note || (done.published ? `"${done.title}" is live on the events page.` : `"${done.title}" was saved as a draft. It stays hidden from visitors until it is published.`)}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to={`/events/${done.id}`}>View event</Button>
        <Button variant="outline" onClick={() => { setForm(empty); setDone(null) }}>Create another</Button>
      </div></div>
    </Container>
  )
  return (
    <Container className="max-w-2xl py-12">
      <Link to="/events" className="text-sm text-muted hover:text-fg">Back to events</Link>
      <div className="mt-4"><SectionHeading title="Create an event" text="New events are saved as drafts unless you publish them now." /></div>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field id="title" label="Title" {...bind('title')} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="category" label="Category" as="select" {...bind('category')}><option value="">Select</option>{EVENT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Field>
          <Field id="venue" label="Venue" {...bind('venue')} />
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field id="date" label="Date" type="date" {...bind('date')} />
          <Field id="startTime" label="Start time" type="time" {...bind('startTime')} />
          <Field id="endTime" label="End time (optional)" type="time" {...bind('endTime')} />
        </div>
        <Field id="speaker" label="Speaker (optional)" {...bind('speaker')} />
        <Field id="registrationLink" label="Registration link (optional)" type="url" placeholder="https://" {...bind('registrationLink')} />
        <Field id="shortDescription" label="Short summary (optional)" maxLength={300} {...bind('shortDescription')} />
        <Field id="description" label="Description" as="textarea" rows={6} {...bind('description')} />
        <Field id="tags" label="Tags (optional)" hint="Separate with commas, e.g. aws, cloud" {...bind('tags')} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.publishNow} onChange={(e) => setForm({ ...form, publishNow: e.target.checked })} /> Publish immediately</label>
        {formError && <p className="text-sm text-red-400" role="alert">{formError}</p>}
        <Button type="submit" disabled={busy}>{busy ? 'Saving...' : 'Create event'}</Button>
      </form>
    </Container>
  )
}
