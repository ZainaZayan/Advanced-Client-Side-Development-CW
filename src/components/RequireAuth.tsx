import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

/** Shows the page inside it only to logged-in users. Everyone else goes to the login page. */
function RequireAuth() {
  const { session } = useAuth()
  const { pathname } = useLocation()

  if (!session) {
    return (
      <Navigate
        to="/login"
        state={{ from: pathname, message: 'Please log in to see that page.' }}
        replace
      />
    )
  }

  return <Outlet />
}

export default RequireAuth
