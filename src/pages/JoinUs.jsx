import { useState } from 'react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { isEmail } from '../utils/helpers'
import { BRANCHES, YEARS, INTERESTS } from '../utils/constants'

const empty = { name: '', email: '', branch: '', year: '', interests: [] }

export default function JoinUs() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const toggle = (i) => set('interests', form.interests.includes(i) ? form.interests.filter((x) => x !== i) : [...form.interests, i])

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 2) err.name = 'Enter your full name.'
    if (!isEmail(form.email)) err.email = 'Enter a valid email address.'
    if (!form.branch) err.branch = 'Select your branch.'
    if (!form.year) err.year = 'Select your year.'
    if (!form.interests.length) err.interests = 'Pick at least one area.'
    setErrors(err)
    if (!Object.keys(err).length) setDone(true) // replace with services/api.js call later
  }

  if (done) return (
    <Container className="max-w-xl py-16" ><div role="status">
      <h1 className="font-display text-3xl font-bold">You are on the list, {form.name.split(' ')[0]}.</h1>
      <p className="mt-3 text-muted">We will email {form.email} with the next meetup details.</p>
      <Button className="mt-6" variant="outline" onClick={() => { setForm(empty); setDone(false) }}>Register someone else</Button></div>
    </Container>
  )
  const Err = ({ k }) => errors[k] ? <p className="mt-1 text-sm text-red-400" role="alert">{errors[k]}</p> : null
  return (
    <Container className="max-w-xl py-12">
      <SectionHeading title="Join the group" text="Free for all students of the college." />
      <form onSubmit={submit} noValidate className="space-y-5">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" className="field" value={form.name} onChange={(e) => set('name', e.target.value)} /><Err k="name" /></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="field" value={form.email} onChange={(e) => set('email', e.target.value)} /><Err k="email" /></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label className="label" htmlFor="branch">Branch</label>
            <select id="branch" className="field" value={form.branch} onChange={(e) => set('branch', e.target.value)}><option value="">Select</option>{BRANCHES.map((b) => <option key={b}>{b}</option>)}</select><Err k="branch" /></div>
          <div><label className="label" htmlFor="year">Year</label>
            <select id="year" className="field" value={form.year} onChange={(e) => set('year', e.target.value)}><option value="">Select</option>{YEARS.map((y) => <option key={y}>{y}</option>)}</select><Err k="year" /></div>
        </div>
        <fieldset><legend className="label">Areas of interest</legend>
          <div className="flex flex-wrap gap-2">{INTERESTS.map((i) => (
            <button type="button" key={i} aria-pressed={form.interests.includes(i)} onClick={() => toggle(i)}
              className={`min-h-10 rounded-md border px-3 text-sm ${form.interests.includes(i) ? 'border-aws text-aws' : 'border-white/10 text-muted'}`}>{i}</button>))}</div><Err k="interests" /></fieldset>
        <Button type="submit">Register</Button>
      </form>
    </Container>
  )
}
