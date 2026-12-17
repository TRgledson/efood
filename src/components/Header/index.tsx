import { Link, useLocation, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import type { RootReducer } from '../../store'
import { open } from '../../store/reducers/cart'

import headerImg from '../../assets/images/fundoHeader.png'
import logo from '../../assets/images/logo.png'

import * as S from './styles'

export type Props = {
  $variant: 'flex' | 'block'
}

const Header = ({ $variant }: Props) => {
  const { id } = useParams()
  const location = useLocation()
  const estaEmPerfil = location.pathname === `/perfil/${id}`
  const dispatch = useDispatch()
  const { items } = useSelector((state: RootReducer) => state.cart)

  const openCart = () => {
    dispatch(open())
  }

  if (estaEmPerfil === true) {
    return (
      <S.HeaderBar
        $variant={$variant}
        style={{ backgroundImage: `url(${headerImg})` }}
      >
        <div className="container">
          <S.Titulo className="NoneFlex" $variant={$variant}>
            <Link className="NoneFlex" to="/">
              Restaurantes
            </Link>
          </S.Titulo>
          <Link to="/">
            <img src={logo} alt="EFOOD"></img>
          </Link>
          <S.Titulo $variant={$variant}>
            <a onClick={openCart}>{items.length} produto(s) no carrinho</a>
          </S.Titulo>
        </div>
      </S.HeaderBar>
    )
  }
  return (
    <S.HeaderBar
      $variant={$variant}
      style={{ backgroundImage: `url(${headerImg})` }}
    >
      <div className="container">
        <img src={logo} alt="EFOOD"></img>
        <S.Titulo $variant={$variant}>
          Viva experiências gastronômicas <br />
          no conforto da sua casa
        </S.Titulo>
      </div>
    </S.HeaderBar>
  )
}

export default Header
