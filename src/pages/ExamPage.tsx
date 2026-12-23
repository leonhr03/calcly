import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import TaskCard, { subtaskKey } from '../components/TaskCard'
import { loadExam } from '../lib/exams'
import { loadProgress, saveProgress } from '../lib/progress'
import type { Progress, SubtaskState, Task } from '../types/exam'

const PARTS: Record<string, { title: string; hint?: string }> = {
  A1: { title: 'Teil A1 (Pflichtteil)' },
  A2: { title: 'Teil A2 (Pflichtteil)' },
  B: { title: 'Teil B (Wahlteil)', hint: 'Es sind zwei der drei Aufgaben zu bearbeiten.' },
  // Prüfungen bis 2020
  P: { title: 'Pflichtbereich' },
  W: { title: 'Wahlbereich', hint: 'Es sind zwei der vier Aufgaben zu bearbeiten.' },
}

type Status = 'loading' | 'ready' | 'notFound' | 'error'

function ExamPage() {
  const { year = '' } = useParams<{ year: string }>()
  const [tasks, setTasks] = useState<Task[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [progress, setProgress] = useState<Progress>(() => loadProgress(year))

  // Prüfung aus Firebase laden
  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setProgress(loadProgress(year))

    loadExam(year)
      .then((result) => {
        if (cancelled) return
        if (!result) return setStatus('notFound')
        setTasks(result)
        setStatus('ready')
      })
      .catch((error) => {
        console.error(error)
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [year])

  const updateSubtask = (key: string, state: SubtaskState) => {
    setProgress((current) => {
      const next = { ...current, [key]: state }
      saveProgress(year, next)
      return next
    })
  }

  const resetProgress = () => {
    setProgress({})
    saveProgress(year, {})
  }

  // Auswertung: nur prüfbare Teilaufgaben (choice, input) zählen
  const score = useMemo(() => {
    const keys = tasks.flatMap((task) =>
      task.subtasks.filter((s) => s.type !== 'none').map((s) => subtaskKey(task, s.id)),
    )
    return {
      total: keys.length,
      correct: keys.filter((k) => progress[k]?.result === true).length,
      done: keys.filter((k) => progress[k]?.result !== undefined).length,
    }
  }, [tasks, progress])

  const parts = useMemo(() => [...new Set(tasks.map((t) => t.part))], [tasks])

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <Link to="/" className="text-sm text-red-500 hover:underline">
        {'<-'} zurück
      </Link>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">Prüfung {year}</h1>

      {status === 'loading' && (
        <div className="mt-8 space-y-4" aria-busy="true" aria-label="Prüfung wird geladen">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-900" />
          ))}
        </div>
      )}

      {status === 'notFound' && (
        <p className="mt-8 text-zinc-600 dark:text-zinc-400">Für {year} gibt es noch keine Aufgaben.</p>
      )}

      {status === 'error' && (
        <div className="mt-8 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          Die Prüfung konnte nicht geladen werden. Bitte prüfe deine Internetverbindung und lade die Seite neu.
        </div>
      )}

      {status === 'ready' && (
        <>
          <div className="sticky top-16 z-[5] mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
            <span>
              <strong>{score.correct}</strong> von {score.total} richtig
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{score.done} bearbeitet</span>
            <div
              className="h-2 min-w-32 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={score.total}
              aria-valuenow={score.correct}
            >
              <div
                className="h-full rounded-full bg-red-600 transition-[width] duration-300"
                style={{ width: `${score.total ? (score.correct / score.total) * 100 : 0}%` }}
              />
            </div>
            {score.done > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="min-h-11 rounded-lg border border-zinc-300 px-4 text-sm font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Zurücksetzen
              </button>
            )}
          </div>

          {parts.map((part) => (
            <section key={part} className="mt-12">
              <h2 className="text-2xl font-bold">{PARTS[part]?.title ?? `Teil ${part}`}</h2>
              {PARTS[part]?.hint && <p className="mt-1 text-zinc-600 dark:text-zinc-400">{PARTS[part].hint}</p>}
              {tasks
                .filter((task) => task.part === part)
                .map((task) => (
                  <TaskCard key={task.id} task={task} progress={progress} onChange={updateSubtask} />
                ))}
            </section>
          ))}
        </>
      )}
    </section>
  )
}

export default ExamPage
