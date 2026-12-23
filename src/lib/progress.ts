import type { Progress } from '../types/exam'

// Der Fortschritt wird nur im Browser gespeichert (kein Login).
const key = (year: string) => `progress-${year}`

export function loadProgress(year: string): Progress {
  try {
    return JSON.parse(localStorage.getItem(key(year)) ?? '{}') as Progress
  } catch {
    return {}
  }
}

export function saveProgress(year: string, progress: Progress) {
  try {
    localStorage.setItem(key(year), JSON.stringify(progress))
  } catch {
    // Speichern nicht möglich (z. B. privater Modus) – dann eben ohne
  }
}
