import { authService, DEMO_ACCOUNT } from './authService'

const TWO_HOURS = 2 * 60 * 60 * 1000

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
})

async function login(email: string, password: string) {
  const result = authService.login(email, password)
  // Stops a failed login being reported before the test looks at it.
  result.catch(() => {})
  await vi.runAllTimersAsync()
  return result
}

describe('authService', () => {
  it('gives a token that lasts two hours and remembers the session', async () => {
    const session = await login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password)

    expect(session.token).not.toBe('')
    expect(session.email).toBe(DEMO_ACCOUNT.email)
    expect(session.expiresAt - Date.now()).toBeLessThanOrEqual(TWO_HOURS)
    expect(authService.getSession()).toEqual(session)
  })

  it('never stores the password', async () => {
    await login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password)

    expect(JSON.stringify({ ...localStorage })).not.toContain(DEMO_ACCOUNT.password)
  })

  it('ignores capital letters and spaces around the email', async () => {
    const session = await login(` ${DEMO_ACCOUNT.email.toUpperCase()} `, DEMO_ACCOUNT.password)

    expect(session.email).toBe(DEMO_ACCOUNT.email)
  })

  it.each([
    [DEMO_ACCOUNT.email, 'wrong-password'],
    ['someone@example.com', DEMO_ACCOUNT.password],
  ])('refuses wrong details and stores nothing', async (email, password) => {
    await expect(login(email, password)).rejects.toMatchObject({ status: 401 })
    expect(authService.getSession()).toBeNull()
  })

  it('forgets the session on logout', async () => {
    await login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password)

    authService.logout()

    expect(authService.getSession()).toBeNull()
  })

  it('ignores a session that has expired', async () => {
    await login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password)

    vi.advanceTimersByTime(TWO_HOURS)

    expect(authService.getSession()).toBeNull()
  })

  it.each(['not json', 'null', '{"token":"abc"}'])('ignores damaged saved data: %s', (saved) => {
    localStorage.setItem('recipecollection.auth', saved)

    expect(authService.getSession()).toBeNull()
  })
})
