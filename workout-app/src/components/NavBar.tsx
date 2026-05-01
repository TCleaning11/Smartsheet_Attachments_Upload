import type { View } from '../types'

interface NavBarProps {
  tab: View
  onNavigate: (v: View) => void
}

export function NavBar({ tab, onNavigate }: NavBarProps) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <span className="font-bold text-lg tracking-tight">Workout Planner</span>
        <nav className="flex gap-1">
          {(['week', 'history'] as View[]).map(v => (
            <button
              key={v}
              onClick={() => onNavigate(v)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                tab === v
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {v === 'week' ? 'Week' : 'History'}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
