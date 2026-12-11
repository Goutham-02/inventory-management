import { useEffect, useId, useRef, useState } from 'react'
import { getMe, login, logout } from './api/client'
import './App.css'

function App() {
  const usernameId = useId()
  const passwordId = useId()
  const errorId = useId()
  const usernameInputRef = useRef(null)

  const [session, setSession] = useState({
    checking: true,
    user: null,
  })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    getMe()
      .then((data) => {
        if (!ignore) {
          setSession({ checking: false, user: data.user })
        }
      })
      .catch(() => {
        if (!ignore) {
          setSession({ checking: false, user: null })
        }
      })
    return () => {
      ignore = true
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    if (submitting) return

    setError('')
    setSubmitting(true)
    try {
      const data = await login(username.trim(), password)
      setSession({ checking: false, user: data.user })
      setPassword('')
      setShowPassword(false)
    } catch (err) {
      setError(err.message || 'Sign in failed')
      usernameInputRef.current?.focus()
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    setSubmitting(true)
    try {
      await logout()
    } finally {
      setSession({ checking: false, user: null })
      setUsername('')
      setPassword('')
      setError('')
      setSubmitting(false)
    }
  }

  if (session.checking) {
    return (
      <main className="auth-shell">
        <p className="loading-note" role="status">
          Loading...
        </p>
      </main>
    )
  }

  if (session.user) {
    return (
      <main className="auth-shell">
        <section className="panel welcome-panel" aria-labelledby="welcome-heading">
          <p className="eyebrow">Inventory Management</p>
          <h1 id="welcome-heading">Welcome, {session.user.username}</h1>
          <p className="subtitle">You are signed in.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLogout}
            disabled={submitting}
          >
            {submitting ? 'Signing out...' : 'Sign out'}
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-shell">
      <section className="panel" aria-labelledby="signin-heading">
        <header className="panel-header">
          <p className="eyebrow">Inventory Management</p>
          <h1 id="signin-heading">Sign in</h1>
        </header>

        <form className="login-form" onSubmit={handleLogin} method="post" aria-labelledby="signin-heading">
          <div className="field">
            <label htmlFor={usernameId}>Username</label>
            <input
              ref={usernameInputRef}
              id={usernameId}
              name="username"
              type="text"
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                if (error) setError('')
              }}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
            />
          </div>

          <div className="field">
            <div className="label-row">
              <label htmlFor={passwordId}>Password</label>
              <button
                type="button"
                className="toggle-password"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id={passwordId}
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              enterKeyHint="done"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError('')
              }}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
            />
          </div>

          {error && (
            <p id={errorId} className="form-error" role="status" aria-live="polite">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default App
