import type { WorkoutDay, DayType } from '../types'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const COLOR: Record<DayType, string> = {
  Upper: 'bg-blue-50 border-blue-300 hover:bg-blue-100',
  Lower: 'bg-orange-50 border-orange-300 hover:bg-orange-100',
  Rest:  'bg-gray-100 border-gray-300',
}

const BADGE: Record<DayType, string> = {
  Upper: 'bg-blue-100 text-blue-700',
  Lower: 'bg-orange-100 text-orange-700',
  Rest:  'bg-gray-200 text-gray-500',
}

interface DayCardProps {
  day: WorkoutDay
  onClick: () => void
}

export function DayCard({ day, onClick }: DayCardProps) {
  const isRest = day.type === 'Rest'
  return (
    <button
      onClick={isRest ? undefined : onClick}
      disabled={isRest}
      className={`w-full text-left rounded-xl border-2 p-4 transition-colors ${COLOR[day.type]} ${
        isRest ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      <div className="text-xs font-semibold text-gray-400 mb-1">
        {DAYS[(day.dayOfWeek - 1) % 7]}
      </div>
      <div className="font-bold text-base mb-2">{day.label}</div>
      <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium ${BADGE[day.type]}`}>
        {isRest ? 'Rest & recover' : `${day.exercises.length} exercises`}
      </span>
    </button>
  )
}
