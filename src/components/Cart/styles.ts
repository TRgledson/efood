import { styled } from 'styled-components'
import { breakpoints, cores } from '../../styles'
import { ButtonContainer } from '../Button/styles'

import lixeiro from '../../assets/images/lixeiro.png'

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.73);
`

export const CartContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: flex-end;
  z-index: 1;

  &.is-open {
    display: flex;
  }
`

export const Sidebar = styled.aside`
  background-color: ${cores.laranja};
  z-index: 1;
  padding: 32px 8px 0 8px;
  max-width: 360px;
  width: 100%;

  @media (max-width: ${breakpoints.mobile}) {
    width: 70%;
  }

  ${ButtonContainer} {
    max-width: 100%;
    width: 100%;
  }

  .empty-text {
    font-size: 14px;
    line-height: 22px;
    color: ${cores.amareloClaro};
    text-align: center;
  }
`

export const Prices = styled.p`
  font-weight: 700;
  font-size: 14px;
  color: ${cores.amareloClaro};
  margin-top: 24px;
  margin-bottom: 16px;
`

export const CartItem = styled.li`
  display: flex;
  background-color: ${cores.amareloClaro};
  padding: 8px 0;
  position: relative;
  margin-bottom: 16px;

  img {
    height: 80px;
    width: 80px;
    object-fit: cover;
    margin: 0px 8px 8px 8px;
  }

  h3 {
    color: ${cores.laranja};
    font-weight: 900;
    font-size: 18px;
    margin-bottom: 16px;
  }

  span {
    display: block;
    color: ${cores.laranja};
    font-weight: 400;
    font-size: 14px;
  }

  button {
    background-image: url(${lixeiro});
    width: 16px;
    height: 16px;
    border: none;
    background-color: transparent;
    background-size: contain;
    position: absolute;
    bottom: 8px;
    right: 8px;
    cursor: pointer;
  }
`
