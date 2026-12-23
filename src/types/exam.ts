export type ChoiceSubtask = {
  id: string
  question: string
  type: 'choice'
  options: string[]
  correct: number
}

export type InputSubtask = {
  id: string
  question: string
  type: 'input'
  solution: string
  alternatives?: string[]
  unit?: string
  tolerance?: number
}

export type NoneSubtask = {
  id: string
  question: string
  type: 'none'
  solution?: string
}

export type Subtask = ChoiceSubtask | InputSubtask | NoneSubtask

export type ExamImage = {
  name: string
  mime: string
  data: string // Base64 ohne "data:"-Präfix
}

export type Task = {
  id: string
  part: string // "A1" | "A2" | "B"
  number: string
  points: number
  category: string
  text: string
  images?: ExamImage[]
  imageCredit?: string
  subtasks: Subtask[]
}

export type Answer = string | number

export type SubtaskState = {
  answer?: Answer
  result?: boolean | null // undefined = noch nicht geprüft
}

export type Progress = Record<string, SubtaskState>
