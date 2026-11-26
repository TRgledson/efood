import type { Prato } from '../../pages/Home'
import { Imagem, Origem, Titulo } from './styles'

type Props = {
  prato: Prato
}

const getTipo = (prato: Prato): string[] => {
  return [prato.tipo.charAt(0).toUpperCase() + prato.tipo.slice(1)]
}

const Banner = ({ prato }: Props) => (
  <Imagem style={{ backgroundImage: `url(${prato.capa})` }}>
    <div className="container">
      <Origem>{getTipo(prato)}</Origem>
      <Titulo>{prato.titulo}</Titulo>
    </div>
  </Imagem>
)

export default Banner
