import { z } from 'zod'

const animeStatusSchema = z.enum(['Currently Airing', 'Finished Airing', 'Not yet aired'])
const animeSeasonSchema = z.enum(['spring', 'summer', 'fall', 'winter'])

export const animeSchema = z.object({
  mal_id: z.number(),
  title: z.string(),
  title_english: z.string().nullable(),
  images: z.object({
    jpg: z.object({
      image_url: z.string(),
      large_image_url: z.string(),
    }),
  }),
  status: animeStatusSchema,
  score: z.number().nullable(),
  episodes: z.number().nullable(),
  synopsis: z.string().nullable(),
  genres: z.array(
    z.object({
      mal_id: z.number(),
      name: z.string(),
    })
  ),
  season: animeSeasonSchema.nullable(),
  year: z.number().nullable(),
})

export const genreSchema = z.object({
  mal_id: z.number(),
  name: z.string(),
})

export const genresResponseSchema = z.object({
  data: z.array(genreSchema),
})

export type AnimeSchemaType = z.infer<typeof animeSchema>
export type GenreSchemaType = z.infer<typeof genreSchema>
