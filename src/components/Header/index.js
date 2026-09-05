import Popup from 'reactjs-popup'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsBrightnessHigh} from 'react-icons/bs'
import {FaMoon} from 'react-icons/fa'
import {GiHamburgerMenu} from 'react-icons/gi'
import {FiLogOut} from 'react-icons/fi'
import {
  Navbar,
  NavContent,
  HeaderLogo,
  DesktopMenu,
  MobileMenu,
  IconButton,
  ProfileImg,
  LogoutButton,
  PopupContainer,
  PopupText,
  PopupButtonsContainer,
  CancelButton,
  ConfirmButton,
} from './styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import NavLinks from '../NavLinks'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme, toggleTheme} = value

        return (
          <Navbar isDark={isDarkTheme}>
            <NavContent>
              <Link to="/">
                <HeaderLogo
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
              </Link>
              {/* Displayed in the website version */}
              <DesktopMenu>
                <IconButton
                  type="button"
                  data-testid="theme"
                  isDark={isDarkTheme}
                  onClick={toggleTheme}
                >
                  {isDarkTheme ? <BsBrightnessHigh /> : <FaMoon />}
                </IconButton>
                <ProfileImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <Popup
                  modal
                  overlayStyle={{backgroundColor: 'rgba(0, 0, 0, 0.7)'}}
                  contentStyle={{
                    background: 'none',
                    border: 'none',
                    width: 'auto',
                    padding: 0,
                  }}
                  trigger={
                    <LogoutButton type="button" isDark={isDarkTheme}>
                      Logout
                    </LogoutButton>
                  }
                >
                  {close => (
                    <PopupContainer isDark={isDarkTheme}>
                      <PopupText isDark={isDarkTheme}>
                        Are you sure you want to logout?
                      </PopupText>
                      <PopupButtonsContainer>
                        <CancelButton type="button" onClick={() => close()}>
                          Close
                        </CancelButton>
                        <ConfirmButton type="button" onClick={onClickLogout}>
                          Confirm
                        </ConfirmButton>
                      </PopupButtonsContainer>
                    </PopupContainer>
                  )}
                </Popup>
              </DesktopMenu>
              {/* Displayed only in tht mobile version */}
              <MobileMenu>
                <IconButton
                  type="button"
                  onClick={toggleTheme}
                  isDark={isDarkTheme}
                >
                  {isDarkTheme ? <BsBrightnessHigh /> : <FaMoon />}
                </IconButton>
                <Popup
                  modal
                  trigger={
                    <IconButton type="button" isDark={isDarkTheme}>
                      <GiHamburgerMenu />
                    </IconButton>
                  }
                >
                  <NavLinks />
                </Popup>
                <Popup
                  modal
                  overlayStyle={{backgroundColor: 'rgba(0, 0, 0, 0.7)'}}
                  contentStyle={{
                    background: 'none',
                    border: 'none',
                    width: 'auto',
                    padding: 0,
                  }}
                  trigger={
                    <IconButton type="button" isDark={isDarkTheme}>
                      <FiLogOut />
                    </IconButton>
                  }
                >
                  {close => (
                    <div>
                      <p>Are you sure you want to logout?</p>
                      <div>
                        <button type="button" onClick={() => close()}>
                          Close
                        </button>
                        <button type="button" onClick={onClickLogout}>
                          Confirm
                        </button>
                      </div>
                    </div>
                  )}
                </Popup>
              </MobileMenu>
            </NavContent>
          </Navbar>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(Header)
