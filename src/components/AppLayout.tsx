import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import DataNotice from './DataNotice'
import Footer from './Footer'
import Navbar from './Navbar'
import SuccessMessage from './SuccessMessage'

function AppLayout() {
  const { pathname } = useLocation()
  const { setJustLoggedOut } = useAuth()
  const mainRef = useRef<HTMLElement>(null)
  const lastPathname = useRef(pathname)

  // when the page changes, go back to the top and move the keyboard focus to the new page
  useEffect(() => {
    if (lastPathname.current !== pathname) {
      lastPathname.current = pathname
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname])

  // the login page says "You are logged out.", opening any other page clears that message
  useEffect(() => {
    if (pathname !== '/login') {
      setJustLoggedOut(false)
    }
  }, [pathname, setJustLoggedOut])

  return (
    <div className="app-layout d-flex flex-column min-vh-100">
      {/* a button and not a link, because hashrouter would think #main is a page */}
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
        {/* the current page goes here */}
        <Outlet />
      </main>
      <SuccessMessage />
      <Footer />
    </div>
  )
}

export default AppLayout
