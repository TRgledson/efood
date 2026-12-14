import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/efood'
  }),
  endpoints: (builder) => ({
    getRestaurants: builder.query<Restaurant[], void>({
      query: () => 'restaurantes'
    }),
    getItemCardapio: builder.query<ItemCardapio[], string>({
      query: (id) => `restaurantes/${id}`,
      transformResponse: (resp: Restaurant) => resp.cardapio
    }),
    getBanner: builder.query<Restaurant, string>({
      query: (id) => `restaurantes/${id}`
    })
  })
})

export const {
  useGetRestaurantsQuery,
  useGetBannerQuery,
  useGetItemCardapioQuery
} = api

export default api
