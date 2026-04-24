import { useQuery } from '@tanstack/react-query'
import { fetchAnimeById } from '@/modules/anime/services/anime.service'
import { animeKeys } from '@/modules/anime/hooks/query-keys'

export function useAnimeDetail(id: number | null) {
  return useQuery({
    queryKey: animeKeys.detail(id ?? 0),
    queryFn: () => fetchAnimeById(id!),
    enabled: id !== null,
  })
}
