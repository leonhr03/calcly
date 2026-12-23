import { Link } from 'react-router'

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          calcly
        </Link>
        <nav className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <Link to="/" className="hover:text-zinc-900 dark:hover:text-white">
            Home
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
