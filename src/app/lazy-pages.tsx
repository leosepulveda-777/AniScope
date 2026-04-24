import { lazy } from 'react'

export const AnimeListPage = lazy(() =>
  import('@/modules/anime/pages/anime-list.page').then((m) => ({ default: m.AnimeListPage }))
)

export const AnimeDetailPage = lazy(() =>
  import('@/modules/anime/pages/anime-detail.page').then((m) => ({ default: m.AnimeDetailPage }))
)

export const FavoritesPage = lazy(() =>
  import('@/modules/favorites/pages/favorites.page').then((m) => ({ default: m.FavoritesPage }))
)
