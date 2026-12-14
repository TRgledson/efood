import { Link } from 'react-router-dom'

import instagram from '../../assets/images/instagram.png'
import facebook from '../../assets/images/facebook.png'
import twitter from '../../assets/images/twitter.png'
import logo from '../../assets/images/logo.png'

import * as S from './styles'

const Footer = () => (
  <S.Container>
    <div className="container">
      <S.FooterSection>
        <Link to="/">
          <img src={logo} alt="EFOOD"></img>
        </Link>
        <S.Links>
          <li>
            <S.Linke>
              <img src={instagram} alt="Instagram" />
            </S.Linke>
          </li>
          <li>
            <S.Linke>
              <img src={facebook} alt="Facebook" />
            </S.Linke>
          </li>
          <li>
            <S.Linke>
              <img src={twitter} alt="X" />
            </S.Linke>
          </li>
        </S.Links>
      </S.FooterSection>
      <p>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade <br /> dos produtos é toda do
        estabelecimento contratado.
      </p>
    </div>
  </S.Container>
)

export default Footer
