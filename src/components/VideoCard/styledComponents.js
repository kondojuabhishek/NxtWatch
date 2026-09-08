import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const VideoCardItem = styled.li`
  width: 100%;
  @media screen and (min-width: 768px) {
    width: ${p => (p.layout === 'horizontal' ? '100%' : '280px')};
    margin-bottom: 10px;
  }
`
export const CardLink = styled(Link)`
  text-decoration: none;
  display: flex;
  flex-direction: ${p => (p.layout === 'horizontal' ? 'row' : 'column')};
  gap: ${p => (p.layout === 'horizontal' ? '16px' : '8px')};
`
export const Thumbnail = styled.img`
  width: ${p => (p.layout === 'horizontal' ? '280px' : '100%')};
  flex-shrink: 0;
`
export const CardBottom = styled.div`
  display: flex;
  flex-direction: ${p => (p.layout === 'horizontal' ? 'row' : 'column')};
  gap: ${p => (p.layout === 'horizontal' ? '16px' : '12px')};
  padding: ${p => (p.layout === 'horizontal' ? '12px' : '12px 8px')};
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
