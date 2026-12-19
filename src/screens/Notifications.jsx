import { Link, useNavigate } from 'react-router-dom'
import { appNotifications } from '../notifications.js'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import appIcon from '../assets/lock/purple-turtle-app.jpg'
import './Notifications.css'

/* In-app notifications list (opened from the bell). No Figma frame; built in the app's style. */
export default function Notifications() {
  const navigate = useNavigate()
  const { monthlyPlan } = usePot()

  return (
    <FlowScreen>
      <div className="notifs">
        <p className="notifs__eyebrow">PURPLE TURTLE</p>
        <h1 className="notifs__title">Notifications</h1>

        <ul className="notifs__list">
          {appNotifications.map((n) => (
            <li key={n.id}>
              <Link to={n.to} className="notif">
                <img className="notif__icon" src={appIcon} alt="" width="38" height="38" />
                <span className="notif__content">
                  <span className="notif__top">
                    <span className="notif__title">{n.title.replace('{amount}', euro(monthlyPlan))}</span>
                    <span className="notif__time">{n.time}</span>
                  </span>
                  <span className="notif__body">{n.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/lock-screen" className="notifs__preview">
          Preview how these arrive on the lock screen
        </Link>

        <button type="button" className="btn btn--secondary notifs__back" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </FlowScreen>
  )
}
