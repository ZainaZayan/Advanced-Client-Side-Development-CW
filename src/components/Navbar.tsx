import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <nav className="navbar navbar-expand-md app-navbar" aria-label="Main">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          Recipe Collection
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
            {LINKS.map((link) => (
              <li key={link.to} className="nav-item">
                <NavLink className="nav-link" to={link.to} end={link.to === '/'} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
