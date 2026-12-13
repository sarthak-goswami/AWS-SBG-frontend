// Label + control + error text. Use as="textarea" or as="select" for other controls.
export default function Field({ id, label, error, hint, as: Tag = 'input', className = '', children, ...props }) {
  return (
    <div className={className}>
      <label className="label" htmlFor={id}>{label}</label>
      <Tag id={id} className="field" aria-invalid={!!error} {...props}>{children}</Tag>
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-sm text-red-400" role="alert">{error}</p>}
    </div>
  )
}
