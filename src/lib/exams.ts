import { get, ref } from 'firebase/database'
import { rtdb } from './firebase'
import type { Task } from '../types/exam'

// Eine Prüfung wird pro Besuch nur einmal geladen (spart Downloads im kostenlosen Plan).
const cache = new Map<string, Task[]>()

// Lädt /exams/{year}/tasks. Gibt null zurück, wenn es die Prüfung nicht gibt.
export async function loadExam(year: string): Promise<Task[] | null> {
  const cached = cache.get(year)
  if (cached) return cached

  const snap = await get(ref(rtdb, `exams/${year}/tasks`))
  if (!snap.exists()) return null

  // Die Realtime Database kann Listen auch als Objekt zurückgeben
  const value = snap.val()
  const tasks: Task[] = Array.isArray(value) ? value.filter(Boolean) : Object.values(value)

  cache.set(year, tasks)
  return tasks
}
