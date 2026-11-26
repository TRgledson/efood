import { useLocation, useParams } from 'react-router-dom'

import type { ItemCardapio, Prato } from '../../pages/Home'
import { Container, List } from './styles'

import Product from '../Product'
import Cardapio from '../Cardapio'

export type Props = {
  background: 'white' | 'black'
  prato: Prato[] | ItemCardapio[]
  $grid: 'home' | 'prefil'
}

const ProductsList = ({ background, prato, $grid }: Props) => {
  const { id } = useParams()
  const location = useLocation()
  const estaEmPerfil = location.pathname === `/perfil/${id}`

  const getInfos = (prato: Prato): string[] => {
    return [
      prato.tipo.charAt(0).toUpperCase() + prato.tipo.slice(1),
      prato.destacado ? 'Destaque da semana' : null
    ].filter((info): info is string => info !== null)
  }

  return (
    <Container background={background}>
      <div className="container">
        <List $grid={$grid}>
          {estaEmPerfil
            ? (prato as ItemCardapio[]).map((pratoItem) => (
                <Cardapio
                  key={pratoItem.id}
                  descricao={pratoItem.descricao}
                  foto={pratoItem.foto}
                  nome={pratoItem.nome}
                  preco={pratoItem.preco}
                  porcao={pratoItem.porcao}
                  id={pratoItem.id}
                />
              ))
            : (prato as Prato[]).map((pratoItem) => (
                <Product
                  id={pratoItem.id}
                  key={pratoItem.id}
                  description={pratoItem.descricao}
                  image={pratoItem.capa}
                  infos={getInfos(pratoItem)}
                  title={pratoItem.titulo}
                  score={pratoItem.avaliacao as number}
                />
              ))}
        </List>
      </div>
    </Container>
  )
}

export default ProductsList
