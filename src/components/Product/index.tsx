import Tag from '../Tag'
import Button from '../Button'

import estrela from '../../assets/images/estrela.png'

import * as S from './styles'

type Props = {
  description: string
  image: string
  infos: string[]
  score: number
  title: string
  id: number
}

const Product = ({ description, image, infos, score, title, id }: Props) => {
  return (
    <S.Card>
      <S.ImageMenu src={image || undefined} alt={title} />
      <S.Infos>
        {infos.map((info) => (
          <Tag key={info}>{info}</Tag>
        ))}
      </S.Infos>
      <S.Conteudo>
        <S.Titulo>{title}</S.Titulo>
        <div>
          <S.Titulo>{score}</S.Titulo>
          <S.Estrela src={estrela} alt="estrela" />
        </div>
      </S.Conteudo>
      <S.Descricao>{description}</S.Descricao>
      <Button
        type="link"
        to={`/perfil/${id}`}
        title="Clique aqui para escolher esse prato."
      >
        Saiba mais
      </Button>
    </S.Card>
  )
}

export default Product
