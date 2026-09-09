import NxtWatchContext from '../../context/NxtWatchContext'
import {
  GamingCardItem,
  GamingCardLink,
  GamingThumbnail,
  GamingTitle,
  GamingMeta,
} from './styledComponents'

const GamingVideoCard = props => {
  const {videoDetails} = props
  const {id, title, thumbnailUrl, viewCount} = videoDetails

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <GamingCardItem>
            <GamingCardLink to={`/videos/${id}`}>
              <GamingThumbnail src={thumbnailUrl} alt="video thumbnail" />
              <div>
                <GamingTitle isDark={isDarkTheme}>{title}</GamingTitle>
                <GamingMeta>{viewCount} Watching Worldwide</GamingMeta>
              </div>
            </GamingCardLink>
          </GamingCardItem>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default GamingVideoCard
