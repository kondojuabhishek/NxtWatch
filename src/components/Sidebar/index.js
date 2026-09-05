import NavLinks from '../NavLinks'
import {
  SidebarContainer,
  ContactSection,
  ContactHeading,
  SocialLogosContainer,
  SocialLogo,
  ContactNote,
} from './styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

const Sidebar = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      return (
        <SidebarContainer isDark={isDarkTheme}>
          <NavLinks />
          <ContactSection>
            <ContactHeading isDark={isDarkTheme}>CONTACT US</ContactHeading>
            <SocialLogosContainer className="logos-container">
              <SocialLogo
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SocialLogo
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SocialLogo
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </SocialLogosContainer>
            <ContactNote isDark={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </ContactNote>
          </ContactSection>
        </SidebarContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default Sidebar
