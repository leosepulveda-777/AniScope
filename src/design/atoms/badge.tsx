import { AnimeStatus } from '@/modules/anime/types'

type BadgeVariant = 'status' | 'genre' | 'season'

interface BadgeProps {
  label: string
  variant: BadgeVariant
  status?: AnimeStatus
}

const statusColors: Record<AnimeStatus, string> = {
  'Currently Airing': 'bg-green-100 text-green-800',
  'Finished Airing': 'bg-gray-100 text-gray-700',
  'Not yet aired': 'bg-yellow-100 text-yellow-800',
}

export function Badge({ label, variant, status }: BadgeProps) {
  let colorClass = 'bg-blue-100 text-blue-700'

  if (variant === 'status' && status) {
    colorClass = statusColors[status]
  } else if (variant === 'season') {
    colorClass = 'bg-purple-100 text-purple-700'
  }

  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
      {label}
    </span>
  )
}
