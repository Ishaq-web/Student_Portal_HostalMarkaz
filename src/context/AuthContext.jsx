import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  AUTH_EVENT,
  clearSession,
  getStoredSession,
  loginWithCredentials,
} from '../services/authService'
import { APP_ROLE, ROLES } from '../constants/roles'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getStoredSession())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setSession(getStoredSession())
    setLoading(false)
    const onAuth = () => setSession(getStoredSession())
    window.addEventListener(AUTH_EVENT, onAuth)
    window.addEventListener('storage', onAuth)
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth)
      window.removeEventListener('storage', onAuth)
    }
  }, [])

  const value = useMemo(
    () => ({
      session,
      user: session?.profile || null,
      role: session?.role || APP_ROLE,
      mustChangePassword: Boolean(session?.mustChangePassword),
      isAuthenticated: Boolean(
        session?.profileId && (!session.role || session.role === ROLES.STUDENT),
      ),
      loading,
      login: (studentId, password) => {
        const result = loginWithCredentials(studentId, password)
        if (result.ok) setSession(result.session)
        return result
      },
      setSession,
      logout: () => {
        clearSession()
        setSession(null)
      },
      isStudent: () => !session?.role || session.role === ROLES.STUDENT,
    }),
    [session, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
