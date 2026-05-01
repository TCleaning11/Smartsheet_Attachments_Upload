import type { WorkoutSession } from '../types'
import { HistoryEntry } from './HistoryEntry'

interface HistoryViewProps {
  sessions: WorkoutSession[]
  onDeleteSession: (id: string) => void
}

export function HistoryView({ sessions, onDeleteSession }: HistoryViewProps) {
  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <div className="text-5xl mb-4">🏋️</div>
        <p className="text-lg font-medium">No sessions logged yet.</p>
        <p className="text-sm mt-1">Head to the Week tab and start a session.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Session History</h2>
      <div className="flex flex-col gap-3">
        {sessions.map(session => (
          <HistoryEntry key={session.id} session={session} onDelete={onDeleteSession} />
        ))}
      </div>
    </div>
  )
}
