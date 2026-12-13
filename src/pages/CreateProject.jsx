import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import Field from '../components/common/Field'
import { useAuth } from '../context/AuthContext'
import { createProject, setProjectStatus } from '../services/api'
import { PROJECT_CATEGORIES, PROJECT_REVIEWERS } from '../utils/constants'
import { clean, splitList, isHttpUrl, isGithubUrl, mapServerErrors } from '../utils/helpers'

const empty = { title: '', category: '', shortDescription: '', description: '', technologies: '', githubUrl: '', liveDemoUrl: '', contributors: '', publishNow: false }

function validate(f) {
  const e = {}
  if (f.title.trim().length < 3) e.title = 'Title needs at least 3 characters.'
  if (!f.category) e.category = 'Select a category.'
  if (f.description.trim().length < 10) e.description = 'Description needs at least 10 characters.'
  if (!splitList(f.technologies).length) e.technologies = 'Add at least one technology.'
  if (f.githubUrl && !isGithubUrl(f.githubUrl.trim())) e.githubUrl = 'Enter a github.com link starting with https://'
  if (f.liveDemoUrl && !isHttpUrl(f.liveDemoUrl.trim())) e.liveDemoUrl = 'Enter a full link starting with http:// or https://'
  return e
}

export default function CreateProject() {
  const { user } = useAuth()
  const isReviewer = PROJECT_REVIEWERS.includes(user?.role)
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
      created = await createProject(clean({
        title: form.title.trim(), category: form.category, shortDescription: form.shortDescription.trim(), description: form.description.trim(),
        technologies: splitList(form.technologies), githubUrl: form.githubUrl.trim(), liveDemoUrl: form.liveDemoUrl.trim(),
        contributors: splitList(form.contributors).map((name) => ({ name }))
      }))
    } catch (ex) {
      const mapped = mapServerErrors(ex.errors)
      setErrors(mapped)
      if (!Object.keys(mapped).length) setFormError(ex.message)
      setBusy(false); return
    }
    let published = false, note = ''
    if (isReviewer && form.publishNow) {
      try { await setProjectStatus(created.id, 'published'); published = true }
      catch (ex) { note = `The project was saved as pending, but publishing failed: ${ex.message}` }
    }
    setDone({ title: created.title, published, note })
    setBusy(false)
  }

  if (done) return (
    <Container className="max-w-xl py-16"><div role="status">
      <h1 className="font-display text-3xl font-bold">{done.published ? 'Project published' : 'Project submitted'}</h1>
      <p className="mt-3 text-muted">{done.note || (done.published ? `"${done.title}" is live on the projects page.` : `"${done.title}" is waiting for review. It will appear on the projects page once a project manager approves it.`)}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to="/projects">Back to projects</Button>
        <Button variant="outline" onClick={() => { setForm(empty); setDone(null) }}>Submit another</Button>
      </div></div>
    </Container>
  )
  return (
    <Container className="max-w-2xl py-12">
      <Link to="/projects" className="text-sm text-muted hover:text-fg">Back to projects</Link>
      <div className="mt-4"><SectionHeading title="Submit a project" text="Share something you built on AWS. A project manager reviews it before it goes public." /></div>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field id="title" label="Project title" {...bind('title')} />
        <Field id="category" label="Category" as="select" {...bind('category')}><option value="">Select</option>{PROJECT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Field>
        <Field id="shortDescription" label="Short summary (optional)" maxLength={300} {...bind('shortDescription')} />
        <Field id="description" label="Description" as="textarea" rows={6} {...bind('description')} />
        <Field id="technologies" label="Technologies" hint="Separate with commas, e.g. S3, Lambda, DynamoDB" {...bind('technologies')} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="githubUrl" label="GitHub link (optional)" type="url" placeholder="https://github.com/..." {...bind('githubUrl')} />
          <Field id="liveDemoUrl" label="Live demo link (optional)" type="url" placeholder="https://" {...bind('liveDemoUrl')} />
        </div>
        <Field id="contributors" label="Contributors (optional)" hint="Names separated by commas" {...bind('contributors')} />
        {isReviewer && <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.publishNow} onChange={(e) => setForm({ ...form, publishNow: e.target.checked })} /> Publish immediately</label>}
        {formError && <p className="text-sm text-red-400" role="alert">{formError}</p>}
        <Button type="submit" disabled={busy}>{busy ? 'Submitting...' : 'Submit project'}</Button>
      </form>
    </Container>
  )
}
