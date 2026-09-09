// GamingVideoCard/styledComponents.js
import styled from 'styled-components'

export const GamingContainer = styled.div`
  display: flex;
`
export const GamingContent = styled.div`
  flex-grow: 1;
  min-height: calc(100vh - 60px);
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const RouteBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  background-color: ${p => (p.isDark ? '#181818' : '#f1f1f1')};
`
export const BannerIconCircle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  font-size: 28px;
  color: #ff0000;
  background-color: ${p => (p.isDark ? '#000000' : '#e2e8f0')};
`
export const RouteBannerHeading = styled.h1`
  font-size: 24px;
  color: ${p => (p.isDark ? '#ffffff' : '#231f20')};
`
export const GamingVideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 5%;
  margin: 0;
`
