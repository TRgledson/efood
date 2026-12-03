import { Link, useLocation, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { HeaderBar, Titulo } from './styles'
import type { RootReducer } from '../../store'
import { open } from '../../store/reducers/cart'

import headerImg from '../../assets/images/fundoHeader.png'
import logo from '../../assets/images/logo.png'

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
      <HeaderBar
        $variant={$variant}
        style={{ backgroundImage: `url(${headerImg})` }}
      >
        <div className="container">
          <Titulo $variant={$variant}>
            <Link to="/">Restaurantes</Link>
          </Titulo>
          <Link to="/">
            <img src={logo} alt="EFOOD"></img>
          </Link>
          <Titulo $variant={$variant}>
            <a onClick={openCart}>{items.length} produto(s) no carrinho</a>
          </Titulo>
        </div>
      </HeaderBar>
    )
  }
  return (
    <HeaderBar
      $variant={$variant}
      style={{ backgroundImage: `url(${headerImg})` }}
    >
      <div className="container">
        <img src={logo} alt="EFOOD"></img>
        <Titulo $variant={$variant}>
          Viva experiências gastronômicas <br />
          no conforto da sua casa
        </Titulo>
      </div>
    </HeaderBar>
  )
}

export default Header
