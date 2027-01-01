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
  const [justLoggedOut, setJustLoggedOut] = useState(false)
  const clearFavourites = useFavouritesStore((state) => state.clearFavourites)

  async function login(email: string, password: string) {
    setSession(await authService.login(email, password))
    setJustLoggedOut(false)
  }

  function logout() {
    authService.logout()
    setSession(null)
    setJustLoggedOut(true)
  }

  // Logged out: forget the favourites. Logged in: log out when the token runs out.
  useEffect(() => {
    if (!session) {
      clearFavourites()
      return
    }
    const timer = setTimeout(logout, session.expiresAt - Date.now())
    return () => clearTimeout(timer)
  }, [session, clearFavourites])

  return (
    <AuthContext.Provider value={{ session, justLoggedOut, login, logout, setJustLoggedOut }}>
      {children}
    </AuthContext.Provider>
  )
}
