import Loader from '../Loader'
import * as S from './styles'

type Props = {
  restaurant?: Restaurant
  isLoading: boolean
}

const getTipo = (restaurant: Restaurant): string[] => {
  return [restaurant.tipo.charAt(0).toUpperCase() + restaurant.tipo.slice(1)]
}

const Banner = ({ restaurant, isLoading }: Props) => {
  if (isLoading || !restaurant) {
    return <Loader />
  }

  return (
    <S.Imagem style={{ backgroundImage: `url(${restaurant.capa})` }}>
      <div className="container">
        <S.Origem>{getTipo(restaurant)}</S.Origem>
        <S.Titulo>{restaurant.titulo}</S.Titulo>
      </div>
    </S.Imagem>
  )
}

export default Banner
