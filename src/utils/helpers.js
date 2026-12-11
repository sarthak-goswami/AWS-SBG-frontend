export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const isUpcoming = (iso) => new Date(iso) >= new Date(new Date().toDateString())
export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)
