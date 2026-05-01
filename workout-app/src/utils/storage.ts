import type { WorkoutPlan, WorkoutSession } from '../types'

const PLAN_KEY = 'workout_plan_v1'
const SESSIONS_KEY = 'workout_sessions_v1'

export function loadPlan(): WorkoutPlan | null {
  try {
    const raw = localStorage.getItem(PLAN_KEY)
    return raw ? (JSON.parse(raw) as WorkoutPlan) : null
  } catch {
    return null
  }
}

export function savePlan(plan: WorkoutPlan): void {
  localStorage.setItem(PLAN_KEY, JSON.stringify(plan))
}

export function loadSessions(): WorkoutSession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY)
    return raw ? (JSON.parse(raw) as WorkoutSession[]) : []
  } catch {
    return []
  }
}

export function saveSessions(sessions: WorkoutSession[]): void {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions))
}
