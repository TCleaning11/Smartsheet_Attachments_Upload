export type View = 'week' | 'history'
export type DayType = 'Upper' | 'Lower' | 'Rest'

export interface Exercise {
  id: string
  name: string
  sets: number
  reps: string
  weight: number
  rest: string
  rpe: number
  notes: string
}

export interface WorkoutDay {
  id: string
  type: DayType
  label: string
  dayOfWeek: number
  exercises: Exercise[]
}

export interface WorkoutPlan {
  days: WorkoutDay[]
}

export interface LoggedSet {
  reps: number
  weight: number
  completed: boolean
}

export interface LoggedExercise {
  exerciseId: string
  name: string
  sets: LoggedSet[]
  rpe: number
}

export interface WorkoutSession {
  id: string
  date: string
  workoutDayId: string
  workoutDayLabel: string
  exercises: LoggedExercise[]
  notes: string
  duration: number
}
