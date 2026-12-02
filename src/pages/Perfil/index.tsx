import { useParams } from 'react-router-dom'
import { skipToken } from '@reduxjs/toolkit/query/react'

import ProductsList from '../../components/ProductsList'
import Banner from '../../components/Banner'
import Header from '../../components/Header'

import { useGetBannerQuery, useGetItemCardapioQuery } from '../../services/api'

const Perfil = () => {
  const { id } = useParams()
  const { data: cardapio } = useGetItemCardapioQuery(id ?? skipToken)
  const { data: prato } = useGetBannerQuery(id ?? skipToken)

  if (prato && cardapio) {
    return (
      <>
        <Header $variant="flex" />
        <Banner prato={prato} />
        <ProductsList $grid="prefil" prato={cardapio} background="black" />
      </>
    )
  }

  return <h3>Carregando...</h3>
}

export default Perfil
