import * as S from './styles'
import Button from '../Button'
import fechar from '../../assets/images/fechar.png'
import { useState } from 'react'
import type { ItemCardapio } from '../../pages/Home'

interface Props {
  foto: string
  preco: number
  nome: string
  descricao: string
  porcao: string
  id: number
}

interface ModalState extends ItemCardapio {
  isVisible: boolean
}

// eslint-disable-next-line react-refresh/only-export-components
export const formataPreco = (preco = 0) => {
  return new Intl.NumberFormat(`pt-BR`, {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)
}

const Cardapio = ({ descricao, foto, nome, porcao, preco, id }: Props) => {
  const [modal, setModal] = useState<ModalState>({
    foto: '',
    nome: '',
    descricao: '',
    preco: 0,
    porcao: '',
    isVisible: false,
    id: 0
  })

  const closeModal = () => {
    setModal({
      foto: '',
      nome: '',
      descricao: '',
      preco: 0,
      porcao: '',
      isVisible: false,
      id: 0
    })
  }

  return (
    <>
      <S.Card>
        <S.ImageCard src={foto} alt={nome} />
        <S.Titulo>{nome}</S.Titulo>
        <S.Descricao>{descricao}</S.Descricao>
        <Button
          type="button"
          to="/home"
          title="Clique aqui para adcionar ao carrinho."
          onClick={() => {
            setModal({
              foto,
              nome,
              descricao,
              preco,
              porcao,
              id,
              isVisible: true
            })
          }}
        >
          Mais detalhes
        </Button>
      </S.Card>
      <S.Modal className={modal.isVisible ? 'visible' : ''}>
        <S.Card>
          <header>
            <img
              className="close"
              src={fechar}
              alt="close"
              onClick={() => closeModal()}
            />
          </header>
          <div>
            <S.ImageCard src={modal.foto} alt={modal.nome} />
            <div>
              <S.Titulo>{modal.nome}</S.Titulo>
              <S.Descricao>
                {modal.descricao}
                <br /> <br />
                Serve: de {modal.porcao}
              </S.Descricao>
              <Button
                type="button"
                to="/home"
                title="Clique aqui para adcionar ao carrinho."
              >
                {`Adicionar ao Carrinho - ${formataPreco(modal.preco)}`}
              </Button>
            </div>
          </div>
        </S.Card>
        <div className="overlay" onClick={() => closeModal()}></div>
      </S.Modal>
    </>
  )
}

export default Cardapio
