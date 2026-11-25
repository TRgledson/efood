import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

import ProductsList from '../../components/ProductsList'
import Banner from '../../components/Banner'
import Header from '../../components/Header'
import type { Prato } from '../Home'

const Perfil = () => {
  const { id } = useParams()

  const [prato, setPrato] = useState<Prato[]>([])

  useEffect(() => {
    fetch(`https://api-ebac.vercel.app/api/efood/restaurantes/${id}`)
      .then((res) => res.json())
      .then((res) => setPrato(res))
  }, [id])

  if (!prato) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Header $variant="flex" />
      <Banner />
      <ProductsList $grid="prefil" prato={prato} background="black" />
    </>
  )
}

export default Perfil
