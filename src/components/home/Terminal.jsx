const lines = [
  { cmd: 'aws configure' },
  { cmd: 'aws s3 mb s3://sbg-first-bucket' },
  { out: 'make_bucket: sbg-first-bucket' },
  { cmd: 'aws s3 cp index.html s3://sbg-first-bucket/' },
  { out: 'upload: ./index.html to s3://sbg-first-bucket/index.html' }
]
export default function Terminal() {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-panel" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-aws" />
        <span className="ml-2 text-xs text-muted">workshop-01</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        {lines.map((l, i) => l.cmd
          ? <div key={i}><span className="text-aws">$ </span>{l.cmd}</div>
          : <div key={i} className="text-muted">{l.out}</div>)}
        <div><span className="text-aws">$ </span><span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-sky" /></div>
      </pre>
    </div>
  )
}