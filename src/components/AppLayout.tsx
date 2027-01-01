import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import DataNotice from './DataNotice'
import Footer from './Footer'
import Navbar from './Navbar'

function AppLayout() {
  const { pathname } = useLocation()
  const { setJustLoggedOut } = useAuth()
  const mainRef = useRef<HTMLElement>(null)
  const lastPathname = useRef(pathname)

  // A new page starts at the top with focus on its content, as a full page load would.
  useEffect(() => {
    if (lastPathname.current !== pathname) {
      lastPathname.current = pathname
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname])

  // The login page says "You are logged out." Opening any other page clears that message.
  useEffect(() => {
    if (pathname !== '/login') {
      setJustLoggedOut(false)
    }
  }, [pathname, setJustLoggedOut])

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* A button, because HashRouter would treat a #main link as a page address. */}
      <button
        type="button"
        className="btn btn-light visually-hidden-focusable skip-button"
        onClick={() => mainRef.current?.focus()}
      >
        Skip to main content
      </button>
      <header>
        <Navbar />
      </header>
      <DataNotice />
      <main ref={mainRef} tabIndex={-1} className="container py-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
