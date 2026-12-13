import { createContext, useContext, useEffect, useState } from 'react'
import * as api from '../services/api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(api.hasSessionHint())

  // Restore the session from the refresh cookie after a page reload.
  useEffect(() => {
    if (!api.hasSessionHint()) return
    api.refreshSession().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => { const u = await api.login(email, password); setUser(u); return u }
  const logout = async () => { try { await api.logout() } finally { setUser(null) } }

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
}
