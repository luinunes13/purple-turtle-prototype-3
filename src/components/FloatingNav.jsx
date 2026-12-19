import { NavLink, useLocation } from 'react-router-dom'
import homeActive from '../assets/icons/home.svg'
import homeInactive from '../assets/icons/home-inactive.svg'
import earnIcon from '../assets/icons/earn.svg'
import profileIcon from '../assets/icons/profile-nav.svg'
import './FloatingNav.css'

const items = [
  { to: '/', label: 'Home', icon: homeInactive, activeIcon: homeActive, w: 20, h: 22 },
  { to: '/earn', label: 'Earn', icon: earnIcon, w: 34.4672, h: 19.5 },
  { to: '/profile', label: 'Profile', icon: profileIcon, w: 16.0463, h: 21.116 },
]

/* Floating three-tab bar (Footer in the Figma file: 266 × 63, 20px above the bottom). */
export default function FloatingNav() {
  const { pathname } = useLocation()
  // Screens opened from Home (e.g. 3a) keep the Home tab selected, as in Figma.
  const isTabActive = (to) => (to === '/' ? !['/earn', '/profile'].includes(pathname) : pathname === to)

  return (
    <nav className="floating-nav" aria-label="Main">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={() => `floating-nav__item${isTabActive(item.to) ? ' is-active' : ''}`}
        >
          <span className="floating-nav__icon">
            <img
              src={isTabActive(item.to) && item.activeIcon ? item.activeIcon : item.icon}
              alt=""
              width={item.w}
              height={item.h}
            />
          </span>
          <span className="floating-nav__label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
