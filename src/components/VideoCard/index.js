import {formatDistanceToNow} from 'date-fns'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  VideoCardItem,
  CardLink,
  Thumbnail,
  CardBottom,
  ChannelLogo,
  VideoTitle,
  VideoMetaText,
} from './styledComponents'

const VideoCard = props => {
  const {videoDetails} = props
  const {
    id,
    title,
    thumbnailUrl,
    viewCount,
    publishedAt,
    channel: {name, profileImageUrl},
  } = videoDetails

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const publishedTime = formatDistanceToNow(new Date(publishedAt))

        return (
          <VideoCardItem>
            <CardLink to={`/videos/${id}`}>
              <Thumbnail src={thumbnailUrl} alt="video thumbnail" />
              <CardBottom>
                <ChannelLogo src={profileImageUrl} alt="channel logo" />
                <div>
                  <VideoTitle isDark={isDarkTheme}>{title}</VideoTitle>
                  <div>
                    <VideoMetaText isDark={isDarkTheme}>{name}</VideoMetaText>
                    <VideoMetaText
                      isDark={isDarkTheme}
                    >{`${viewCount} views . ${publishedTime} ago`}</VideoMetaText>
                  </div>
                </div>
              </CardBottom>
            </CardLink>
          </VideoCardItem>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default VideoCard
