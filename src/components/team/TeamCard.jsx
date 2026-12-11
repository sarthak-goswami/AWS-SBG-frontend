export default function TeamCard({ member }) {
  return (
    <li className="flex items-center gap-3 border-t border-white/10 py-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card font-display text-aws" aria-hidden>{member.name[0]}</span>
      <div><p className="font-medium">{member.name}</p><p className="text-sm text-muted">{member.role}</p></div>
    </li>
  )
}
