import { createContext } from 'react'
import type { Session } from '../types/session'

export interface AuthContextValue {
  session: Session | null
  // true after logging out, until the user opens another page or logs in
  justLoggedOut: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setJustLoggedOut: (value: boolean) => void
}

// lets any component get the logged in user without passing props down
export const AuthContext = createContext<AuthContextValue | null>(null)
