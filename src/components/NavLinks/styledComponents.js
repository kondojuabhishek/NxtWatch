import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const NavList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin-top: 15;
`
export const NavItem = styled.li`
  background-color: ${p => {
    if (p.isActive) return p.isDark ? '#424242' : '#f1f1f1'
    return 'transparent'
  }};
`
export const RouteLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 24px;
  text-decoration: none;
`
export const NavIconWrapper = styled.span`
  display: flex;
  font-size: 18px;
  color: ${p => {
    if (p.isActive) return '#ff0000'
    return p.isDark ? '#909090' : '#606060'
  }};
`
export const NavItemText = styled.p`
  font-size: 14px;
  margin: 0;
  font-weight: ${p => (p.isActive ? 'bold' : '400')};
  color: ${p => (p.isDark ? '#ffffff' : '#231f20')};
`
