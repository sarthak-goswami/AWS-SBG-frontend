import Container from '../common/Container'
const services = ['EC2', 'S3', 'Lambda', 'DynamoDB', 'IAM', 'CloudFront']
export default function ServiceStrip() {
  return (
    <div className="border-b border-white/10 bg-panel">
      <Container className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-sm">
        <span className="text-muted">Services you will use in our workshops</span>
        <ul className="flex flex-wrap gap-2">{services.map((s) => <li key={s} className="rounded border border-white/10 px-2.5 py-1 font-mono text-xs text-sky">{s}</li>)}</ul>
      </Container>
    </div>
  )
}