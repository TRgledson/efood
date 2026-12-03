import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ItemCardapio, Prato } from '../pages/Home'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/efood'
  }),
  endpoints: (builder) => ({
    getRestaurantes: builder.query<Prato[], void>({
      query: () => 'restaurantes'
    }),
    getItemCardapio: builder.query<ItemCardapio[], string>({
      query: (id) => `restaurantes/${id}`,
      transformResponse: (resp: Prato) => resp.cardapio
    }),
    getBanner: builder.query<Prato, string>({
      query: (id) => `restaurantes/${id}`
    })
  })
})

export const {
  useGetRestaurantesQuery,
  useGetBannerQuery,
  useGetItemCardapioQuery
} = api

export default api
