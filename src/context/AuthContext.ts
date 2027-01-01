import { createContext } from 'react'
import type { Session } from '../types/session'

export interface AuthContextValue {
  session: Session | null
  /** True after logging out, until the user opens another page or logs in. */
  justLoggedOut: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setJustLoggedOut: (value: boolean) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
