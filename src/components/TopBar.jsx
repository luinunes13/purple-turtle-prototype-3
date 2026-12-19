import { Link } from 'react-router-dom'
import profileIcon from '../assets/icons/profile-header.svg'
import helpIcon from '../assets/icons/help.svg'
import bellIcon from '../assets/icons/bell.svg'
import './TopBar.css'

/* Fixed dark bar with profile, help and notifications (the phone draws its own status bar). */
export default function TopBar() {
  return (
    <header className="top-bar">
      <Link to="/profile" className="top-bar__icon" aria-label="Profile">
        <img src={profileIcon} alt="" width="17.497" height="22.5967" />
      </Link>
      <div className="top-bar__right">
        <Link to="/faq" className="top-bar__icon top-bar__icon--help" aria-label="Help and FAQ">
          <img src={helpIcon} alt="" width="21.5" height="21.5" />
        </Link>
        <Link to="/notifications" className="top-bar__icon" aria-label="Notifications">
          <img src={bellIcon} alt="" width="22" height="24" />
        </Link>
      </div>
    </header>
  )
}
