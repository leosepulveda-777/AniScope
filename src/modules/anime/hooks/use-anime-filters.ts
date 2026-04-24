import { useState } from 'react'
import { AnimeFilters, AnimeStatus } from '@/modules/anime/types'
import { useDebounce } from '@/core/hooks/use-debounce'

const defaultFilters: AnimeFilters = {
  query: '',
  genreId: null,
  status: 'all',
  page: 1,
}

export function useAnimeFilters() {
  const [filters, setFilters] = useState<AnimeFilters>(defaultFilters)
  const debouncedQuery = useDebounce(filters.query, 500)

  const activeFilters: AnimeFilters = {
    ...filters,
    query: debouncedQuery,
  }

  function setQuery(query: string) {
    setFilters((prev) => ({ ...prev, query, page: 1 }))
  }

  function setGenreId(genreId: number | null) {
    setFilters((prev) => ({ ...prev, genreId, page: 1 }))
  }

  function setStatus(status: AnimeStatus | 'all') {
    setFilters((prev) => ({ ...prev, status, page: 1 }))
  }

  function setPage(page: number) {
    setFilters((prev) => ({ ...prev, page }))
  }

  return { filters, activeFilters, setQuery, setGenreId, setStatus, setPage }
}
