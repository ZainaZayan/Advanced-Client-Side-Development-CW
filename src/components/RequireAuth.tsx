import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

// only shows the page inside it to logged in users, everyone else goes to the login page
function RequireAuth() {
  const { session } = useAuth()
  const { pathname } = useLocation()

  if (!session) {
    // from remembers the page they wanted, so login can take them back to it
    return <Navigate to="/login" state={{ from: pathname }} replace />
  }

  // the outlet is where the protected page shows up
  return <Outlet />
}

export default RequireAuth
