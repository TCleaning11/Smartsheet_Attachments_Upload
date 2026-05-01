import { useState, useRef } from 'react'
import type { Exercise } from '../types'
import { RPESlider } from './RPESlider'

interface ExerciseRowProps {
  exercise: Exercise
  index: number
  onChange: (updated: Exercise) => void
}

type EditableField = 'name' | 'sets' | 'reps' | 'weight' | 'rest'

export function ExerciseRow({ exercise, index, onChange }: ExerciseRowProps) {
  const [editingField, setEditingField] = useState<EditableField | null>(null)
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function startEdit(field: EditableField) {
    const current = field === 'weight' && exercise[field] === 0
      ? ''
      : String(exercise[field])
    setDraft(current)
    setEditingField(field)
    setTimeout(() => inputRef.current?.select(), 0)
  }

  function commit(field: EditableField) {
    setEditingField(null)
    const trimmed = draft.trim()
    if (trimmed === String(exercise[field] === 0 && field === 'weight' ? '' : exercise[field])) return
    const updated = { ...exercise }
    if (field === 'sets') {
      const n = parseInt(trimmed, 10)
      if (!isNaN(n) && n > 0) updated.sets = n
    } else if (field === 'weight') {
      const n = parseFloat(trimmed)
      updated.weight = isNaN(n) ? 0 : n
    } else {
      (updated as Record<string, unknown>)[field] = trimmed || exercise[field]
    }
    onChange(updated)
  }

  function handleKeyDown(e: React.KeyboardEvent, field: EditableField) {
    if (e.key === 'Enter') commit(field)
    if (e.key === 'Escape') setEditingField(null)
  }

  function cell(field: EditableField, display: string, extraClass = '') {
    const isEditing = editingField === field
    return (
      <td
        className={`px-3 py-2 cursor-pointer hover:bg-blue-50 transition-colors ${extraClass}`}
        onClick={() => !isEditing && startEdit(field)}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={() => commit(field)}
            onKeyDown={e => handleKeyDown(e, field)}
            className="w-full border border-blue-400 rounded px-1 py-0.5 text-sm outline-none"
            style={{ minWidth: 48 }}
          />
        ) : (
          <span className="text-sm">{display}</span>
        )}
      </td>
    )
  }

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-3 py-2 text-sm text-gray-400 w-8">{index + 1}</td>
      {cell('name', exercise.name, 'min-w-[140px]')}
      {cell('sets', String(exercise.sets), 'w-14 text-center')}
      {cell('reps', exercise.reps, 'w-20 text-center')}
      {cell('weight', exercise.weight === 0 ? '—' : String(exercise.weight), 'w-20 text-center')}
      {cell('rest', exercise.rest, 'w-20 text-center')}
      <td className="px-3 py-2 w-56">
        <RPESlider
          value={exercise.rpe}
          onChange={v => onChange({ ...exercise, rpe: v })}
          showLabel={true}
        />
      </td>
    </tr>
  )
}
