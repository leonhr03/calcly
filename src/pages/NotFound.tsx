import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Seite nicht gefunden</h1>
      <Link to="/" className="mt-4 inline-block text-red-500 hover:underline">
        Zur Startseite
      </Link>
    </section>
  )
}

export default NotFound
