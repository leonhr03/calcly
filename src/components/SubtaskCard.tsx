import { useState } from 'react'
import MathText from './MathText'
import { checkAnswer } from '../lib/checkAnswer'
import type { Subtask, SubtaskState } from '../types/exam'

type Props = {
  subtask: Subtask
  state?: SubtaskState
  onChange: (state: SubtaskState) => void
}

const primaryButton =
  'min-h-11 rounded-lg bg-red-600 px-5 font-semibold text-white hover:bg-red-700 disabled:opacity-40 disabled:hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500'
const secondaryButton =
  'min-h-11 rounded-lg border border-zinc-300 px-5 font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500'

function SubtaskCard({ subtask, state, onChange }: Props) {
  const [showSolution, setShowSolution] = useState(false)
  const answer = state?.answer
  const result = state?.result
  const checked = result !== undefined
  const hasAnswer = answer !== undefined && answer !== ''

  const check = () => onChange({ answer, result: checkAnswer(subtask, answer) })

  const border = !checked
    ? 'border-transparent'
    : result
      ? 'border-green-600 dark:border-green-400'
      : 'border-red-600 dark:border-red-400'

  return (
    <div className={`mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800`}>
      <div className={`border-l-4 pl-3 ${border}`}>
        <div className="flex gap-2 leading-relaxed">
          <span className="font-bold">{subtask.id})</span>
          <div className="min-w-0 flex-1">
            <MathText>{subtask.question}</MathText>
          </div>
        </div>

        {subtask.type === 'choice' && (
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {subtask.options.map((option, i) => {
              const selected = answer === i
              const isCorrect = checked && i === subtask.correct
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={selected}
                  disabled={checked}
                  onClick={() => onChange({ answer: i })}
                  className={`min-h-12 rounded-lg border px-4 text-left font-semibold transition-colors ${
                    isCorrect
                      ? 'border-green-600 bg-green-600/10 dark:border-green-400'
                      : selected
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-zinc-300 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500'
                  } disabled:cursor-default`}
                >
                  <MathText inline>{option}</MathText>
                </button>
              )
            })}
          </div>
        )}

        {subtask.type === 'input' && (
          <div className="mt-3 flex items-center gap-3">
            <input
              type="text"
              inputMode="text"
              value={answer ?? ''}
              placeholder="Deine Antwort"
              disabled={checked}
              aria-label={`Antwort zu Teilaufgabe ${subtask.id}`}
              onChange={(e) => onChange({ answer: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hasAnswer) check()
              }}
              className="h-12 w-full max-w-xs rounded-lg border border-zinc-300 bg-white px-4 outline-none focus:border-red-500 disabled:opacity-70 dark:border-zinc-700 dark:bg-zinc-950"
            />
            {subtask.unit && <span className="text-zinc-500 dark:text-zinc-400">{subtask.unit}</span>}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {subtask.type === 'none' ? (
            <>
              <button type="button" className={secondaryButton} onClick={() => setShowSolution(!showSolution)}>
                {showSolution ? 'Lösung ausblenden' : 'Lösung anzeigen'}
              </button>
              {showSolution && subtask.solution && (
                <div className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
                  <MathText>{subtask.solution}</MathText>
                </div>
              )}
            </>
          ) : !checked ? (
            <button type="button" className={primaryButton} disabled={!hasAnswer} onClick={check}>
              Prüfen
            </button>
          ) : (
            <>
              <span className={`font-bold ${result ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {result ? 'Richtig!' : 'Leider falsch.'}
              </span>
              {!result && (
                <span className="text-zinc-600 dark:text-zinc-400">
                  Richtig wäre:{' '}
                  <MathText inline>
                    {subtask.type === 'choice'
                      ? subtask.options[subtask.correct]
                      : `${subtask.solution}${subtask.unit ? ' ' + subtask.unit : ''}`}
                  </MathText>
                </span>
              )}
              <button type="button" className={secondaryButton} onClick={() => onChange({})}>
                Nochmal
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubtaskCard
