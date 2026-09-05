import styled from 'styled-components'

export const HomeRouteContainer = styled.div`
  display: flex;
`
export const HomeContent = styled.div`
  flex-grow: 1;
  min-height: calc(100vh - 60px);
  background-color: ${p => (p.isDark ? '#181818' : '#f9f9f9')};
`
export const BannerContainer = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 24px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
`
export const BannerLeft = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`
export const BannerLogo = styled.img`
  width: 140px;
`
export const BannerText = styled.p`
  font-size: 18px;
  color: #231f20;
  max-width: 300px;
`
export const BannerButton = styled.button`
  background: transparent;
  border: 1px solid #231f20;
  color: #231f20;
  padding: 10px 16px;
  font-weight: bold;
  cursor: pointer;
`
export const BannerCloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  align-self: flex-start;
  color: #231f20;
`
export const SearchContainer = styled.div`
  display: flex;
  margin: 16px;
  max-width: 500px;
`
export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 8px 16px;
  font-size: 14px;
  outline: none;
  border: 1px solid ${p => (p.isDark ? '#424242' : '#cccccc')};
  background-color: transparent;
  color: ${p => (p.isDark ? '#ffffff' : '#1e293b')};
`
export const SearchButton = styled.button`
  width: 72px;
  border: 1px solid ${p => (p.isDark ? '#424242' : '#cccccc')};
  border-left: none;
  background-color: ${p => (p.isDark ? '#313131' : '#f4f4f4')};
  color: ${p => (p.isDark ? '#7e858e' : '#616e7c')};
  cursor: pointer;
`
export const VideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px;
  margin: 0;
`
