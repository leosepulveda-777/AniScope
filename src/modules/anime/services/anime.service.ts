import { apiClient } from '@/core/api/api-client'
import { JikanPaginatedResponse } from '@/core/types/common'
import { PAGE_LIMIT } from '@/core/config/api.config'
import { AnimeFilters, Anime } from '@/modules/anime/types'
import { animeSchema, genresResponseSchema, GenreSchemaType } from '@/modules/anime/schemas/anime.schema'

export async function fetchAnimeList(filters: AnimeFilters): Promise<JikanPaginatedResponse<Anime>> {
  const params: Record<string, string | number> = {
    page: filters.page,
    limit: PAGE_LIMIT,
  }

  if (filters.query) params.q = filters.query
  if (filters.genreId) params.genres = filters.genreId
  if (filters.status !== 'all') params.status = filters.status

  const response = await apiClient.get<JikanPaginatedResponse<unknown>>('/anime', { params })

  const validated = response.data.data.map((item) => animeSchema.parse(item))

  return {
    pagination: response.data.pagination,
    data: validated,
  }
}

export async function fetchAnimeById(id: number): Promise<Anime> {
  const response = await apiClient.get<{ data: unknown }>(`/anime/${id}`)
  return animeSchema.parse(response.data.data)
}

export async function fetchGenres(): Promise<GenreSchemaType[]> {
  const response = await apiClient.get<unknown>('/genres/anime')
  const validated = genresResponseSchema.parse(response.data)
  return validated.data
}
