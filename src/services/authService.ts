import type { Session } from '../types/session'
import { ApiError } from './api'

const STORAGE_KEY = 'recipecollection.auth'
const SESSION_LENGTH = 2 * 60 * 60 * 1000 // 2 hours, in milliseconds
const LOGIN_DELAY = 500

// this login is just pretend, a real app would check the password on a server
export const DEMO_ACCOUNT = {
  name: 'Demo Cook',
  email: 'cook@example.com',
  password: 'pancakes',
}

// waits a bit, so it feels like asking a real server
function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

export const authService = {
  async login(email: string, password: string): Promise<Session> {
    await wait(LOGIN_DELAY)

    const emailMatches = email.trim().toLowerCase() === DEMO_ACCOUNT.email
    if (!emailMatches || password !== DEMO_ACCOUNT.password) {
      throw new ApiError('That email or password is not right. Please try again.', 401)
    }

    const session: Session = {
      token: `demo-token-${Date.now()}`,
      expiresAt: Date.now() + SESSION_LENGTH,
      name: DEMO_ACCOUNT.name,
      email: DEMO_ACCOUNT.email,
    }
    // saved in the browser, so a refresh doesnt log the user out
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    return session
  },

  // gives back the saved session, or null if theres none or its too old
  getSession(): Session | null {
    try {
      const session = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Session | null
      if (session && session.expiresAt > Date.now()) {
        return session
      }
    } catch {
      // the saved text was broken, so act like theyre logged out
    }

    localStorage.removeItem(STORAGE_KEY)
    return null
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY)
  },
}
