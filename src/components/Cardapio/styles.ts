import styled from 'styled-components'
import { cores, breakpoints } from '../../styles'
import { ButtonContainer } from '../Button/styles'

export const Card = styled.div`
  background-color: ${cores.laranja};
  margin-bottom: 32px;
  padding: 8px;
  color: ${cores.amareloClaro};
  display: flex;
  flex-direction: column;

  ${ButtonContainer} {
    margin-top: auto;
  }
`

export const ImageCard = styled.img`
  height: 167px;
  width: 100%;
  object-fit: cover;
`

export const Titulo = styled.h3`
  margin-top: 8px;
  font-weight: 900;
  font-size: 16px;
`

export const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  display: block;
  font-weight: 400;
  margin-top: 8px;
  margin-bottom: 8px;
`

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  display: none;
  align-items: center;
  justify-content: center;

  &.visible {
    display: flex;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
  }

  ${Card} {
    max-width: 960px;
    position: relative;
    z-index: 1;
    padding: 8px 8px 32px 32px;

    div {
      display: flex;

      div {
        display: block;
        padding-left: 24px;
        padding-right: 24px;
      }
    }

    @media (max-width: ${breakpoints.mobile}) {
      max-width: 90%;
      padding: 8px 24px 32px 24px;

      div {
        display: block;
        padding: 0;

        div {
          padding-left: 0;
          padding-right: 0;
        }
      }
    }
  }

  header {
    display: flex;
    justify-content: end;
    margin-bottom: 8px;
  }

  .close {
    cursor: pointer;
    height: 16px;
    width: 16px;
  }

  ${ButtonContainer} {
    width: 218px;
    margin-top: 16px;
  }

  ${Titulo} {
    margin-top: 0;
    @media (max-width: ${breakpoints.mobile}) {
      margin-top: 16px;
    }
  }

  ${ButtonContainer} {
    margin-top: 16px;
  }

  ${Descricao} {
    margin-top: 16px;
  }

  img {
    width: 280px;
    height: 280px;

    @media (max-width: ${breakpoints.mobile}) {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
`
