import { useState } from 'react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import { Loader, ErrorNotice } from '../components/common/Status'
import Button from '../components/common/Button'
import { getProjects } from '../services/api'
import useFetch from '../hooks/useFetch'

export default function Projects() {
  const { data, loading, error, reload } = useFetch(getProjects)
  const projects = data ?? []
  const [cat, setCat] = useState('All')
  const cats = ['All', ...new Set(projects.map((p) => p.category))]
  const shown = projects.filter((p) => cat === 'All' || p.category === cat)
  return (
    <Container className="py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionHeading title="Student projects" text="Things members have built on AWS." />
        <Button to="/projects/new">Submit a project</Button>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`min-h-10 rounded-md border px-3 text-sm ${cat === c ? 'border-aws text-aws' : 'border-white/10 text-muted'}`}>{c}</button>)}
      </div>
      {loading ? <Loader /> : error ? <ErrorNotice message={error} onRetry={reload} />
        : shown.length ? <div className="grid gap-4 sm:grid-cols-2">{shown.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
        : <p className="border-t border-white/10 py-8 text-muted">No projects published yet.</p>}
    </Container>
  )
}
