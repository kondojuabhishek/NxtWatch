import styled from 'styled-components'

export const DetailsContainer = styled.div`
  display: flex;
`
export const DetailsContent = styled.div`
  flex-grow: 1;
  min-height: calc(100vh - 60px);
  padding: 24px;
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const PlayerWrapper = styled.div`
  width: 100%;
`
export const DetailsTitle = styled.p`
  font-size: 16px;
  color: ${p => (p.isDark ? '#f1f1f1' : '#1e293b')};
`
export const StatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
`
export const ViewsText = styled.p`
  font-size: 14px;
  color: ${p => (p.isDark ? '#94a3b8' : '#616e7c')};
`
export const ActionsContainer = styled.div`
  display: flex;
  gap: 16px;
`
export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: ${p => {
    if (p.isActive) return '#2563eb'
    return p.isDark ? '#94a3b8' : '#64748b'
  }};
`
export const Divider = styled.hr`
  border: 1px solid ${p => (p.isDark ? '#424242' : '#cccccc')};
`
export const ChannelRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`
export const ChannelContent = styled.div`
  display: flex;
  gap: 16px;
`
export const ChannelImg = styled.img`
  width: 48px;
  height: 48px;
`
export const ChannelName = styled.p`
  font-size: 14px;
  margin: 0 0 6px;
  color: ${p => (p.isDark ? '#f1f1f1' : '#1e293b')};
`
export const SubscriberCount = styled.p`
  font-size: 13px;
  margin: 0;
  color: ${p => (p.isDark ? '#94a3b8' : '#616e7c')};
`
export const Description = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${p => (p.isDark ? '#f1f1f1' : '#475569')};
`
export const DesktopDescription = styled(Description)`
  display: none;

  @media screen and (min-width: 768px) {
    display: block;
  }
`

export const MobileDescription = styled(Description)`
  display: block;

  @media screen and (min-width: 768px) {
    display: none;
    font-weight: 500px;
  }
`
