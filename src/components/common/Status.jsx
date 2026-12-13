export function Loader({ label = 'Loading...' }) {
  return <p role="status" className="border-t border-white/10 py-8 text-muted">{label}</p>
}
export function ErrorNotice({ message, onRetry }) {
  return (
    <div role="alert" className="border-t border-white/10 py-8">
      <p className="text-red-400">{message}</p>
      {onRetry && <button onClick={onRetry} className="mt-3 min-h-10 rounded-md border border-white/20 px-4 text-sm hover:border-sky hover:text-sky">Try again</button>}
    </div>
  )
}
