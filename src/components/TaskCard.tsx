import MathText from './MathText'
import SubtaskCard from './SubtaskCard'
import type { Progress, SubtaskState, Task } from '../types/exam'

type Props = {
  task: Task
  progress: Progress
  onChange: (key: string, state: SubtaskState) => void
}

export const subtaskKey = (task: Task, subtaskId: string) => `${task.id}-${subtaskId}`

function TaskCard({ task, progress, onChange }: Props) {
  return (
    <article className="mt-4 rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <header className="mb-3 flex items-center gap-3">
        <h3 className="text-lg font-bold">Aufgabe {task.number}</h3>
        <span className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
          {task.category}
        </span>
        <span className="ml-auto text-sm text-zinc-500 dark:text-zinc-400">{task.points} P</span>
      </header>

      <div className="flex flex-wrap items-start gap-6">
        <div className="min-w-0 flex-[1_1_320px] leading-relaxed">
          <MathText>{task.text}</MathText>
        </div>

        {task.images && task.images.length > 0 && (
          <div className="flex max-w-full flex-[0_1_340px] flex-col gap-3">
            {task.images.map((image) => (
              <img
                key={image.name}
                src={`data:${image.mime};base64,${image.data}`}
                alt=""
                decoding="async"
                className="h-auto max-w-full rounded-md bg-white"
              />
            ))}
            {task.imageCredit && <span className="text-xs text-zinc-500 dark:text-zinc-400">{task.imageCredit}</span>}
          </div>
        )}
      </div>

      {task.subtasks.map((subtask) => {
        const key = subtaskKey(task, subtask.id)
        return (
          <SubtaskCard
            key={key}
            subtask={subtask}
            state={progress[key]}
            onChange={(state) => onChange(key, state)}
          />
        )
      })}
    </article>
  )
}

export default TaskCard
