import type { WorkoutPlan } from '../types'

export const DEFAULT_PLAN: WorkoutPlan = {
  days: [
    {
      id: 'upper-a',
      type: 'Upper',
      label: 'Upper A',
      dayOfWeek: 1,
      exercises: [
        { id: 'ua-bench-press',     name: 'Bench Press',      sets: 4, reps: '6-8',   weight: 0, rest: '3min', rpe: 7, notes: '' },
        { id: 'ua-barbell-row',     name: 'Barbell Row',      sets: 4, reps: '6-8',   weight: 0, rest: '3min', rpe: 7, notes: '' },
        { id: 'ua-ohp',             name: 'Overhead Press',   sets: 3, reps: '8-10',  weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'ua-lat-pulldown',    name: 'Lat Pulldown',     sets: 3, reps: '10-12', weight: 0, rest: '90s',  rpe: 7, notes: '' },
        { id: 'ua-tricep-push',     name: 'Tricep Pushdown',  sets: 3, reps: '12-15', weight: 0, rest: '60s',  rpe: 7, notes: '' },
        { id: 'ua-bicep-curl',      name: 'Bicep Curl',       sets: 3, reps: '12-15', weight: 0, rest: '60s',  rpe: 7, notes: '' },
      ],
    },
    {
      id: 'lower-a',
      type: 'Lower',
      label: 'Lower A',
      dayOfWeek: 2,
      exercises: [
        { id: 'la-squat',           name: 'Squat',             sets: 4, reps: '6-8',   weight: 0, rest: '3min', rpe: 8, notes: '' },
        { id: 'la-rdl',             name: 'Romanian Deadlift', sets: 3, reps: '8-10',  weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'la-leg-press',       name: 'Leg Press',         sets: 3, reps: '10-12', weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'la-leg-curl',        name: 'Leg Curl',          sets: 3, reps: '12-15', weight: 0, rest: '90s',  rpe: 7, notes: '' },
        { id: 'la-calf-raise',      name: 'Calf Raise',        sets: 4, reps: '15-20', weight: 0, rest: '60s',  rpe: 7, notes: '' },
      ],
    },
    {
      id: 'rest',
      type: 'Rest',
      label: 'Rest',
      dayOfWeek: 3,
      exercises: [],
    },
    {
      id: 'upper-b',
      type: 'Upper',
      label: 'Upper B',
      dayOfWeek: 4,
      exercises: [
        { id: 'ub-incline-bench',   name: 'Incline Bench Press',       sets: 4, reps: '8-10',  weight: 0, rest: '3min', rpe: 7, notes: '' },
        { id: 'ub-cable-row',       name: 'Cable Row',                 sets: 4, reps: '10-12', weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'ub-db-shoulder',     name: 'DB Shoulder Press',         sets: 3, reps: '10-12', weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'ub-pullup',          name: 'Pull-up',                   sets: 3, reps: '8-10',  weight: 0, rest: '2min', rpe: 8, notes: '' },
        { id: 'ub-lateral-raise',   name: 'Lateral Raise',             sets: 3, reps: '15-20', weight: 0, rest: '60s',  rpe: 7, notes: '' },
        { id: 'ub-face-pull',       name: 'Face Pull',                 sets: 3, reps: '15-20', weight: 0, rest: '60s',  rpe: 7, notes: '' },
      ],
    },
    {
      id: 'lower-b',
      type: 'Lower',
      label: 'Lower B',
      dayOfWeek: 5,
      exercises: [
        { id: 'lb-deadlift',        name: 'Deadlift',        sets: 4, reps: '4-6',     weight: 0, rest: '4min', rpe: 8, notes: '' },
        { id: 'lb-hack-squat',      name: 'Hack Squat',      sets: 3, reps: '8-10',    weight: 0, rest: '2min', rpe: 7, notes: '' },
        { id: 'lb-walking-lunge',   name: 'Walking Lunge',   sets: 3, reps: '12 each', weight: 0, rest: '90s',  rpe: 7, notes: '' },
        { id: 'lb-leg-extension',   name: 'Leg Extension',   sets: 3, reps: '15',      weight: 0, rest: '60s',  rpe: 7, notes: '' },
        { id: 'lb-calf-raise',      name: 'Calf Raise',      sets: 4, reps: '15-20',   weight: 0, rest: '60s',  rpe: 7, notes: '' },
      ],
    },
  ],
}
