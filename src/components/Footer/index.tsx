import { Link } from 'react-router-dom'
import { Container, FooterSection, Linke, Links } from './styles'
import instagram from '../../assets/images/instagram.png'
import facebook from '../../assets/images/facebook.png'
import twitter from '../../assets/images/twitter.png'
import logo from '../../assets/images/logo.png'

const Footer = () => (
  <Container>
    <div className="container">
      <FooterSection>
        <Link to="/">
          <img src={logo} alt="EFOOD"></img>
        </Link>
        <Links>
          <li>
            <Linke>
              <img src={instagram} alt="Instagram" />
            </Linke>
          </li>
          <li>
            <Linke>
              <img src={facebook} alt="Facebook" />
            </Linke>
          </li>
          <li>
            <Linke>
              <img src={twitter} alt="X" />
            </Linke>
          </li>
        </Links>
      </FooterSection>
      <p>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade <br /> dos produtos é toda do
        estabelecimento contratado.
      </p>
    </div>
  </Container>
)

export default Footer
