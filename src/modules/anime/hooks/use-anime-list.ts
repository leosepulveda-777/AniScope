import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { AnimeFilters } from '@/modules/anime/types'
import { fetchAnimeList } from '@/modules/anime/services/anime.service'
import { animeKeys } from '@/modules/anime/hooks/query-keys'

export function useAnimeList(filters: AnimeFilters) {
  return useQuery({
    queryKey: animeKeys.list(filters),
    queryFn: () => fetchAnimeList(filters),
    placeholderData: keepPreviousData,
  })
}
