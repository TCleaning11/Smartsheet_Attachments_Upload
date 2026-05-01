import { useState } from 'react'
import type { View, WorkoutSession } from './types'
import { useWorkoutStore } from './hooks/useWorkoutStore'
import { NavBar } from './components/NavBar'
import { WeekView } from './components/WeekView'
import { DayView } from './components/DayView'
import { LogSession } from './components/LogSession'
import { HistoryView } from './components/HistoryView'
import { v4 as uuidv4 } from 'uuid'

export default function App() {
  const [tab, setTab] = useState<View>('week')
  const [activeDayId, setActiveDayId] = useState<string | null>(null)
  const [isLogging, setIsLogging] = useState(false)
  const { plan, sessions, dispatch } = useWorkoutStore()

  const activeDay = activeDayId ? plan.days.find(d => d.id === activeDayId) ?? null : null

  function handleSessionComplete(session: Omit<WorkoutSession, 'id'>) {
    dispatch({ type: 'ADD_SESSION', session: { ...session, id: uuidv4() } })
    setIsLogging(false)
    setActiveDayId(null)
    setTab('history')
  }

  if (isLogging && activeDay) {
    return (
      <LogSession
        day={activeDay}
        onComplete={handleSessionComplete}
        onCancel={() => setIsLogging(false)}
      />
    )
  }

  if (activeDayId && activeDay) {
    return (
      <DayView
        day={activeDay}
        onBack={() => setActiveDayId(null)}
        onStartSession={() => setIsLogging(true)}
        onUpdateExercise={(dayId, exercise) =>
          dispatch({ type: 'UPDATE_EXERCISE', dayId, exercise })
        }
      />
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar tab={tab} onNavigate={setTab} />
      <main className="flex-1 p-4 max-w-5xl mx-auto w-full">
        {tab === 'week' ? (
          <WeekView plan={plan} onSelectDay={setActiveDayId} />
        ) : (
          <HistoryView
            sessions={sessions}
            onDeleteSession={id => dispatch({ type: 'DELETE_SESSION', sessionId: id })}
          />
        )}
      </main>
    </div>
  )
}
