import type { Answer, InputSubtask, Subtask } from '../types/exam'

// Prüft die Antwort auf eine Teilaufgabe.
// Rückgabe: true (richtig), false (falsch) oder null (nicht prüfbar, Typ "none").
export function checkAnswer(subtask: Subtask, answer: Answer | undefined): boolean | null {
  if (subtask.type === 'choice') return answer === subtask.correct
  if (subtask.type === 'input') return checkInput(subtask, String(answer ?? ''))
  return null
}

function checkInput(subtask: InputSubtask, input: string): boolean {
  const value = normalize(input, subtask.unit)
  if (!value) return false

  // 1. Zahlen mit Toleranz (z. B. 269,3 m² ± 1,5)
  if (subtask.tolerance != null) {
    const n = toNumber(value)
    const target = toNumber(normalize(subtask.solution, subtask.unit))
    if (n != null && target != null && Math.abs(n - target) <= subtask.tolerance + 1e-9) return true
    // sonst weiter unten mit den Alternativen vergleichen (z. B. "3166/7140" statt "44,34 %")
  }

  const candidates = [subtask.solution, ...(subtask.alternatives ?? [])].map((s) => normalize(s, subtask.unit))

  // 2. Text genau gleich (Funktionsgleichungen, Punkte, ...)
  if (candidates.includes(value)) return true

  // 3. Mehrere Werte mit ";" – Reihenfolge egal
  if (value.includes(';')) {
    const sorted = (s: string) => s.split(';').map((p) => p.replace(/[()]/g, '')).filter(Boolean).sort().join(';')
    return candidates.some((c) => sorted(c) === sorted(value))
  }

  // 4. Gleicher Zahlenwert in anderer Schreibweise (1/4 = 0,25 = 25 %)
  const n = toNumber(value)
  return n != null && candidates.some((c) => {
    const target = toNumber(c)
    return target != null && Math.abs(target - n) < 0.001
  })
}

// Macht Eingaben vergleichbar: "Y = x² + 8x + 7" → "x^2+8x+7"
export function normalize(text: string, unit?: string): string {
  let s = String(text).toLowerCase().trim()
  if (unit) s = s.replace(unit.toLowerCase(), '')
  return s
    .replace(/[\s\u00a0]/g, '')
    .replace(/,/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/[·×]/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 8320))
    .replace(/^(y|f\(x\)|[a-z]\d*:y)=/, '')
    .replace(/^[a-z]\d*=/, '')
    .replace(/;[a-z]\d*=/g, ';')
    .replace(/^[a-z]\d*(?=\()/, '')
    .replace(/;[a-z]\d*(?=\()/g, ';')
    .replace(/(\d\.\d*?)0+(?=\D|$)/g, '$1')
    .replace(/(\d)\.(?=\D|$)/g, '$1')
    .replace(/^\(|\)$/g, '')
}

// "0.25", "1/4" oder "25%" → 0.25; sonst null
function toNumber(s: string): number | null {
  if (/^-?\d+(\.\d+)?%$/.test(s)) return parseFloat(s) / 100
  if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(s)) {
    const [a, b] = s.split('/').map(Number)
    return b ? a / b : null
  }
  if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s)
  return null
}
