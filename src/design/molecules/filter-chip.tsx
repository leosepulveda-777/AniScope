interface FilterChipProps {
  label: string
  selected: boolean
  onToggle: () => void
}

export function FilterChip({ label, selected, onToggle }: FilterChipProps) {
  return (
    <button
      onClick={onToggle}
      className={`px-3 py-1 rounded-full text-sm border transition-colors ${
        selected
          ? 'bg-blue-600 text-white border-blue-600'
          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
      }`}
    >
      {label}
    </button>
  )
}
