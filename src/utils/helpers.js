export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const isUpcoming = (iso) => new Date(iso) >= new Date(new Date().toDateString())
export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)

export const splitList = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)
export const isHttpUrl = (v) => /^https?:\/\/\S+$/i.test(v)
export const isGithubUrl = (v) => { try { return isHttpUrl(v) && ['github.com', 'www.github.com'].includes(new URL(v).hostname) } catch { return false } }
// Drop empty optional values: the backend rejects "" for URL fields
export const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)))
// Backend errors [{ field: 'tags.0', message }] -> { tags: message }
export const mapServerErrors = (errors = []) => Object.fromEntries(errors.map((e) => [e.field.split('.')[0], e.message]))
