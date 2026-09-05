import styled from 'styled-components'

export const Navbar = styled.nav`
  padding: 12px 24px;
  background-color: ${props => (props.isDark ? '#212121' : '#ffffff')};
`
export const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const HeaderLogo = styled.img`
  width: 120px;
`
export const DesktopMenu = styled.div`
  display: none;
  @media screen and (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 16px;
  }
`
export const MobileMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  @media screen and (min-width: 768px) {
    display: none;
  }
`
export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  font-size: 26px;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`
export const ProfileImg = styled.img`
  width: 32px;
`
export const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid ${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  color: ${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  padding: 6px 16px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
`
export const PopupContainer = styled.div`
  background-color: ${props => (props.isDark ? '#212121' : '#ffffff')};
  padding: 24px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const PopupText = styled.p`
  color: ${props => (props.isDark ? '#ffffff' : '#00306e')};
  font-size: 16px;
`
export const PopupButtonsContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
`
export const CancelButton = styled.button`
  background: transparent;
  border: 1px solid #7e858e;
  color: #7e858e;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
`
export const ConfirmButton = styled.button``
