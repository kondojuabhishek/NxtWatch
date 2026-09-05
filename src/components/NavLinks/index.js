import {withRouter} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import {
  NavList,
  NavItem,
  RouteLink,
  NavIconWrapper,
  NavItemText,
} from './styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

const NavLinks = props => {
  const {location} = props
  const currentPath = location.pathname

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const navItems = [
          {path: '/', icon: <AiFillHome />, label: 'Home'},
          {path: '/trending', icon: <HiFire />, label: 'Trending'},
          {path: '/gaming', icon: <SiYoutubegaming />, label: 'Gaming'},
          {
            path: '/saved-videos',
            icon: <MdPlaylistAdd />,
            label: 'Saved Videos',
          },
        ]

        return (
          <NavList>
            {navItems.map(item => {
              const isActive = currentPath === item.path

              return (
                <NavItem
                  key={item.path}
                  isActive={isActive}
                  isDark={isDarkTheme}
                >
                  <RouteLink to={item.path}>
                    <NavIconWrapper isActive={isActive} isDark={isDarkTheme}>
                      {item.icon}
                    </NavIconWrapper>
                    <NavItemText isActive={isActive} isDark={isDarkTheme}>
                      {item.label}
                    </NavItemText>
                  </RouteLink>
                </NavItem>
              )
            })}
          </NavList>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(NavLinks)
