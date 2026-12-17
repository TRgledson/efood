import { styled } from 'styled-components'
import type { Props } from '.'
import { breakpoints } from '../../styles'

export const HeaderBar = styled.header<Props>`
  height: ${(props) => (props.$variant === 'flex' ? '186px' : '384px')};
  margin-bottom: ${(props) => (props.$variant === 'flex' ? 'auto' : '80px')};
  text-align: center;
  background-repeat: no-repeat;
  background-size: cover;

  img {
    margin-top: ${(props) => (props.$variant === 'flex' ? 'auto' : '64px')};
    justify-self: center;

    @media (max-width: ${breakpoints.tablet}) {
      margin-top: 64px;
    }
  }

  .container {
    display: ${(props) => (props.$variant === 'flex' ? 'grid' : 'block')};
    grid-template-columns: ${(props) => (props.$variant === 'flex' ? '1fr auto 1fr' : 'none')};
    align-items: center;
    @media (max-width: ${breakpoints.mobile}) {
      display: ${(props) => (props.$variant === 'flex' ? 'flex' : 'block')};
      justify-content: space-between;
      align-items: center;
    }
  }

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 0px;
  }
`

export const Titulo = styled.h1<Props>`
  font-size: ${(props) => (props.$variant === 'flex' ? '18px' : '36px')};
  font-weight: 900;
  margin-bottom: ${(props) => (props.$variant === 'flex' ? '80px' : '40px')};
  margin-top: ${(props) => (props.$variant === 'flex' ? '80px' : '136px')};

  a {
    color: inherit;
    text-decoration: none;
    font: inherit;
    cursor: pointer;
  }

  ${(props) =>
    props.$variant === 'flex' &&
    `
    &:first-child {
      justify-self: start;
      text-align: left;
    }
    &:last-child {
      justify-self: end;
      text-align: right;
    }
  `}

  @media (max-width: ${breakpoints.tablet}) {
    padding: ${(props) => (props.$variant === 'flex' ? '0' : '8px')};
    margin: ${(props) => (props.$variant === 'flex' ? '72px 8px auto 8px' : '32px auto 32px auto')};
    font-size: ${(props) => (props.$variant === 'flex' ? '24px' : '32px')};
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: ${(props) => (props.$variant === 'flex' ? '0' : '8px')};
    margin: ${(props) => (props.$variant === 'flex' ? 'auto 8px 16px 8px' : '32px auto 32px auto')};
    font-size: ${(props) => (props.$variant === 'flex' ? '16px' : '32px')};

    .NoneFlex {
      display: none;
    }
  }
`
