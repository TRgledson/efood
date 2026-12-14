import { HashLoader } from 'react-spinners'

import { Container } from './styles'
import { cores } from '../../styles'

const Loader = () => (
  <Container>
    <HashLoader color={cores.laranja} />
  </Container>
)

export default Loader
