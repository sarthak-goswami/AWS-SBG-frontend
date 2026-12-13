import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import Badge from '../common/Badge'
import { getCategoryStyle } from '../../utils/constants'
import { formatDate, isUpcoming } from '../../utils/helpers'

function DateTile({ iso, past , color}) {
  const d = new Date(iso)
  return (
    <time dateTime={iso} title={formatDate(iso)} className={`w-16 shrink-0 self-start overflow-hidden rounded-md border border-white/10 bg-card text-center ${past ? 'opacity-60' : ''}`}>
      <span className={`block py-0.5 text-xs font-medium text-ink ${past ? 'bg-muted' : color}`}>{d.toLocaleString('en-IN', { month: 'short' })}</span>
      <span className="block py-1.5 font-display text-2xl font-bold">{d.getDate()}</span>
    </time>
  )
}

export default function EventCard({ event }) {
  const past = !isUpcoming(event.date)
  const style = getCategoryStyle(event.category)
  return (
    <article className="group flex gap-4 border-t border-white/10 py-5">
      <DateTile iso={event.date} past={past} color={style.bg}/>
      <div>
        <div className="mb-1 flex items-center gap-2"><Badge tone={style.text}>{event.category}</Badge>{past && <span className="text-xs text-muted">Past</span>}</div>
        <h3 className="font-display text-lg font-bold"><Link to={`/events/${event.id}`} className="group-hover:text-aws">{event.title}</Link></h3>
        <p className="mt-1 text-sm text-muted">{event.description}</p>
        <p className="mt-1 text-sm text-muted">{event.registrationLink}</p>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5" />{event.location}</p>
      </div>
    </article>
  )
}