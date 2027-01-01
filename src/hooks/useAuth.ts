import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

// quick way to get the logged in user, login and logout
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return auth
}
