import type { WorkoutPlan } from '../types'
import { DayCard } from './DayCard'

interface WeekViewProps {
  plan: WorkoutPlan
  onSelectDay: (dayId: string) => void
}

export function WeekView({ plan, onSelectDay }: WeekViewProps) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">This Week</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {plan.days.map(day => (
          <DayCard key={day.id} day={day} onClick={() => onSelectDay(day.id)} />
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-400">
        Click any training day to view or edit exercises.
      </p>
    </div>
  )
}
