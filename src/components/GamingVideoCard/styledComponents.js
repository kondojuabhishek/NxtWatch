// GamingVideoCard/styledComponents.js
import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const GamingCardItem = styled.li`
  width: 45%;
  @media screen and (min-width: 768px) {
    width: 200px;
  }
`
export const GamingCardLink = styled(Link)`
  text-decoration: none;
`
export const GamingThumbnail = styled.img`
  width: 100%;
  border-radius: 8px;
`
export const GamingTitle = styled.p`
  font-size: 14px;
  font-weight: 500;
  margin: 8px 0 4px;
  color: ${p => (p.isDark ? '#f1f1f1' : '#1e293b')};
`
export const GamingMeta = styled.p`
  font-size: 13px;
  margin: 0;
  color: ${p => (p.isDark ? '#94a3b8' : '#616e7c')};
`
