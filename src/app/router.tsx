import { createBrowserRouter } from 'react-router-dom'
import { AnimeListPage, AnimeDetailPage, FavoritesPage } from '@/app/lazy-pages'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AnimeListPage />,
  },
  {
    path: '/anime/:id',
    element: <AnimeDetailPage />,
  },
  {
    path: '/favorites',
    element: <FavoritesPage />,
  },
])
