import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DEMO_ACCOUNT } from '../services/authService'
import { recipeService } from '../services/recipeService'
import { logIn } from '../test/logIn'
import { testRecipes } from '../test/recipes'
import { renderApp } from '../test/renderApp'

beforeEach(() => {
  vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

const loginButton = () => screen.getByRole('button', { name: 'Log in' })

describe('Login page', () => {
  it('keeps the button off until both boxes are filled in properly', async () => {
    const user = userEvent.setup()
    renderApp('/login')
    expect(loginButton()).toBeDisabled()

    await user.type(screen.getByLabelText('Email'), 'cook@example.com')
    expect(loginButton()).toBeDisabled()

    await user.type(screen.getByLabelText('Password'), 'pancakes')
    expect(loginButton()).toBeEnabled()
  })

  it('explains a mistake only after the user leaves the box', async () => {
    const user = userEvent.setup()
    renderApp('/login')
    const email = screen.getByLabelText('Email')

    await user.type(email, 'cook')
    expect(screen.queryByText(/like name@example.com/)).not.toBeInTheDocument()

    await user.tab()
    expect(email).toBeInvalid()
    expect(email).toHaveAccessibleDescription('Enter an email like name@example.com.')

    await user.type(email, '@example.com')
    expect(email).toBeValid()
  })

  it('says when a box is empty or the password is too short', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await user.click(screen.getByLabelText('Email'))
    await user.tab()
    expect(screen.getByText('Enter your email.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Password'), 'short')
    await user.tab()
    expect(screen.getByText('The password needs at least 8 characters.')).toBeInTheDocument()
  })

  it('shows an error for wrong details and stays on the page', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await user.type(screen.getByLabelText('Email'), 'cook@example.com')
    await user.type(screen.getByLabelText('Password'), 'wrong-password')
    await user.click(loginButton())

    expect(await screen.findByRole('alert')).toHaveTextContent(/not right/)
    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  })
})

describe('Protected pages', () => {
  it('sends visitors to log in, then back to the page they wanted', async () => {
    const user = userEvent.setup()
    renderApp('/favourites')
    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Email'), DEMO_ACCOUNT.email)
    await user.type(screen.getByLabelText('Password'), DEMO_ACCOUNT.password)
    await user.click(loginButton())

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Favourites' }),
    ).toBeInTheDocument()
  })

  it('opens straight away for someone who logged in earlier', () => {
    logIn()
    renderApp('/favourites')

    expect(screen.getByRole('heading', { level: 1, name: 'Favourites' })).toBeInTheDocument()
  })

  it('does not accept an expired login', () => {
    logIn(-1)
    renderApp('/favourites')

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  })

  it('logs the user out when the token runs out', () => {
    vi.useFakeTimers()
    logIn(5)
    renderApp('/favourites')

    act(() => vi.advanceTimersByTime(5 * 60 * 1000))

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  })

  it('logs out, clears the session and goes to the login page', async () => {
    const user = userEvent.setup()
    logIn()
    renderApp('/favourites')

    await user.click(screen.getByRole('button', { name: 'Log out' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
    expect(screen.getByText('You are logged out.')).toBeInTheDocument()
    expect(localStorage).toHaveLength(0)
    expect(screen.getByRole('link', { name: 'Log in' })).toBeInTheDocument()
  })

  it('stops saying the user is logged out once they open another page', async () => {
    const user = userEvent.setup()
    logIn()
    renderApp('/favourites')
    await user.click(screen.getByRole('button', { name: 'Log out' }))

    await user.click(screen.getByRole('link', { name: 'Recipes' }))
    await user.click(screen.getByRole('link', { name: 'Log in' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
    expect(screen.queryByText('You are logged out.')).not.toBeInTheDocument()
  })
})
