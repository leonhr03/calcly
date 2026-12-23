import { useEffect, useState } from "react"
import { ref, onValue } from 'firebase/database'
import { rtdb } from '../lib/firebase'
import YearCard from "../components/YearCard.tsx"

function Home() {
  const [years, setYears] = useState<string[]>([])

  useEffect(() => {
    const unsubscribe = onValue(ref(rtdb, "years"), (snap) => {
      // Neueste Jahre zuerst
      setYears(Object.keys(snap.val() ?? {}).sort().reverse())
    })
    return unsubscribe
  }, [])

  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Realschul-Matheprüfungen üben
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        Wähle einen Jahrgang aus und bearbeite die Prüfung als Quiz.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {years.map((y) => (
          <YearCard key={y} year={y}/>
        ))}
      </div>
    </section>
  )
}

export default Home
