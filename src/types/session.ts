// what we get back after logging in. expiresAt is in milliseconds, like Date.now()
export interface Session {
  token: string
  expiresAt: number
  name: string
  email: string
}
