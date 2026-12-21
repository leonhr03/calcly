import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>calcly</h1>
      <p className="subtitle">React + Vite</p>
      <button onClick={() => setCount((c) => c + 1)}>count is {count}</button>
      <p className="hint">
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
    </main>
  )
}

export default App
