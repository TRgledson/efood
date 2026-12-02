import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Prato, ItemCardapio } from '../pages/Home'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/efood/restaurantes'
  }),
  endpoints: (builder) => ({
    getBanner: builder.query<Prato[], null>({
      query: (id) => `${id}`
    }),
    getItemCardapio: builder.query<ItemCardapio[], void>({
      query: (id) => `${id}`
    }),
    getRestaurantes: builder.query<Prato, string[]>({
      query: () => '/'
    })
  })
})

export const {
  useGetRestaurantesQuery,
  useGetBannerQuery,
  useGetItemCardapioQuery
} = api

export default api
