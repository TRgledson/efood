import ProductsList from '../../components/ProductsList'
import Header from '../../components/Header'
import { useGetRestaurantesQuery } from '../../services/api'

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
  const { data: prato } = useGetRestaurantesQuery()

  if (prato) {
    return (
      <>
        <Header $variant="block" />
        <ProductsList $grid="home" prato={prato} background="white" />
      </>
    )
  }

  return <h3>Carregando...</h3>
}

export default Home
