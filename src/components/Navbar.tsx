import { startTransition, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFavouritesStore } from '../store/favouritesStore'
import { APP_NAME } from '../utils/appName'

function Navbar() {
  const [open, setOpen] = useState(false)
  const { session, logout } = useAuth()
  const favouriteCount = useFavouritesStore((state) => state.favouriteIds.length)
  const navigate = useNavigate()
  const closeMenu = () => setOpen(false)

  const links = [
    { to: '/', label: 'Home' },
    { to: '/recipes', label: 'Recipes' },
    {
      to: '/favourites',
      label: favouriteCount > 0 ? `Favourites (${favouriteCount})` : 'Favourites',
    },
  ]

  function handleLogout() {
    closeMenu()
    // Does both in one go, so a protected page can't redirect in between.
    startTransition(() => {
      logout()
      navigate('/login', { state: { message: 'You are logged out.' } })
    })
  }

  return (
    <nav className="navbar navbar-expand-md app-navbar" aria-label="Main">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          {APP_NAME}
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <div id="main-menu" className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {links.map((link) => (
              <li key={link.to} className="nav-item">
                <NavLink className="nav-link" to={link.to} end={link.to === '/'} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item">
              {session ? (
                <button type="button" className="nav-link" onClick={handleLogout}>
                  Log out
                </button>
              ) : (
                <NavLink className="nav-link" to="/login" onClick={closeMenu}>
                  Log in
                </NavLink>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
