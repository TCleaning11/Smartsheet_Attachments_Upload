const RPE_LABELS: Record<number, string> = {
  0:  'No effort',
  1:  'Very light',
  2:  'Light',
  3:  'Moderate',
  4:  'Somewhat hard',
  5:  'Hard',
  6:  'Hard+',
  7:  'Very hard',
  8:  'Very hard+',
  9:  'Near max',
  10: 'Maximum',
}

interface RPESliderProps {
  value: number
  onChange: (v: number) => void
  showLabel?: boolean
}

export function RPESlider({ value, onChange, showLabel = true }: RPESliderProps) {
  return (
    <div className="flex items-center gap-2 min-w-[180px]">
      <input
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-blue-600"
      />
      <span className="text-sm font-semibold w-5 text-center">{value}</span>
      {showLabel && (
        <span className="text-xs text-gray-500 w-24 hidden sm:block">{RPE_LABELS[value]}</span>
      )}
    </div>
  )
}
