import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const VideoCardItem = styled.li`
  width: 100%;
  @media screen and (min-width: 768px) {
    width: 280px;
  }
`
export const CardLink = styled(Link)`
  text-decoration: none;
`
export const Thumbnail = styled.img`
  width: 100%;
`
export const CardBottom = styled.div`
  display: flex;
  gap: 12px;
  padding: 12px 8px;
`
export const ChannelLogo = styled.img`
  width: 36px;
  height: 36px;
`
export const VideoTitle = styled.p`
  font-size: 14px;
  margin: 0 0 8px;
  color: ${p => (p.isDark ? '#f1f1f1' : '#1e293b')};
`
export const VideoMetaText = styled.p`
  font-size: 13px;
  margin: 0;
  color: ${p => (p.isDark ? '#94a3b8' : '#616e7c')};
`
