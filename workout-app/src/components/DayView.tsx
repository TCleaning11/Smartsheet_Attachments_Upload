import type { WorkoutDay, Exercise } from '../types'
import { ExerciseRow } from './ExerciseRow'

const TYPE_COLOR: Record<string, string> = {
  Upper: 'text-blue-600',
  Lower: 'text-orange-600',
  Rest:  'text-gray-400',
}

interface DayViewProps {
  day: WorkoutDay
  onBack: () => void
  onStartSession: () => void
  onUpdateExercise: (dayId: string, exercise: Exercise) => void
}

export function DayView({ day, onBack, onStartSession, onUpdateExercise }: DayViewProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-3 h-14">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-800 text-sm font-medium flex items-center gap-1"
          >
            ← Back
          </button>
          <span className="text-gray-300">|</span>
          <h1 className={`font-bold text-lg ${TYPE_COLOR[day.type]}`}>{day.label}</h1>
        </div>
      </header>

      <main className="flex-1 p-4 max-w-5xl mx-auto w-full">
        <div className="mb-3 text-sm text-gray-500">
          Click any cell to edit. Changes are saved automatically.
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <th className="px-3 py-3 w-8">#</th>
                <th className="px-3 py-3">Exercise</th>
                <th className="px-3 py-3 w-14">Sets</th>
                <th className="px-3 py-3 w-20">Reps</th>
                <th className="px-3 py-3 w-20">Weight (lbs)</th>
                <th className="px-3 py-3 w-20">Rest</th>
                <th className="px-3 py-3 w-56">RPE (0–10)</th>
              </tr>
            </thead>
            <tbody>
              {day.exercises.map((ex, i) => (
                <ExerciseRow
                  key={ex.id}
                  exercise={ex}
                  index={i}
                  onChange={updated => onUpdateExercise(day.id, updated)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <button
            onClick={onStartSession}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow"
          >
            Start Session →
          </button>
        </div>
      </main>
    </div>
  )
}
