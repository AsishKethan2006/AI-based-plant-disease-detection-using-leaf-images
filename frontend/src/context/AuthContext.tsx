import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, session, setUnauthorizedHandler } from '../api/client'
import type { RegisterPayload } from '../api/types'
import type { LanguageCode } from '../lib/config'

interface AuthState {
  token: string | null
  username: string | null
  preferredLanguage: LanguageCode
  login: (username: string, password: string) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  updateLanguage: (language: LanguageCode) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => session.getToken())
  const [username, setUsername] = useState<string | null>(() => session.getUsername())
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(() => session.getLanguage())

  const logout = useCallback(() => {
    session.clear()
    setToken(null)
    setUsername(null)
    setPreferredLanguage('en')
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setToken(null)
      setUsername(null)
      setPreferredLanguage('en')
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  const login = useCallback(async (user: string, password: string) => {
    const name = user.trim()
    const res = await api.login(name, password)
    session.save(res.access_token, name, res.preferred_language)
    setToken(res.access_token)
    setUsername(name)
    setPreferredLanguage(res.preferred_language)
  }, [])

  const register = useCallback(async (payload: RegisterPayload) => {
    await api.register(payload)
  }, [])

  const updateLanguage = useCallback(async (language: LanguageCode) => {
    const res = await api.updateLanguage(language)
    session.saveLanguage(res.preferred_language)
    setPreferredLanguage(res.preferred_language)
  }, [])

  const value = useMemo(
    () => ({ token, username, preferredLanguage, login, register, updateLanguage, logout }),
    [token, username, preferredLanguage, login, register, updateLanguage, logout],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
