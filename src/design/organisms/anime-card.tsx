import { Anime } from '@/modules/anime/types'
import { Badge } from '@/design/atoms/badge'

interface AnimeCardProps {
  anime: Anime
  onSelect: (id: number) => void
  isFavorite?: boolean
  onToggleFavorite?: (anime: Anime) => void
}

export function AnimeCard({ anime, onSelect, isFavorite = false, onToggleFavorite }: AnimeCardProps) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onSelect(anime.mal_id)}
    >
      <div className="relative">
        <img
          src={anime.images.jpg.image_url}
          alt={anime.title}
          className="w-full h-52 object-cover"
        />
        {onToggleFavorite && (
          <button
            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite(anime)
            }}
          >
            <span className={isFavorite ? 'text-red-500' : 'text-gray-400'}>
              {isFavorite ? '♥' : '♡'}
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 truncate">{anime.title}</h3>
        {anime.score && (
          <p className="text-xs text-gray-500 mt-0.5">Score: {anime.score}</p>
        )}
        <div className="flex flex-wrap gap-1 mt-2">
          <Badge label={anime.status} variant="status" status={anime.status} />
          {anime.genres.slice(0, 2).map((g) => (
            <Badge key={g.mal_id} label={g.name} variant="genre" />
          ))}
        </div>
      </div>
    </div>
  )
}
