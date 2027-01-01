/** What the login gives back. `expiresAt` is in milliseconds, like `Date.now()`. */
export interface Session {
  token: string
  expiresAt: number
  name: string
  email: string
}
