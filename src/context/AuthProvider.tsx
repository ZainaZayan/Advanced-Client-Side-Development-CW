import { useEffect, useState, type ReactNode } from 'react'
import { authService } from '../services/authService'
import { useFavouritesStore } from '../store/favouritesStore'
import { AuthContext } from './AuthContext'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Picks up the saved session, so a refresh doesn't log the user out.
  const [session, setSession] = useState(authService.getSession)

  async function login(email: string, password: string) {
    setSession(await authService.login(email, password))
  }

  function logout() {
    authService.logout()
    useFavouritesStore.getState().clearFavourites()
    setSession(null)
  }

  // Logs the user out when the token runs out.
  useEffect(() => {
    if (!session) {
      return
    }
    const timer = setTimeout(logout, session.expiresAt - Date.now())
    return () => clearTimeout(timer)
  }, [session])

  return <AuthContext value={{ session, login, logout }}>{children}</AuthContext>
}
