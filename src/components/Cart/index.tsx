import { useDispatch, useSelector } from 'react-redux'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { IMaskInput } from 'react-imask'
import { useEffect, useState } from 'react'

import Button from '../Button'

import type { RootReducer } from '../../store'
import { close, remove, clear } from '../../store/reducers/cart'
import { usePuchaseMutation } from '../../services/api'

import * as S from './styles'
import { getTotalPrice, parseToBrl } from '../../utils'

type Step = 'cart' | 'delivery' | 'payment'

const Cart = () => {
  const { isOpen, items } = useSelector((state: RootReducer) => state.cart)
  const dispatch = useDispatch()
  const [purchase, { data, isSuccess, isLoading, reset }] = usePuchaseMutation()
  const [step, setStep] = useState<Step>('cart')
  const totalPrice = getTotalPrice(items)

  const form = useFormik({
    initialValues: {
      fullName: '',
      deliveryAddress: '',
      deliveryCity: '',
      deliveryZipCode: '',
      deliveryNumber: '',
      deliveryComplement: '',
      cardDisplayName: '',
      cardNumber: '',
      expiresMonth: '',
      expiresYear: '',
      cardCode: ''
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(5, 'O nome precisa ter pelo menos 5 caracteres')
        .required('O campo é obrigatório'),
      deliveryAddress: Yup.string()
        .min(5, 'O endereço não foi prenchido corretamente')
        .required('O campo é obrigatório'),
      deliveryCity: Yup.string()
        .min(3, 'O nome da Cidade precisa está completo')
        .required('O campo é obrigatório'),
      deliveryZipCode: Yup.string()
        .min(9, 'CEP incompleto')
        .required('O campo é obrigatório'),
      deliveryNumber: Yup.string()
        .min(1, 'Numero não foi preenchido')
        .required('O campo é obrigatório'),
      deliveryComplement: Yup.string(),

      cardDisplayName: Yup.string()
        .min(5, 'O nome no cartão precisa ter pelo menos 5 caracteres')
        .required('O campo é obrigatório'),

      cardNumber: Yup.string()
        .min(19, 'Número do cartão incompleto')
        .required('O campo é obrigatório'),

      expiresMonth: Yup.string()
        .min(2, 'Mês de expiração incompleto')
        .required('O campo é obrigatório'),

      expiresYear: Yup.string()
        .min(4, 'Ano de expiração incompleto')
        .required('O campo é obrigatório'),

      cardCode: Yup.string()
        .min(3, 'Código de segurança incompleto')
        .required('O campo é obrigatório')
    }),
    onSubmit: (values) => {
      purchase({
        delivery: {
          receiver: values.fullName,
          address: {
            description: values.deliveryAddress,
            city: values.deliveryCity,
            zipCode: values.deliveryZipCode,
            number: Number(values.deliveryNumber),
            complement: values.deliveryComplement
          }
        },
        payment: {
          card: {
            code: Number(values.cardCode),
            name: values.cardDisplayName,
            number: values.cardNumber,
            expires: {
              month: Number(values.expiresMonth),
              year: Number(values.expiresYear)
            }
          }
        },
        products: items.map((item) => ({
          id: item.id,
          price: item.preco as number
        }))
      })
    }
  })

  const deliveryFields = [
    'fullName',
    'deliveryAddress',
    'deliveryCity',
    'deliveryZipCode',
    'deliveryNumber'
  ] as const

  const goToPayment = async () => {
    const errors = await form.validateForm()
    const hasError = deliveryFields.some((field) => errors[field])

    if (hasError) {
      form.setTouched({
        ...form.touched,
        ...Object.fromEntries(deliveryFields.map((field) => [field, true]))
      })
      return
    }
    setStep('payment')
  }

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    if (step !== 'payment') {
      e.preventDefault()
      if (step === 'delivery') goToPayment()
      return
    }
    form.handleSubmit(e)
  }

  useEffect(() => {
    if (isSuccess) {
      dispatch(clear())
    }
  }, [isSuccess, dispatch])

  const checkInputHasError = (fieldName: string) => {
    const isTouched = fieldName in form.touched
    const isInvalid = fieldName in form.errors
    const hasError = isTouched && isInvalid

    return hasError
  }

  const closeCart = () => {
    dispatch(close())

    if (isSuccess) {
      reset()
      form.resetForm()
      setStep('cart')
    }
  }

  const removeItem = (id: number) => {
    dispatch(remove(id))
  }

  return (
    <S.CartContainer className={isOpen ? 'is-open' : ''}>
      <S.Overlay onClick={closeCart} />
      <S.Sidebar className="barra lateral">
        {isSuccess && data ? (
          <>
            <h3>Pedido Realizado - {data.orderId}</h3>
            <S.thanksForChoice>
              Estamos felizes em informar que seu pedido já está em processo de
              preparação e, em breve, será entregue no endereço fornecido.{' '}
              <br /> <br /> <br />
              Gostaríamos de ressaltar que nossos entregadores não estão
              autorizados a realizar cobranças extras. <br /> <br /> <br />
              Lembre-se da importância de higienizar as mãos após o recebimento
              do pedido, garantindo assim sua segurança e bem-estar durante a
              refeição. <br /> <br /> <br />
              Esperamos que desfrute de uma deliciosa e agradável experiência
              gastronômica. Bom apetite!
            </S.thanksForChoice>
            <Button
              title="Clique aqui para Concluir"
              type="button"
              onClick={closeCart}
            >
              Concluir
            </Button>
          </>
        ) : step === 'cart' ? (
          items.length > 0 ? (
            <>
              <ul>
                {items.map((item) => (
                  <S.CartItem key={item.id}>
                    <img src={item.foto || undefined} alt={item.nome} />
                    <div>
                      <h3>{item.nome}</h3>
                      <span>{parseToBrl(item.preco)}</span>
                    </div>
                    <button onClick={() => removeItem(item.id)} type="button" />
                  </S.CartItem>
                ))}
              </ul>
              <S.Prices>Total de {parseToBrl(getTotalPrice(items))}</S.Prices>
              <Button
                title="Clique aqui para continuar com a entrega"
                type="button"
                onClick={() => setStep('delivery')}
              >
                Continuar com a entrega
              </Button>
            </>
          ) : (
            <p className="empty-text">
              O Carrinho está vazio, adicione pelo menos um prato para continuar
              com o pedido.
            </p>
          )
        ) : (
          <form onSubmit={handleSubmit}>
            {step === 'delivery' && (
              <>
                <h3>Entrega</h3>
                <>
                  <S.Row marginTop="16px">
                    <S.InputGroup>
                      <label htmlFor="fullName">Quem irá receber</label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={form.values.fullName}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('fullName') ? 'error' : ''
                        }
                      />
                    </S.InputGroup>
                  </S.Row>
                  <S.Row>
                    <S.InputGroup>
                      <label htmlFor="deliveryAddress">Endereço</label>
                      <input
                        id="deliveryAddress"
                        type="text"
                        name="deliveryAddress"
                        value={form.values.deliveryAddress}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('deliveryAddress') ? 'error' : ''
                        }
                      />
                    </S.InputGroup>
                  </S.Row>
                  <S.Row>
                    <S.InputGroup>
                      <label htmlFor="deliveryCity">Cidade</label>
                      <input
                        id="deliveryCity"
                        type="text"
                        name="deliveryCity"
                        value={form.values.deliveryCity}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('deliveryCity') ? 'error' : ''
                        }
                      />
                    </S.InputGroup>
                  </S.Row>
                  <S.Row>
                    <S.InputGroup>
                      <label htmlFor="deliveryZipCode">CEP</label>
                      <IMaskInput
                        id="deliveryZipCode"
                        type="text"
                        name="deliveryZipCode"
                        value={form.values.deliveryZipCode}
                        onAccept={(value) =>
                          form.setFieldValue('deliveryZipCode', value)
                        }
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('deliveryZipCode') ? 'error' : ''
                        }
                        mask="00000-000"
                        unmask={false}
                      />
                    </S.InputGroup>
                    <S.InputGroup>
                      <label htmlFor="deliveryNumber">Número</label>
                      <input
                        id="deliveryNumber"
                        type="text"
                        name="deliveryNumber"
                        value={form.values.deliveryNumber}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('deliveryNumber') ? 'error' : ''
                        }
                      />
                    </S.InputGroup>
                  </S.Row>
                  <S.Row marginBottom="16px">
                    <S.InputGroup>
                      <label htmlFor="deliveryComplement">
                        Complemento (opcional)
                      </label>
                      <input
                        id="deliveryComplement"
                        type="text"
                        name="deliveryComplement"
                        value={form.values.deliveryComplement}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className={
                          checkInputHasError('deliveryComplement')
                            ? 'error'
                            : ''
                        }
                      />
                    </S.InputGroup>
                  </S.Row>
                </>
                <Button
                  type="button"
                  title="Clique aqui para continuar com o pagamento"
                  onClick={goToPayment}
                >
                  Continuar com o pagamento
                </Button>
                <Button
                  type="button"
                  title="Voltar para o carrinho"
                  onClick={() => setStep('cart')}
                >
                  Voltar para o carrinho
                </Button>
              </>
            )}

            {step === 'payment' && (
              <>
                <h3>Pagamento - Valor a pagar {parseToBrl(totalPrice)}</h3>
                <S.Row marginTop="16px">
                  <S.InputGroup>
                    <label htmlFor="cardDisplayName">Nome no Cartão</label>
                    <input
                      type="text"
                      id="cardDisplayName"
                      name="cardDisplayName"
                      value={form.values.cardDisplayName}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('cardDisplayName') ? 'error' : ''
                      }
                    />
                  </S.InputGroup>
                </S.Row>
                <S.Row>
                  <S.InputGroup>
                    <label htmlFor="cardNumber">Número do Cartão</label>
                    <IMaskInput
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={form.values.cardNumber}
                      onAccept={(value) =>
                        form.setFieldValue('cardNumber', value)
                      }
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('cardNumber') ? 'error' : ''
                      }
                      mask="0000 0000 0000 0000"
                      unmask={false}
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="88px">
                    <label htmlFor="cardCode">CVV</label>
                    <IMaskInput
                      type="text"
                      id="cardCode"
                      name="cardCode"
                      value={form.values.cardCode}
                      onAccept={(value) =>
                        form.setFieldValue('cardCode', value)
                      }
                      onBlur={form.handleBlur}
                      className={checkInputHasError('cardCode') ? 'error' : ''}
                      mask="000"
                      unmask={false}
                    />
                  </S.InputGroup>
                </S.Row>
                <S.Row marginBottom="16px">
                  <S.InputGroup>
                    <label htmlFor="expiresMonth">Mês de vencimento</label>
                    <IMaskInput
                      type="text"
                      id="expiresMonth"
                      name="expiresMonth"
                      value={form.values.expiresMonth}
                      onAccept={(value) =>
                        form.setFieldValue('expiresMonth', value)
                      }
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('expiresMonth') ? 'error' : ''
                      }
                      mask="00/00"
                      unmask={false}
                    />
                  </S.InputGroup>
                  <S.InputGroup>
                    <label htmlFor="expiresYear">Ano de vencimento</label>
                    <IMaskInput
                      type="text"
                      id="expiresYear"
                      name="expiresYear"
                      value={form.values.expiresYear}
                      onAccept={(value) =>
                        form.setFieldValue('expiresYear', value)
                      }
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('expiresYear') ? 'error' : ''
                      }
                      mask="0000"
                      unmask={false}
                    />
                  </S.InputGroup>
                </S.Row>
                <Button
                  type="submit"
                  title="Clique aqui para finalizar o pagamento"
                >
                  {isLoading
                    ? 'Finalizando pagamento...'
                    : 'Finalizar pagamento'}
                </Button>
                <Button
                  type="button"
                  title="Voltar para a edição de endereço"
                  onClick={() => setStep('delivery')}
                >
                  Voltar para a edição de endereço
                </Button>
              </>
            )}
          </form>
        )}
      </S.Sidebar>
    </S.CartContainer>
  )
}

export default Cart
