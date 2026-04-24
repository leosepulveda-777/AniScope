import { useNavigate } from 'react-router-dom'
import { useFavorites } from '@/modules/favorites/hooks/use-favorites'
import { Anime } from '@/modules/anime/types'
import { AnimeCard, ListLayout, Button } from '@/design'

export function FavoritesPage() {
  const navigate = useNavigate()
  const { favorites, isFavorite, removeFavorite, addFavorite } = useFavorites()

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
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => navigate('/')}>
            &larr; Back
          </Button>
          <h2 className="text-lg font-semibold text-gray-800">My Favorites</h2>
        </div>
      }
    >
      {favorites.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p>You have no favorites yet.</p>
          <Button className="mt-4" variant="secondary" onClick={() => navigate('/')}>
            Explore anime
          </Button>
        </div>
      )}

      {favorites.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {favorites.map((anime) => (
            <AnimeCard
              key={anime.mal_id}
              anime={anime}
              onSelect={handleSelect}
              isFavorite={isFavorite(anime.mal_id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </ListLayout>
  )
}
