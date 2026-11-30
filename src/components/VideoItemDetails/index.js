import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'
import Loader from 'react-loader-spinner'
import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import {
  PlayerWrapper,
  DetailsContainer,
  DetailsTitle,
  StatsRow,
  ViewsText,
  ActionsContainer,
  ActionButton,
  Divider,
  ChannelRow,
  ChannelContent,
  ChannelImg,
  ChannelName,
  SubscriberCount,
  DesktopDescription,
  MobileDescription,
  DetailsContent,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok === true) {
      const data = await response.json()

      const videoDetails = data.video_details
      const formattedData = {
        id: videoDetails.id,
        title: videoDetails.title,
        videoUrl: videoDetails.video_url,
        thumbnailUrl: videoDetails.thumbnail_url,
        viewCount: videoDetails.view_count,
        publishedAt: videoDetails.published_at,
        description: videoDetails.description,
        channel: {
          name: videoDetails.channel.name,
          profileImageUrl: videoDetails.channel.profile_image_url,
          subscriberCount: videoDetails.channel.subscriber_count,
        },
      }

      this.setState({
        videoDetails: formattedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  onClickLike = () => {
    const {addLikedVideo, removeLikedVideo, likedVideosList} = this.context
    const {videoDetails} = this.state
    const {id} = videoDetails

    if (likedVideosList.includes(id)) {
      removeLikedVideo(id)
    } else {
      addLikedVideo(id)
    }
  }

  onClickDislike = () => {
    const {addDislikedVideo, removeDislikedVideo, dislikedVideosList} =
      this.context
    const {videoDetails} = this.state
    const {id} = videoDetails

    if (dislikedVideosList.includes(id)) {
      removeDislikedVideo(id)
    } else {
      addDislikedVideo(id)
    }
  }

  onClickRetry = () => {
    this.getVideoDetails()
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const failureImg = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <div>
            <img src={failureImg} alt="failure view" />
            <h1>Oops! Something Went Wrong</h1>
            <p>
              We are having some trouble to complete your request. Please try
              again.
            </p>
            <button type="button" onClick={this.onClickRetry}>
              Retry
            </button>
          </div>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  renderSuccessView = () => (
    <NxtWatchContext.Consumer>
      {value => {
        const {
          savedVideosList,
          addVideo,
          removeVideo,
          isDarkTheme,
          likedVideosList,
          dislikedVideosList,
        } = value
        const {videoDetails} = this.state
        const isLiked = likedVideosList.includes(videoDetails.id)
        const isDisliked = dislikedVideosList.includes(videoDetails.id)
        const {
          title,
          videoUrl,
          viewCount,
          publishedAt,
          description,
          channel: {name, profileImageUrl, subscriberCount},
        } = videoDetails

        const isSaved = savedVideosList.some(
          video => video.id === videoDetails.id,
        )

        const onClickSave = () => {
          if (isSaved) {
            removeVideo(videoDetails.id)
          } else {
            addVideo(videoDetails)
          }
        }

        const saveButtonText = isSaved ? 'Saved' : 'Save'

        return (
          <PlayerWrapper>
            <ReactPlayer url={videoUrl} controls width="100%" />
            <DetailsTitle isDark={isDarkTheme}>{title}</DetailsTitle>
            <StatsRow>
              <ViewsText isDark={isDarkTheme}>
                {viewCount} views . {formatDistanceToNow(new Date(publishedAt))}{' '}
                ago
              </ViewsText>
              <ActionsContainer>
                <ActionButton
                  type="button"
                  onClick={this.onClickLike}
                  isDark={isDarkTheme}
                  isActive={isLiked}
                >
                  <AiOutlineLike /> Like
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={this.onClickDislike}
                  isDark={isDarkTheme}
                  isActive={isDisliked}
                >
                  <AiOutlineDislike /> Dislike
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={onClickSave}
                  isDark={isDarkTheme}
                  isActive={isSaved}
                >
                  <MdPlaylistAdd /> {saveButtonText}
                </ActionButton>
              </ActionsContainer>
            </StatsRow>
            <Divider isDark={isDarkTheme} />
            <ChannelRow>
              <ChannelContent>
                <ChannelImg src={profileImageUrl} alt="channel logo" />
                <div>
                  <ChannelName isDark={isDarkTheme}>{name}</ChannelName>
                  <SubscriberCount isDark={isDarkTheme}>
                    {subscriberCount} subscribers
                  </SubscriberCount>
                  <DesktopDescription isDark={isDarkTheme}>
                    {description}
                  </DesktopDescription>
                </div>
              </ChannelContent>
              <MobileDescription isDark={isDarkTheme}>
                {description}
              </MobileDescription>
            </ChannelRow>
          </PlayerWrapper>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  renderVideoDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <>
              <Header />
              <DetailsContainer data-testid="videoItemDetails">
                <Sidebar />
                <DetailsContent isDark={isDarkTheme}>
                  {this.renderVideoDetails()}
                </DetailsContent>
              </DetailsContainer>
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

VideoItemDetails.contextType = NxtWatchContext

export default VideoItemDetails
