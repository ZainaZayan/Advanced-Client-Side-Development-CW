import type { Session } from '../types/session'

/** Saves a session before rendering, as if the user had logged in earlier. */
export function logIn(minutesLeft = 60) {
  const session: Session = {
    token: 'test-token',
    expiresAt: Date.now() + minutesLeft * 60 * 1000,
    name: 'Test Cook',
    email: 'test@example.com',
  }
  localStorage.setItem('recipecollection.auth', JSON.stringify(session))
}
