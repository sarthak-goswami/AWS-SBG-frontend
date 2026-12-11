export default function Badge({ children, tone = 'text-sky' }) {
  return <span className={`rounded border border-white/10 px-2 py-0.5 text-xs ${tone}`}>{children}</span>
}