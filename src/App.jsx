import { useState, useEffect } from 'react'
import './App.css'

function App() {
  //── Example: fetch data from the .NET API ──────────────────────────────────
  //Uncomment the block below to test the connection to the backend.
  
  const [data, setData] = useState(null)
  useEffect(() => {
    fetch('/api/weatherforecast')
      .then(res => res.json())
      .then(setData)
  }, [])

  return (
    <main className="app">
      <h1>ScubaHub</h1>
      <p className="subtitle">Your .NET + React app is ready.</p>

      <div className="card">
        <h2>Next steps</h2>
        <ul>
          <li>Add your routes in <code>src/App.jsx</code></li>
          <li>Add API endpoints in <code>backend/Program.cs</code></li>
          <li>All <code>fetch('/api/...')</code> calls are proxied to the .NET backend</li>
        </ul>
      </div>
    </main>
  )
}

export default App
