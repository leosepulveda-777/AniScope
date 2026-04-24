import { useState, useEffect } from 'react'
import { Anime } from '@/modules/anime/types'

const STORAGE_KEY = 'aniscope_favorites'

function loadFromStorage(): Anime[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Anime[]) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Anime[]>(() => loadFromStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function addFavorite(anime: Anime) {
    setFavorites((prev) => [...prev, anime])
  }

  function removeFavorite(id: number) {
    setFavorites((prev) => prev.filter((a) => a.mal_id !== id))
  }

  function isFavorite(id: number) {
    return favorites.some((a) => a.mal_id === id)
  }

  function clearFavorites() {
    setFavorites([])
  }

  return { favorites, addFavorite, removeFavorite, isFavorite, clearFavorites }
}
