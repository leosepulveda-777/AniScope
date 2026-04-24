import { useParams, useNavigate } from 'react-router-dom'
import { useAnimeDetail } from '@/modules/anime/hooks/use-anime-detail'
import { useFavorites } from '@/modules/favorites/hooks/use-favorites'
import { Badge, Button, ErrorMessage, Skeleton, DetailLayout } from '@/design'

export function AnimeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const numericId = id ? Number(id) : null
  const validId = numericId !== null && !isNaN(numericId) ? numericId : null

  const { data, isLoading, isError } = useAnimeDetail(validId)
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()

  if (validId === null) {
    return (
      <DetailLayout>
        <ErrorMessage message="Invalid anime ID." />
        <Button variant="ghost" onClick={() => navigate('/')}>Back to list</Button>
      </DetailLayout>
    )
  }

  if (isError) {
    return (
      <DetailLayout>
        <ErrorMessage message="Could not load anime." />
        <Button variant="ghost" onClick={() => navigate('/')}>Back to list</Button>
      </DetailLayout>
    )
  }

  return (
    <DetailLayout>
      <Button variant="ghost" className="mb-4" onClick={() => navigate(-1)}>
        &larr; Back
      </Button>

      {isLoading && (
        <div className="flex gap-6">
          <Skeleton className="w-48 h-72 flex-shrink-0" />
          <div className="flex flex-col gap-3 flex-1">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      )}

      {data && (
        <div className="flex flex-col gap-6 sm:flex-row">
          <img
            src={data.images.jpg.large_image_url}
            alt={data.title}
            className="w-full sm:w-48 h-72 object-cover rounded-lg flex-shrink-0"
          />
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{data.title}</h2>
                {data.title_english && (
                  <p className="text-gray-500 text-sm">{data.title_english}</p>
                )}
              </div>
              <button
                onClick={() => {
                  if (isFavorite(data.mal_id)) {
                    removeFavorite(data.mal_id)
                  } else {
                    addFavorite(data)
                  }
                }}
                className="text-2xl"
              >
                <span className={isFavorite(data.mal_id) ? 'text-red-500' : 'text-gray-300'}>
                  {isFavorite(data.mal_id) ? '♥' : '♡'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge label={data.status} variant="status" status={data.status} />
              {data.season && <Badge label={data.season} variant="season" />}
              {data.genres.map((g) => (
                <Badge key={g.mal_id} label={g.name} variant="genre" />
              ))}
            </div>

            <div className="flex gap-4 text-sm text-gray-600">
              {data.score && <span>Score: {data.score}</span>}
              {data.episodes && <span>Episodes: {data.episodes}</span>}
              {data.year && <span>Year: {data.year}</span>}
            </div>

            {data.synopsis && (
              <p className="text-sm text-gray-700 leading-relaxed">{data.synopsis}</p>
            )}
          </div>
        </div>
      )}
    </DetailLayout>
  )
}
