import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

import ProductsList from '../../components/ProductsList'
import Banner from '../../components/Banner'
import Header from '../../components/Header'
import type { ItemCardapio, Prato } from '../Home'

const Perfil = () => {
  const { id } = useParams()
  const [prato, setPrato] = useState<Prato | null>(null)
  const [cardapio, setCardapio] = useState<ItemCardapio[]>([])

  useEffect(() => {
    fetch(`https://api-ebac.vercel.app/api/efood/restaurantes/${id}`)
      .then((res) => res.json())
      .then((res) => {
        setPrato(res)
        setCardapio(res.cardapio)
      })
  }, [id])

  if (!prato || cardapio.length === 0) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Header $variant="flex" />
      <Banner prato={prato} />
      <ProductsList $grid="prefil" prato={cardapio} background="black" />
    </>
  )
}

export default Perfil
