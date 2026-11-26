import { useEffect, useState } from 'react'

import ProductsList from '../../components/ProductsList'
import Header from '../../components/Header'

export interface ItemCardapio {
  id: number
  foto: string
  preco: number
  nome: string
  descricao: string
  porcao: string
}

export type Prato = {
  id: number
  destacado: boolean
  titulo: string
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  cardapio: ItemCardapio[]
}

const Home = () => {
  const [prato, setPrato] = useState<Prato[]>([])

  useEffect(() => {
    fetch(`https://api-ebac.vercel.app/api/efood/restaurantes`)
      .then((res) => res.json())
      .then((res) => setPrato(res))
  }, [])

  if (prato.length === 0) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Header $variant="block" />
      <ProductsList $grid="home" prato={prato} background="white" />
    </>
  )
}

export default Home
