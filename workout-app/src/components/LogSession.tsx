import { useState, useRef } from 'react'
import type { WorkoutDay, WorkoutSession, LoggedExercise, LoggedSet } from '../types'
import { RPESlider } from './RPESlider'

interface LogSessionProps {
  day: WorkoutDay
  onComplete: (session: Omit<WorkoutSession, 'id'>) => void
  onCancel: () => void
}

function initLoggedExercises(day: WorkoutDay): LoggedExercise[] {
  return day.exercises.map(ex => ({
    exerciseId: ex.id,
    name: ex.name,
    rpe: ex.rpe,
    sets: Array.from({ length: ex.sets }, () => ({
      reps: parseInt(ex.reps.split('-')[0], 10) || 0,
      weight: ex.weight,
      completed: false,
    })),
  }))
}

export function LogSession({ day, onComplete, onCancel }: LogSessionProps) {
  const startTime = useRef(Date.now())
  const [exercises, setExercises] = useState<LoggedExercise[]>(() => initLoggedExercises(day))
  const [currentIdx, setCurrentIdx] = useState(0)
  const [notes, setNotes] = useState('')

  const current = exercises[currentIdx]
  const isLast = currentIdx === exercises.length - 1
  const isFirst = currentIdx === 0
  const allDone = exercises.every(ex => ex.sets.every(s => s.completed))

  function updateSet(setIdx: number, patch: Partial<LoggedSet>) {
    setExercises(prev =>
      prev.map((ex, i) =>
        i !== currentIdx
          ? ex
          : { ...ex, sets: ex.sets.map((s, j) => (j !== setIdx ? s : { ...s, ...patch })) }
      )
    )
  }

  function updateRPE(rpe: number) {
    setExercises(prev =>
      prev.map((ex, i) => (i !== currentIdx ? ex : { ...ex, rpe }))
    )
  }

  function handleFinish() {
    const duration = Math.round((Date.now() - startTime.current) / 60000)
    onComplete({
      date: new Date().toISOString(),
      workoutDayId: day.id,
      workoutDayLabel: day.label,
      exercises,
      notes,
      duration,
    })
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <button onClick={onCancel} className="text-gray-500 hover:text-gray-800 text-sm font-medium">
              ✕ Cancel
            </button>
            <span className="text-gray-300">|</span>
            <h1 className="font-bold text-base">{day.label} — Live Session</h1>
          </div>
          <span className="text-sm text-gray-400">
            {currentIdx + 1} / {exercises.length}
          </span>
        </div>
      </header>

      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Progress dots */}
        <div className="flex gap-1.5 mb-6">
          {exercises.map((ex, i) => (
            <button
              key={ex.exerciseId}
              onClick={() => setCurrentIdx(i)}
              title={ex.name}
              className={`h-2 flex-1 rounded-full transition-colors ${
                i === currentIdx
                  ? 'bg-blue-600'
                  : ex.sets.every(s => s.completed)
                  ? 'bg-green-400'
                  : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Current exercise card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-4">
          <h2 className="text-xl font-bold mb-1">{current.name}</h2>
          <p className="text-sm text-gray-400 mb-4">
            {day.exercises[currentIdx].sets} sets × {day.exercises[currentIdx].reps} reps
            {day.exercises[currentIdx].weight > 0 && ` @ ${day.exercises[currentIdx].weight} lbs`}
            {' · '}rest {day.exercises[currentIdx].rest}
          </p>

          {/* Sets table */}
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 uppercase">
                  <th className="py-1 text-left w-12">Set</th>
                  <th className="py-1 text-left w-24">Reps</th>
                  <th className="py-1 text-left w-28">Weight (lbs)</th>
                  <th className="py-1 text-left w-20">Done</th>
                </tr>
              </thead>
              <tbody>
                {current.sets.map((s, si) => (
                  <tr key={si} className={`border-t border-gray-100 ${s.completed ? 'bg-green-50' : ''}`}>
                    <td className="py-2 font-medium text-gray-500">{si + 1}</td>
                    <td className="py-2">
                      <input
                        type="number"
                        min={0}
                        value={s.reps === 0 ? '' : s.reps}
                        onChange={e => updateSet(si, { reps: Number(e.target.value) || 0 })}
                        className="w-20 border border-gray-200 rounded px-2 py-1 text-sm outline-none focus:border-blue-400"
                      />
                    </td>
                    <td className="py-2">
                      <input
                        type="number"
                        min={0}
                        step={2.5}
                        value={s.weight === 0 ? '' : s.weight}
                        onChange={e => updateSet(si, { weight: Number(e.target.value) || 0 })}
                        placeholder="0"
                        className="w-24 border border-gray-200 rounded px-2 py-1 text-sm outline-none focus:border-blue-400"
                      />
                    </td>
                    <td className="py-2">
                      <input
                        type="checkbox"
                        checked={s.completed}
                        onChange={e => updateSet(si, { completed: e.target.checked })}
                        className="w-5 h-5 accent-green-500 cursor-pointer"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* RPE for this exercise */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600 w-16">RPE:</span>
            <RPESlider value={current.rpe} onChange={updateRPE} showLabel={true} />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setCurrentIdx(i => i - 1)}
            disabled={isFirst}
            className="flex-1 py-2 rounded-lg border border-gray-300 text-sm font-medium disabled:opacity-40 hover:bg-gray-100 transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={() => setCurrentIdx(i => i + 1)}
            disabled={isLast}
            className="flex-1 py-2 rounded-lg border border-gray-300 text-sm font-medium disabled:opacity-40 hover:bg-gray-100 transition-colors"
          >
            Next →
          </button>
        </div>

        {/* Notes */}
        <div className="mb-4">
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Session notes (optional)..."
            rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400 resize-none"
          />
        </div>

        {/* Finish */}
        <button
          onClick={handleFinish}
          disabled={!allDone}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition-colors shadow"
        >
          {allDone ? 'Finish Session ✓' : `Complete all sets to finish (${exercises.flatMap(e => e.sets).filter(s => s.completed).length}/${exercises.flatMap(e => e.sets).length} done)`}
        </button>
      </main>
    </div>
  )
}
