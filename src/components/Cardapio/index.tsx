import * as S from './styles'
import Button from '../Button'
import fechar from '../../assets/images/fechar.png'
import { useState } from 'react'
import type { ItemCardapio } from '../../pages/Home'
import { useDispatch } from 'react-redux'
import { add, open } from '../../store/reducers/cart'

interface Props {
  Cardapio: ItemCardapio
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

const Cardapio = ({ Cardapio }: Props) => {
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

  const dispatch = useDispatch()

  const addToCart = () => {
    dispatch(add(Cardapio))
    dispatch(open())
  }

  return (
    <>
      <S.Card>
        <S.ImageCard src={Cardapio.foto} alt={Cardapio.nome} />
        <S.Titulo>{Cardapio.nome}</S.Titulo>
        <S.Descricao>{Cardapio.descricao}</S.Descricao>
        <Button
          type="button"
          to="/home"
          title="Clique aqui para ver mais detalhes."
          onClick={() => {
            setModal({
              foto: Cardapio.foto,
              nome: Cardapio.nome,
              descricao: Cardapio.descricao,
              preco: Cardapio.preco,
              porcao: Cardapio.porcao,
              id: Cardapio.id,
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
                onClick={addToCart}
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
