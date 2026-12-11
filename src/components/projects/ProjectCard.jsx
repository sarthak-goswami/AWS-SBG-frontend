import Badge from '../common/Badge'
import { getCategoryStyle } from '../../utils/constants'

export default function ProjectCard({ project: p }) {
  const style = getCategoryStyle(p.category)
  return (
    <article className={`rounded-lg border border-white/10 border-l-2 ${style.border} bg-card p-5 transition-colors hover:border-white/20`}>
      <p className={`text-xs ${style.text}`}>{p.category}</p>
      <h3 className="mt-1 font-display text-lg font-bold">{p.title}</h3>
      <p className="mt-2 text-sm text-muted">{p.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
      <p className="mt-3 text-xs text-muted">By {p.contributors.join(', ')}</p>
      {(p.github || p.demo) && (
        <p className="mt-3 flex gap-4 text-sm">
          {p.github && <a className="text-sky hover:underline" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
          {p.demo && <a className="text-sky hover:underline" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
        </p>
      )}
    </article>
  )
}
