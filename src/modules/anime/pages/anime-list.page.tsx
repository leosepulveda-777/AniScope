import { useNavigate } from 'react-router-dom'
import { useAnimeList } from '@/modules/anime/hooks/use-anime-list'
import { useAnimeFilters } from '@/modules/anime/hooks/use-anime-filters'
import { useFavorites } from '@/modules/favorites/hooks/use-favorites'
import { Anime } from '@/modules/anime/types'
import {
  SearchBar,
  ErrorMessage,
  AnimeCard,
  AnimeCardSkeleton,
  ListLayout,
  Button,
} from '@/design'

export function AnimeListPage() {
  const navigate = useNavigate()
  const { filters, activeFilters, setQuery, setPage } = useAnimeFilters()
  const { data, isLoading, isError, refetch } = useAnimeList(activeFilters)
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()

  function handleSelect(id: number) {
    navigate(`/anime/${id}`)
  }

  function handleToggleFavorite(anime: Anime) {
    if (isFavorite(anime.mal_id)) {
      removeFavorite(anime.mal_id)
    } else {
      addFavorite(anime)
    }
  }

  return (
    <ListLayout
      header={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={filters.query}
            onChange={setQuery}
            placeholder="Search anime..."
          />
          <Button variant="ghost" onClick={() => navigate('/favorites')}>
            Favorites
          </Button>
        </div>
      }
    >
      {isError && (
        <ErrorMessage message="Something went wrong." onRetry={refetch} />
      )}

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <AnimeCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && !isError && data?.data.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p>No anime found for your search.</p>
        </div>
      )}

      {!isLoading && !isError && data && data.data.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {data.data.map((anime) => (
              <AnimeCard
                key={anime.mal_id}
                anime={anime}
                onSelect={handleSelect}
                isFavorite={isFavorite(anime.mal_id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-6">
            <Button
              variant="secondary"
              disabled={data.pagination.current_page === 1}
              onClick={() => setPage(data.pagination.current_page - 1)}
            >
              Previous
            </Button>
            <span className="flex items-center text-sm text-gray-600">
              Page {data.pagination.current_page} of {data.pagination.last_visible_page}
            </span>
            <Button
              variant="secondary"
              disabled={!data.pagination.has_next_page}
              onClick={() => setPage(data.pagination.current_page + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}
    </ListLayout>
  )
}
