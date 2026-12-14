import { useParams } from 'react-router-dom'
import { skipToken } from '@reduxjs/toolkit/query/react'

import ProductsList from '../../components/ProductsList'
import Banner from '../../components/Banner'
import Header from '../../components/Header'

import { useGetBannerQuery, useGetItemCardapioQuery } from '../../services/api'

const Perfil = () => {
  const { id } = useParams()
  const { data: menu, isLoading: isLoadingMenu } = useGetItemCardapioQuery(
    id ?? skipToken
  )
  const { data: restaurant, isLoading: isLoadingRestaurant } =
    useGetBannerQuery(id ?? skipToken)

  return (
    <>
      <Header $variant="flex" />
      <Banner isLoading={isLoadingRestaurant} restaurant={restaurant} />
      <ProductsList
        $grid="prefil"
        options={menu}
        background="orange"
        isLoading={isLoadingMenu}
      />
    </>
  )
}

export default Perfil
