import { useState } from 'react'
import type { WorkoutSession } from '../types'

interface HistoryEntryProps {
  session: WorkoutSession
  onDelete: (id: string) => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })
}

const LABEL_COLOR: Record<string, string> = {
  'Upper A': 'text-blue-600 bg-blue-50',
  'Upper B': 'text-blue-600 bg-blue-50',
  'Lower A': 'text-orange-600 bg-orange-50',
  'Lower B': 'text-orange-600 bg-orange-50',
}

export function HistoryEntry({ session, onDelete }: HistoryEntryProps) {
  const [expanded, setExpanded] = useState(false)
  const totalSets = session.exercises.reduce((n, ex) => n + ex.sets.length, 0)
  const completedSets = session.exercises.reduce(
    (n, ex) => n + ex.sets.filter(s => s.completed).length,
    0
  )
  const labelCls = LABEL_COLOR[session.workoutDayLabel] ?? 'text-gray-600 bg-gray-100'

  function handleDelete() {
    if (window.confirm(`Delete session from ${formatDate(session.date)}?`)) {
      onDelete(session.id)
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-3">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${labelCls}`}>
            {session.workoutDayLabel}
          </span>
          <div>
            <div className="font-semibold text-sm">{formatDate(session.date)}</div>
            <div className="text-xs text-gray-400">
              {session.exercises.length} exercises · {completedSets}/{totalSets} sets
              {session.duration > 0 && ` · ${session.duration} min`}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={e => { e.stopPropagation(); handleDelete() }}
            className="text-xs text-red-400 hover:text-red-600 px-2 py-1 rounded transition-colors"
          >
            Delete
          </button>
          <span className="text-gray-400 text-sm">{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3">
          {session.exercises.map(ex => (
            <div key={ex.exerciseId} className="mb-3 last:mb-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{ex.name}</span>
                <span className="text-xs text-gray-400">RPE {ex.rpe}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {ex.sets.map((s, i) => (
                  <span
                    key={i}
                    className={`text-xs px-2 py-0.5 rounded-full border ${
                      s.completed
                        ? 'bg-green-50 border-green-200 text-green-700'
                        : 'bg-gray-50 border-gray-200 text-gray-400'
                    }`}
                  >
                    {s.completed ? `${s.reps} × ${s.weight > 0 ? s.weight + ' lbs' : 'BW'}` : 'skipped'}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {session.notes && (
            <p className="mt-3 text-sm text-gray-500 italic border-t border-gray-100 pt-2">
              {session.notes}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
