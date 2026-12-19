import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import appIcon from '../assets/lock/purple-turtle-app.jpg'
import hourglassIcon from '../assets/lock/hourglass.svg'
import personIcon from '../assets/lock/person.svg'
import gmailIcon from '../assets/lock/gmail.svg'
import closeIcon from '../assets/lock/close.svg'
import flashlightIcon from '../assets/lock/flashlight.svg'
import cameraIcon from '../assets/lock/camera.svg'
import '../components/AppFrame.css'
import './LockScreen.css'

/* 6c_Monthly scenario_Notification Banner_ : iPhone lock screen, start of the monthly flow.
   Tapping the Purple Turtle notification opens 6a (Monthly scenario). */
export default function LockScreen() {
  const navigate = useNavigate()
  const { monthlyPlan } = usePot()
  const [cleared, setCleared] = useState(false)
  const swipeStart = useRef(null)

  /* Like a real iPhone: swipe up from the bottom (or tap the bar) to open the app. */
  const openApp = () => navigate('/')
  const onPointerDown = (e) => {
    swipeStart.current = e.clientY
    // The finger usually lifts above the bottom area, so listen on the window.
    const onUp = (up) => {
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      if (swipeStart.current !== null && swipeStart.current - up.clientY > 40) openApp()
      swipeStart.current = null
    }
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  return (
    <div className="app-shell app-shell--bare">
      <div className="lock">
        <div className="lock__content">
          <div className="lock__clock">
            <p className="lock__date">Sun 8 Nov</p>
            <p className="lock__time">12:00</p>
          </div>

          <div className="lock__header">
            <h1 className="lock__heading">Notification Center</h1>
            {!cleared && (
              <button type="button" className="lock__clear" aria-label="Clear all notifications" onClick={() => setCleared(true)}>
                <img src={closeIcon} alt="" width="16" height="16" />
              </button>
            )}
          </div>

          {cleared ? (
            <p className="lock__empty">No older notifications</p>
          ) : (
            <ul className="lock__list">
              <li className="lock-card">
                <span className="lock-card__icon lock-card__icon--light">
                  <img src={hourglassIcon} alt="" width="18" height="18" />
                </span>
                <div className="lock-card__content">
                  <div className="lock-card__top">
                    <span className="lock-card__app">Weekly Report Available</span>
                    <span className="lock-card__time">2h ago</span>
                  </div>
                  <p className="lock-card__body">Your weekly summary is ready. Tap to see the details.</p>
                </div>
              </li>

              <li>
                <button type="button" className="lock-card lock-card--tappable" onClick={() => navigate('/monthly')}>
                  <img className="lock-card__icon" src={appIcon} alt="" width="38" height="38" />
                  <span className="lock-card__content">
                    <span className="lock-card__top">
                      <span className="lock-card__app lock-card__app--bold">Purple Turtle</span>
                      <span className="lock-card__time">Yesterday, 14:09</span>
                    </span>
                    <span className="lock-card__headline">Time to add {euro(monthlyPlan)} to your Turtle Pot.</span>
                    <span className="lock-card__body lock-card__body--loose">
                      Don&apos;t forget to transfer it in your own banking app too.
                    </span>
                  </span>
                </button>
              </li>

              <li className="lock-card lock-card--message">
                <span className="lock-card__avatar">
                  <img src={personIcon} alt="" width="26" height="28" />
                </span>
                <span className="lock-card__badge" aria-label="1 message">1</span>
                <div className="lock-card__content">
                  <div className="lock-card__top">
                    <span className="lock-card__app">Luisa Nunes</span>
                    <span className="lock-card__time">2h</span>
                  </div>
                  <p className="lock-card__body">
                    Hey, How are you keeping?
                    <br />
                    Are ye all set for Christmas?
                    <br />
                    Hope you and the family are keeping well! :)
                  </p>
                </div>
              </li>

              <li className="lock-stack">
                <span className="lock-stack__layer lock-stack__layer--2" />
                <span className="lock-stack__layer lock-stack__layer--1" />
                <div className="lock-card">
                  <span className="lock-card__icon lock-card__icon--light">
                    <img src={gmailIcon} alt="" width="16" height="12.0108" />
                  </span>
                  <span className="lock-card__count" aria-label="2 notifications">2</span>
                  <div className="lock-card__content">
                    <div className="lock-card__top">
                      <span className="lock-card__app">Gmail</span>
                      <span className="lock-card__time">Yesterday</span>
                    </div>
                    <p className="lock-card__body">
                      Stacked group: the most recent notification sits on top, and older ones appear as
                      layers underneath.
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          )}
        </div>

        <div className="lock__bottom" onPointerDown={onPointerDown}>
          <div className="lock__controls">
            <span className="lock__control" aria-hidden="true">
              <img src={flashlightIcon} alt="" width="22" height="22" />
            </span>
            <span className="lock__hint" aria-hidden="true">Swipe up to open</span>
            <span className="lock__control" aria-hidden="true">
              <img src={cameraIcon} alt="" width="22" height="22" />
            </span>
          </div>
          <button type="button" className="lock__home" aria-label="Open Purple Turtle" onClick={openApp}>
            <span className="lock__home-bar" />
          </button>
        </div>
      </div>
    </div>
  )
}
