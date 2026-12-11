import { useEffect, useState } from 'react'
import { getHealth } from './api/client'
import './App.css'

function App() {
  const [health, setHealth] = useState({
    loading: true,
    data: null,
    error: null,
  })

  const checkHealth = async () => {
    setHealth({ loading: true, data: null, error: null })
    try {
      const data = await getHealth()
      setHealth({ loading: false, data, error: null })
    } catch (err) {
      setHealth({
        loading: false,
        data: null,
        error: err.message || 'Unable to reach backend',
      })
    }
  }

  useEffect(() => {
    let ignore = false
    getHealth()
      .then((data) => {
        if (!ignore) {
          setHealth({ loading: false, data, error: null })
        }
      })
      .catch((err) => {
        if (!ignore) {
          setHealth({
            loading: false,
            data: null,
            error: err.message || 'Unable to reach backend',
          })
        }
      })
    return () => {
      ignore = true
    }
  }, [])

  return (
    <main className="health-page">
      <section className="health-card">
        <h1>Backend Health</h1>

        {health.loading && <p className="status checking">Checking...</p>}

        {!health.loading && health.error && (
          <p className="status error">Offline: {health.error}</p>
        )}

        {!health.loading && health.data && (
          <dl className="health-details">
            <div>
              <dt>Status</dt>
              <dd className="status ok">{health.data.status}</dd>
            </div>
            <div>
              <dt>Environment</dt>
              <dd>{health.data.environment}</dd>
            </div>
            <div>
              <dt>Timestamp</dt>
              <dd>{new Date(health.data.timestamp).toLocaleString()}</dd>
            </div>
          </dl>
        )}

        <button type="button" onClick={checkHealth} disabled={health.loading}>
          Refresh
        </button>
      </section>
    </main>
  )
}

export default App
