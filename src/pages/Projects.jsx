import { useState } from 'react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import { initialProjects } from '../data/projects'
export default function Projects() {
  const [projects] = useState(initialProjects)
  const [cat, setCat] = useState('All')
  const cats = ['All', ...new Set(projects.map((p) => p.category))]
  const shown = projects.filter((p) => cat === 'All' || p.category === cat)
  return (
    <Container className="py-12">
      <SectionHeading title="Student projects" text="Things members have built on AWS." />
      <div className="mb-6 flex flex-wrap gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`min-h-10 rounded-md border px-3 text-sm ${cat === c ? 'border-aws text-aws' : 'border-white/10 text-muted'}`}>{c}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{shown.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
    </Container>
  )
}
