import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import TextField from '../components/TextField'
import { useAuth } from '../hooks/useAuth'
import { DEMO_ACCOUNT } from '../services/authService'
import { validateEmail, validatePassword } from '../utils/validateLogin'

// sent by the page the user came from
interface LoginLocationState {
  from?: string
  message?: string
}

function Login() {
  const { session, justLoggedOut, login } = useAuth()
  const location = useLocation()
  const { from = '/', message } = (location.state ?? {}) as LoginLocationState

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // touched means they left the box, so errors dont show before they type
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [loginError, setLoginError] = useState('')

  const emailError = validateEmail(email)
  const passwordError = validatePassword(password)
  const formIsValid = emailError === '' && passwordError === ''

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stops the browser reloading the page
    if (!formIsValid || busy) {
      return
    }

    setBusy(true)
    setLoginError('')
    try {
      await login(email, password)
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Something went wrong.')
      setBusy(false)
    }
  }

  // already logged in, or just logged in now, so go back to where they came from
  if (session) {
    return <Navigate to={from} replace />
  }

  return (
    <div className="login-page">
      <PageHeader title="Log in" description="Log in to save your favourite recipes." />
      {justLoggedOut && !message && (
        <p className="login-message" role="status">
          You are logged out.
        </p>
      )}
      {message && (
        <p className="login-message" role="status">
          {message}
        </p>
      )}

      <div className="index-card p-4">
        <div className="card-heading mb-3">
          <p className="mb-2">This is a practice login, so don't use a real password. Use these:</p>
          <p className="mb-0">
            Email: <b>{DEMO_ACCOUNT.email}</b>
            <br />
            Password: <b>{DEMO_ACCOUNT.password}</b>
          </p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="username"
            value={email}
            error={emailTouched ? emailError : ''}
            onChange={setEmail}
            onBlur={() => setEmailTouched(true)}
          />
          <TextField
            id="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            error={passwordTouched ? passwordError : ''}
            onChange={setPassword}
            onBlur={() => setPasswordTouched(true)}
          />
          {loginError && (
            <p className="alert alert-danger" role="alert">
              {loginError}
            </p>
          )}
          <button type="submit" className="btn btn-primary" disabled={!formIsValid || busy}>
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
