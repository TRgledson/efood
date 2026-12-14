import { useLocation, useParams } from 'react-router-dom'

import Product from '../Product'
import Cardapio from '../Cardapio'

import * as S from './styles'
import Loader from '../Loader'

export type Props = {
  background: 'white' | 'orange'
  options?: Restaurant[] | ItemCardapio[]
  $grid: 'home' | 'prefil'
  isLoading: boolean
}

const ProductsList = ({ background, options, $grid, isLoading }: Props) => {
  const { id } = useParams()
  const location = useLocation()
  const estaEmPerfil = location.pathname === `/perfil/${id}`

  const getInfos = (options: Restaurant): string[] => {
    return [
      options.tipo.charAt(0).toUpperCase() + options.tipo.slice(1),
      options.destacado ? 'Destaque da semana' : null
    ].filter((info): info is string => info !== null)
  }

  if (isLoading || !options) {
    return <Loader />
  }

  return (
    <S.Container background={background}>
      <div className="container">
        <S.List $grid={$grid}>
          {estaEmPerfil
            ? (options as ItemCardapio[]).map((itemOptions) => (
                <Cardapio key={itemOptions.id} Cardapio={itemOptions} />
              ))
            : (options as Restaurant[]).map((itemOptions) => (
                <Product
                  id={itemOptions.id}
                  key={itemOptions.id}
                  description={itemOptions.descricao}
                  image={itemOptions.capa}
                  infos={getInfos(itemOptions)}
                  title={itemOptions.titulo}
                  score={itemOptions.avaliacao as number}
                />
              ))}
        </S.List>
      </div>
    </S.Container>
  )
}

export default ProductsList
