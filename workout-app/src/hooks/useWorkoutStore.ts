import { createContext, useContext, useReducer, useEffect, type ReactNode, createElement } from 'react'
import type { WorkoutPlan, WorkoutSession, Exercise } from '../types'
import { DEFAULT_PLAN } from '../data/defaultPlan'
import { loadPlan, savePlan, loadSessions, saveSessions } from '../utils/storage'

type Action =
  | { type: 'UPDATE_EXERCISE'; dayId: string; exercise: Exercise }
  | { type: 'ADD_SESSION'; session: WorkoutSession }
  | { type: 'DELETE_SESSION'; sessionId: string }

interface State {
  plan: WorkoutPlan
  sessions: WorkoutSession[]
}

interface WorkoutStoreValue extends State {
  dispatch: React.Dispatch<Action>
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'UPDATE_EXERCISE': {
      return {
        ...state,
        plan: {
          ...state.plan,
          days: state.plan.days.map(day =>
            day.id !== action.dayId
              ? day
              : {
                  ...day,
                  exercises: day.exercises.map(ex =>
                    ex.id !== action.exercise.id ? ex : action.exercise
                  ),
                }
          ),
        },
      }
    }
    case 'ADD_SESSION':
      return { ...state, sessions: [action.session, ...state.sessions] }
    case 'DELETE_SESSION':
      return { ...state, sessions: state.sessions.filter(s => s.id !== action.sessionId) }
    default:
      return state
  }
}

const WorkoutStoreContext = createContext<WorkoutStoreValue | null>(null)

export function WorkoutStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    plan: loadPlan() ?? DEFAULT_PLAN,
    sessions: loadSessions(),
  }))

  useEffect(() => {
    savePlan(state.plan)
  }, [state.plan])

  useEffect(() => {
    saveSessions(state.sessions)
  }, [state.sessions])

  return createElement(WorkoutStoreContext.Provider, { value: { ...state, dispatch } }, children)
}

export function useWorkoutStore(): WorkoutStoreValue {
  const ctx = useContext(WorkoutStoreContext)
  if (!ctx) throw new Error('useWorkoutStore must be used inside WorkoutStoreProvider')
  return ctx
}
