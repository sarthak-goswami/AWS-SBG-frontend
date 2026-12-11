import { Link } from 'react-router-dom'
const styles = {
  primary: 'bg-aws text-ink hover:bg-amber-400',
  outline: 'border border-white/20 text-fg hover:border-sky hover:text-sky'
}
export default function Button({ to, variant = 'primary', className = '', children, ...rest }) {
  const cls = `inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky ${styles[variant]} ${className}`
  return to ? <Link to={to} className={cls}>{children}</Link> : <button className={cls} {...rest}>{children}</button>
}
