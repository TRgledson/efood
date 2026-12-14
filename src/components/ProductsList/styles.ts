import styled from 'styled-components'

import type { Props } from '.'
import { breakpoints, cores } from '../../styles'
import { Card } from '../Product/styles'

export const Container = styled.section<
  Omit<Props, 'title' | 'options' | '$grid' | 'isLoading'>
>`
  padding: 32px 0;

  ${Card} {
    background-color: ${(props) =>
      props.background === 'white' ? cores.branco : cores.laranja};
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: 8px 0;
  }

  @media (max-width: ${breakpoints.tablet}) {
    padding: 24px 0;
  }
`

export const List = styled.ul<
  Omit<Props, 'isLoading' | 'title' | 'options' | 'background'>
>`
  display: grid;
  grid-template-columns: ${(props) =>
    props.$grid === 'home' ? '1fr 1fr' : '1fr 1fr 1fr'};
  column-gap: ${(props) => (props.$grid === 'home' ? '80px' : '32px')};
  margin-top: ${(props) => (props.$grid === 'home' ? '80px' : '56px')};

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
    margin-top: 8px;
  }
`

export const Title = styled.h2`
  font-size: 18px;
  font-weight: bold;
`
