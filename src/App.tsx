import { HashRouter, Route, Routes } from 'react-router'
import Header from './components/Header'
import Home from './pages/Home'
import ExamPage from './pages/ExamPage'
import NotFound from './pages/NotFound'

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exam/:year" element={<ExamPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}

export default App
