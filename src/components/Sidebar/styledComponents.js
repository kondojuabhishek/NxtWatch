import styled from 'styled-components'

export const SidebarContainer = styled.div`
  display: none;
  @media screen and (min-width: 768px) {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 220px;
    flex-shrink: 0;
    min-height: calc(100vh - 60px);
    background-color: ${p => (p.isDark ? '#212121' : '#ffffff')};
  }
`
export const ContactSection = styled.div`
  padding: 24px;
`
export const ContactHeading = styled.p`
  font-size: 16px;
  font-weight: bold;
  color: ${p => (p.isDark ? '#ffffff' : '#231f20')};
`
export const SocialLogosContainer = styled.div`
  display: flex;
  gap: 12px;
  margin: 16px 0;
`
export const SocialLogo = styled.img`
  width: 30px;
`
export const ContactNote = styled.p`
  font-size: 14px;
  font-weight: 500;
  color: ${p => (p.isDark ? '#ffffff' : '#231f20')};
`
